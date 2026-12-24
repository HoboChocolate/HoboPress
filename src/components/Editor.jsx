import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import PageView from './PageView.jsx'
import Scaled from './Scaled.jsx'
import LeftPanel from './LeftPanel.jsx'
import PropertiesPanel from './PropertiesPanel.jsx'
import PrintPreview from './PrintPreview.jsx'
import PublishDialog from './PublishDialog.jsx'
import StereoDialog from './StereoDialog.jsx'
import useHistory from '../useHistory.js'
import { FORMATS, clonePage, imageEl, nounFor, renumberPages, shapeEl, stickerEl, textEl, uid } from '../model.js'
import { THEMES, layoutPage } from '../newsletterTemplates.js'
import { aiWritingAvailable, draftArticle, wordsThatFit } from '../ai/articles.js'
import { STICKERS } from '../stickers.jsx'
import { colorsIn } from '../colors.js'
import { baseStyle, fullRuns, styleAll, summarize } from '../richText.js'
import { isWarped } from '../warp.js'
import { fitWarp, loadWarp, useWarpReady, warpShape } from '../warpStore.js'
import { autosave } from '../autosave.js'
import { desktop, imageFileToDataUrl, openProject, pickImages, saveProject } from '../storage.js'

const MIN = 16
const SNAP = 6

const rot = (x, y, deg) => {
  const r = (deg * Math.PI) / 180
  return { x: x * Math.cos(r) - y * Math.sin(r), y: x * Math.sin(r) + y * Math.cos(r) }
}

export default function Editor({ initial, initialPath, onHome, notify }) {
  const h = useHistory(initial)
  const { project, set } = h
  const [pageIdx, setPageIdx] = useState(0)
  const [selectedId, setSelectedId] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [fit, setFit] = useState(true)
  const [guides, setGuides] = useState([])
  const [dropHover, setDropHover] = useState(false)
  const [photos, setPhotos] = useState(() => collectPhotos(initial))
  const [filePath, setFilePath] = useState(initialPath || null)
  const [dirty, setDirty] = useState(false)
  const [showPrint, setShowPrint] = useState(false)
  const [showPublish, setShowPublish] = useState(false)
  const [stereoFor, setStereoFor] = useState(null) // 'new', or the id of the 3D photo being changed
  // Which website issue this newsletter became. Kept apart from the pages so
  // Undo can't forget it; saved into the file with everything else.
  const [published, setPublished] = useState(initial.published || null)
  const stageRef = useRef(null)
  const pageRef = useRef(null)
  const drag = useRef(null)

  // Typing goes straight into the project, and counts as one step to undo.
  const words = useRef(null) // the box being typed in: { apply(style), focus() }
  const typedIn = useRef(null)
  const [wordStyle, setWordStyle] = useState(null) // { style, mixed, count } of the selected words
  const endEdit = () => {
    typedIn.current = null
    setEditingId(null)
    setWordStyle(null)
  }
  useWarpReady() // opens the fonts for bending in the background

  const format = FORMATS[project.format]
  const size = format.page
  const noun = nounFor(project)
  const multi = !!format.multiPage
  const theme = THEMES[project.theme] || THEMES.classic
  const curIdx = Math.min(pageIdx, project.pages.length - 1)
  const page = project.pages[curIdx]
  const selected = page.elements.find((e) => e.id === selectedId) || null
  // Picking, adding or deleting anything else ends typing.
  const typingElsewhere = editingId && editingId !== selected?.id
  useEffect(() => {
    if (typingElsewhere) endEdit()
  }, [typingElsewhere])

  // ---------- project updates ----------
  const updatePage = useCallback(
    (fn, record = true) => {
      set((p) => ({ ...p, pages: p.pages.map((pg, i) => (i === Math.min(pageIdx, p.pages.length - 1) ? fn(pg) : pg)) }), record)
      setDirty(true)
    },
    [set, pageIdx],
  )

  // ---------- pages (newsletters) ----------
  const changePages = (fn, nextIdx) => {
    endEdit()
    set((p) => renumberPages({ ...p, pages: fn(p.pages) }))
    setDirty(true)
    setSelectedId(null)
    if (nextIdx !== undefined) setPageIdx(nextIdx)
  }
  const roomForPage = () => {
    if (project.pages.length < (format.maxPages || 1)) return true
    notify(`A newsletter can have up to ${format.maxPages} pages.`)
    return false
  }
  const insertAfterCurrent = (pg) => changePages((ps) => [...ps.slice(0, curIdx + 1), pg, ...ps.slice(curIdx + 1)], curIdx + 1)
  const runningTitle = () => project.pages[0].elements.find((e) => e.role === 'masthead')?.text || project.title
  const addPage = (layoutId = 'blank') => roomForPage() && insertAfterCurrent(layoutPage(layoutId, theme, runningTitle()))
  const duplicatePage = () => roomForPage() && insertAfterCurrent(clonePage(page))
  const deletePage = () => {
    if (project.pages.length <= 1) return
    if (page.elements.length && !confirm(`Delete ${page.name} and everything on it? (You can undo this.)`)) return
    changePages((ps) => ps.filter((_, i) => i !== curIdx), Math.max(0, curIdx - 1))
  }
  const movePage = (dir) => {
    const to = curIdx + dir
    if (to < 0 || to >= project.pages.length) return
    changePages((ps) => {
      const next = [...ps]
      ;[next[curIdx], next[to]] = [next[to], next[curIdx]]
      return next
    }, to)
  }

  const updateEl = useCallback(
    (id, patch, record = true) =>
      updatePage((pg) => ({ ...pg, elements: pg.elements.map((e) => (e.id === id ? { ...e, ...patch } : e)) }), record),
    [updatePage],
  )

  // Changes to a text box. Bent words also get a box that fits their new shape.
  const updateText = (id, patch, record = true) =>
    updatePage((pg) => ({ ...pg, elements: pg.elements.map((e) => (e.id === id ? { ...e, ...fitWarp(e, patch, size) } : e)) }), record)
  const onTyped = (patch) => {
    if (typedIn.current !== editingId) h.checkpoint()
    typedIn.current = editingId
    updateText(editingId, patch, false)
  }
  // Fonts, sizes, colors: for the selected words while typing, else the whole box.
  const styleText = (patch, record = true) => {
    if (editingId) {
      words.current?.apply(patch)
      if (document.activeElement?.tagName === 'SELECT') words.current?.focus()
    } else if (selected) updateText(selected.id, styleAll(selected, patch), record)
  }
  const setWarp = (patch, record = true) => {
    if (!selected) return
    loadWarp().then(
      () => updateText(selected.id, { warp: patch && { kind: 'straight', bend: 0, ribbon: 'none', ...selected.warp, ...patch } }, record),
      () => notify('Could not open the fonts for bending words. Please try again.'),
    )
  }

  const addElement = useCallback(
    (el) => {
      updatePage((pg) => ({ ...pg, elements: [...pg.elements, el] }))
      setSelectedId(el.id)
    },
    [updatePage],
  )

  const deleteSelected = useCallback(() => {
    if (!selectedId) return
    updatePage((pg) => ({ ...pg, elements: pg.elements.filter((e) => e.id !== selectedId) }))
    setSelectedId(null)
  }, [selectedId, updatePage])

  const duplicateSelected = useCallback(() => {
    if (!selected) return
    addElement({ ...structuredClone(selected), id: uid(), x: selected.x + 16, y: selected.y + 16 })
  }, [selected, addElement])

  const arrange = useCallback(
    (dir) => {
      if (!selectedId) return
      updatePage((pg) => {
        const els = [...pg.elements]
        const i = els.findIndex((e) => e.id === selectedId)
        const [el] = els.splice(i, 1)
        const to = dir === 'front' ? els.length : dir === 'back' ? 0 : dir === 'up' ? Math.min(els.length, i + 1) : Math.max(0, i - 1)
        els.splice(to, 0, el)
        return { ...pg, elements: els }
      })
    },
    [selectedId, updatePage],
  )

  // Autosave a moment after changes, so a crash or closed window loses little.
  // Just looking at a design changes nothing, so it leaves earlier work alone.
  const seen = useRef({ project, published })
  const waiting = useRef(null) // work that is not autosaved yet
  const autosaveFailed = useRef(false)
  const autosaveNow = useCallback(() => {
    const work = waiting.current
    if (!work) return
    waiting.current = null
    autosave(work).then(
      () => (autosaveFailed.current = false),
      (err) => {
        console.error('Autosave failed', err)
        // Say it once, not after every change.
        if (!autosaveFailed.current) notify('Autosave is not working right now. Press Save to keep your work in a file.')
        autosaveFailed.current = true
      },
    )
  }, [notify])
  useEffect(() => {
    if (project === seen.current.project && published === seen.current.published) return
    seen.current = { project, published }
    waiting.current = withIssue(project, published)
    const t = setTimeout(autosaveNow, 800)
    return () => clearTimeout(t)
  }, [project, published, autosaveNow])
  useEffect(() => autosaveNow, [autosaveNow]) // going home: don't wait

  // ---------- zoom to fit ----------
  useLayoutEffect(() => {
    if (!fit) return
    const calc = () => {
      const st = stageRef.current
      if (!st) return
      const z = Math.min((st.clientWidth - 80) / size.w, (st.clientHeight - 80) / size.h)
      setZoom(Math.max(0.2, Math.min(2, z)))
    }
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(stageRef.current)
    return () => ro.disconnect()
  }, [fit, size.w, size.h])

  // ---------- pointer: move / resize / rotate ----------
  const startDrag = (e, el, mode, handle) => {
    if (e.button !== 0) return
    e.stopPropagation()
    e.preventDefault()
    setSelectedId(el.id)
    if (editingId && editingId !== el.id) endEdit()
    drag.current = { mode, handle, el: { ...el }, sx: e.clientX, sy: e.clientY, started: false, lines: mode === 'move' ? snapLines(el) : null }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp, { once: true })
  }

  const onMove = (e) => {
    const d = drag.current
    if (!d) return
    const dx = (e.clientX - d.sx) / zoomRef.current
    const dy = (e.clientY - d.sy) / zoomRef.current
    if (!d.started) {
      if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return
      d.started = true
      h.checkpoint()
    }
    const el = d.el
    if (d.mode === 'move') {
      let x = el.x + dx
      let y = el.y + dy
      const g = []
      if (!e.altKey) {
        const sx = snapAxis([x, x + el.w / 2, x + el.w], d.lines.xs)
        if (sx) { x += sx.delta; g.push({ v: sx.line }) }
        const sy = snapAxis([y, y + el.h / 2, y + el.h], d.lines.ys)
        if (sy) { y += sy.delta; g.push({ hz: sy.line }) }
      }
      setGuides(g)
      updateEl(el.id, { x: Math.round(x), y: Math.round(y) }, false)
    } else if (d.mode === 'resize') {
      const [sx, sy] = d.handle
      const local = rot(dx, dy, -el.rotation)
      let w = Math.max(MIN, el.w + sx * local.x)
      let hgt = Math.max(MIN, el.h + sy * local.y)
      const keepAspect = sx && sy && (el.type === 'sticker' || el.type === 'image' || isWarped(el)) ? !e.shiftKey : sx && sy && e.shiftKey
      if (keepAspect) {
        const ratio = el.w / el.h
        if (w / hgt > ratio) hgt = w / ratio
        else w = hgt * ratio
      }
      const shift = rot((sx * (w - el.w)) / 2, (sy * (hgt - el.h)) / 2, el.rotation)
      const cx = el.x + el.w / 2 + shift.x
      const cy = el.y + el.h / 2 + shift.y
      updateEl(el.id, { x: Math.round(cx - w / 2), y: Math.round(cy - hgt / 2), w: Math.round(w), h: Math.round(hgt) }, false)
    } else if (d.mode === 'rotate') {
      const rect = pageRef.current.getBoundingClientRect()
      const cx = rect.left + (el.x + el.w / 2) * zoomRef.current
      const cy = rect.top + (el.y + el.h / 2) * zoomRef.current
      let a = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI + 90
      if (a > 180) a -= 360
      if (e.shiftKey) a = Math.round(a / 15) * 15
      else if (Math.abs(a) < 3) a = 0
      updateEl(el.id, { rotation: Math.round(a) }, false)
    }
  }

  // Lines a moving item snaps to: page edges and center, the margin guide,
  // and the edges and centers of the other items on the page.
  const snapLines = (el) => {
    const xs = [0, size.w / 2, size.w]
    const ys = [0, size.h / 2, size.h]
    if (format.margin) {
      xs.push(format.margin, size.w - format.margin)
      ys.push(format.margin, size.h - format.margin)
    }
    page.elements.forEach((o) => {
      if (o.id === el.id || o.rotation) return
      xs.push(o.x, o.x + o.w / 2, o.x + o.w)
      ys.push(o.y, o.y + o.h / 2, o.y + o.h)
    })
    return { xs, ys }
  }

  const onUp = () => {
    window.removeEventListener('pointermove', onMove)
    drag.current = null
    setGuides([])
  }

  const zoomRef = useRef(zoom)
  zoomRef.current = zoom

  // ---------- photos ----------
  const importFiles = useCallback(
    async (files) => {
      const out = []
      for (const f of files) {
        if (!f.type.startsWith('image/')) continue
        try {
          out.push(await imageFileToDataUrl(f))
        } catch (err) {
          notify(err.message)
        }
      }
      if (out.length) setPhotos((p) => [...out, ...p.filter((x) => !out.some((o) => o.src === x.src))])
      return out
    },
    [notify],
  )

  const pagePoint = (clientX, clientY) => {
    const r = pageRef.current.getBoundingClientRect()
    return { x: (clientX - r.left) / zoom, y: (clientY - r.top) / zoom }
  }

  const imageAt = (pt) =>
    [...page.elements].reverse().find((e) => e.type === 'image' && pt.x >= e.x && pt.x <= e.x + e.w && pt.y >= e.y && pt.y <= e.y + e.h)

  const placePhoto = (photo, pt) => {
    const target = pt && imageAt(pt)
    if (target) {
      updateEl(target.id, { src: photo.src, stereo: photo.stereo, zoom: 1, panX: 50, panY: 50 })
      setSelectedId(target.id)
      return
    }
    const maxW = size.w * 0.6
    const ratio = photo.w / photo.h
    const w = Math.min(maxW, size.h * 0.6 * ratio)
    const hh = w / ratio
    const c = pt || { x: size.w / 2, y: size.h / 2 }
    addElement(imageEl({ src: photo.src, stereo: photo.stereo, x: Math.round(c.x - w / 2), y: Math.round(c.y - hh / 2), w: Math.round(w), h: Math.round(hh) }))
  }

  const addPhotoToSelectionOrPage = (photo) => {
    if (selected?.type === 'image') {
      updateEl(selected.id, { src: photo.src, stereo: photo.stereo, zoom: 1, panX: 50, panY: 50 })
    } else {
      const empty = page.elements.find((e) => e.type === 'image' && !e.src)
      if (empty) {
        updateEl(empty.id, { src: photo.src, stereo: photo.stereo })
        setSelectedId(empty.id)
      } else placePhoto(photo, null)
    }
  }

  const onDrop = async (e) => {
    e.preventDefault()
    setDropHover(false)
    const pt = pagePoint(e.clientX, e.clientY)
    const trayIdx = e.dataTransfer.getData('application/x-hobo-photo')
    const stickerKind = e.dataTransfer.getData('application/x-hobo-sticker')
    if (trayIdx !== '') {
      const photo = photos[Number(trayIdx)]
      if (photo) placePhoto(photo, pt)
      return
    }
    if (stickerKind) {
      const s = 90
      addElement(stickerEl({ kind: stickerKind, color: STICKERS[stickerKind].color, x: Math.round(pt.x - s / 2), y: Math.round(pt.y - s / 2), w: s, h: s }))
      return
    }
    if (e.dataTransfer.files?.length) {
      const imported = await importFiles([...e.dataTransfer.files])
      if (imported[0]) placePhoto(imported[0], pt)
      imported.slice(1).forEach((p, i) => placePhoto(p, { x: pt.x + 30 * (i + 1), y: pt.y + 30 * (i + 1) }))
    }
  }

  const replacePhoto = async (el) => {
    const files = await pickImages()
    if (!files?.length) return
    const [p] = await importFiles(files)
    if (p) updateEl(el.id, { src: p.src, stereo: undefined, zoom: 1, panX: 50, panY: 50 })
  }

  const done3D = ({ src, w, h: tall, stereo }) => {
    const old = stereoFor !== 'new' && project.pages.flatMap((pg) => pg.elements).find((e) => e.id === stereoFor)
    const photo = { src, stereo, w, h: tall }
    if (old) {
      updateEl(old.id, { src, stereo })
      setPhotos((p) => p.map((x) => (x.src === old.src ? photo : x)))
    } else {
      setPhotos((p) => [photo, ...p])
      addPhotoToSelectionOrPage(photo)
    }
    setStereoFor(null)
  }

  // ---------- adding things ----------
  const addText = async (preset) => {
    if (preset.warp) {
      try {
        await loadWarp()
      } catch {
        return notify('Could not open the fonts for bending words. Please try again.')
      }
    }
    const w = Math.min(size.w - 40, preset.w || 360)
    const hh = preset.h || Math.round(preset.fontSize * 1.6)
    const { warp, ...plain } = preset
    const el = textEl({ ...plain, w, h: hh, x: Math.round((size.w - w) / 2), y: Math.round((size.h - hh) / 2) })
    addElement(warp ? { ...el, ...fitWarp(el, { warp }, size) } : el)
  }
  // A headline with its story box underneath, linked for AI writing later.
  const addArticle = () => {
    const w = Math.min(size.w - 2 * (format.margin || 20), 340)
    const x = Math.round((size.w - w) / 2)
    const y = Math.round(size.h / 2 - 180)
    const articleId = uid('art')
    const head = textEl({ x, y, w, h: 48, text: 'Headline', fontFamily: theme.head, fontSize: 30, color: theme.accent, align: 'left', bold: true, lineHeight: 1.15, role: 'headline', articleId })
    const body = textEl({ x, y: y + 54, w, h: 300, text: 'Double-click to write your story.', fontFamily: theme.body, fontSize: 14, color: theme.ink, align: 'left', lineHeight: 1.6, role: 'article', articleId, notes: '' })
    updatePage((pg) => ({ ...pg, elements: [...pg.elements, head, body] }))
    setSelectedId(body.id)
  }
  const addShape = (preset) => {
    const w = Math.min(size.w - 2 * (format.margin || 0), preset.w)
    const hh = preset.h
    addElement(shapeEl({ ...preset, fill: preset.fill || theme.accent, w, h: hh, x: Math.round((size.w - w) / 2), y: Math.round((size.h - hh) / 2) }))
  }
  const addSticker = (kind) => {
    const s = 90
    addElement(stickerEl({ kind, color: STICKERS[kind].color, x: Math.round(size.w / 2 - s / 2), y: Math.round(size.h / 2 - s / 2), w: s, h: s }))
  }
  const addEmptyFrame = (round) => {
    const s = Math.round(Math.min(size.w, size.h) * 0.5)
    addElement(imageEl({ x: Math.round((size.w - s) / 2), y: Math.round((size.h - s) / 2), w: s, h: s, radius: round ? 50 : 0 }))
  }

  // Grows or shrinks a text box so all its words just fit.
  const fitTextBox = (el) => {
    const node = document.querySelector(`[data-el-id="${el.id}"] .text-body`)
    if (!node) return
    const cols = el.columns || 1
    const gap = cols > 1 ? Math.round(el.fontSize * 1.6) : 0
    const probe = node.cloneNode(true)
    Object.assign(probe.style, { position: 'absolute', visibility: 'hidden', left: '-9999px', top: '0', height: 'auto', columnCount: 'auto', width: `${(el.w - gap * (cols - 1)) / cols}px` })
    document.body.appendChild(probe)
    const textH = probe.scrollHeight
    probe.remove()
    const lineH = el.fontSize * (el.lineHeight || 1.2)
    const hh = cols > 1 ? Math.ceil(textH / cols + lineH) : Math.ceil(textH + 2)
    updateEl(el.id, { h: Math.max(MIN, Math.min(size.h, hh)) })
  }

  const [drafting, setDrafting] = useState(false)
  const writeArticle = async (el) => {
    const headline = page.elements.find((e) => e.articleId && e.articleId === el.articleId && e.role === 'headline')
    setDrafting(true)
    try {
      const res = await draftArticle({ notes: el.notes || '', headline: headline?.text || '', words: wordsThatFit(el) })
      updatePage((pg) => ({
        ...pg,
        elements: pg.elements.map((e) => (e.id === el.id ? { ...e, ...fitWarp(e, { text: res.text, runs: undefined }, size) } : headline && res.headline && e.id === headline.id ? { ...e, ...fitWarp(e, { text: res.headline, runs: undefined }, size) } : e)),
      }))
    } catch (err) {
      notify(err.message)
    } finally {
      setDrafting(false)
    }
  }

  // ---------- saving ----------
  const doSave = useCallback(
    async (saveAs = false) => {
      try {
        const path = await saveProject(withIssue(h.current(), published), saveAs ? null : filePath)
        // On the desktop, no path means the save window was cancelled.
        if (!path && desktop()) return false
        if (path) setFilePath(path)
        setDirty(false)
        notify(path ? `Saved to ${path}` : `${noun === 'card' ? 'Card' : 'Newsletter'} downloaded as a .hobo file`)
        return true
      } catch (err) {
        notify(`Could not save: ${err.message}`)
        return false
      }
    },
    [filePath, h, notify, noun, published],
  )

  const doOpen = async () => {
    if (dirty && !confirm(`Open another project? Unsaved changes to this ${noun} will be lost.`)) return
    try {
      const res = await openProject()
      if (!res) return
      h.reset(res.project)
      setPhotos(collectPhotos(res.project))
      setPublished(res.project.published || null)
      setFilePath(res.filePath)
      setPageIdx(0)
      setSelectedId(null)
      setDirty(false)
    } catch (err) {
      notify(err.message)
    }
  }

  // ---------- keyboard ----------
  useEffect(() => {
    const onKey = (e) => {
      if (showPrint || showPublish || stereoFor) return
      const tag = e.target.tagName
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable
      const mod = e.ctrlKey || e.metaKey
      if (mod && e.key.toLowerCase() === 's') {
        e.preventDefault()
        doSave(e.shiftKey)
        return
      }
      if (mod && e.key.toLowerCase() === 'p') {
        e.preventDefault()
        setSelectedId(null)
        setShowPrint(true)
        return
      }
      if (typing || editingId) return
      if (mod && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        if (e.shiftKey) h.redo()
        else h.undo()
      } else if (mod && e.key.toLowerCase() === 'y') {
        e.preventDefault()
        h.redo()
      } else if (mod && e.key.toLowerCase() === 'd') {
        e.preventDefault()
        duplicateSelected()
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedId) {
          e.preventDefault()
          deleteSelected()
        }
      } else if (e.key === 'Escape') {
        setSelectedId(null)
      } else if (e.key === 'PageDown' || e.key === 'PageUp') {
        e.preventDefault()
        setSelectedId(null)
        setPageIdx((i) => Math.max(0, Math.min(project.pages.length - 1, i + (e.key === 'PageDown' ? 1 : -1))))
      } else if (e.key === 'Enter' && selected?.type === 'text') {
        e.preventDefault()
        setEditingId(selected.id)
      } else if (selected && e.key.startsWith('Arrow')) {
        e.preventDefault()
        const step = e.shiftKey ? 10 : 1
        const dx = e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0
        const dy = e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0
        updateEl(selected.id, { x: selected.x + dx, y: selected.y + dy })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [showPrint, showPublish, stereoFor, editingId, selected, selectedId, h, doSave, duplicateSelected, deleteSelected, updateEl, project.pages.length])

  useEffect(() => {
    const warn = (e) => {
      autosaveNow()
      if (dirty) {
        e.preventDefault()
        e.returnValue = ''
      }
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty, autosaveNow])

  // "Save" was picked in the "Save before closing?" question. If saving is
  // cancelled or fails, the window stays open.
  useEffect(
    () =>
      desktop()?.onSaveThenClose(async () => {
        if (await doSave(false)) desktop().closeNow()
      }),
    [doSave],
  )

  const goHome = () => {
    if (dirty && !confirm(`Go back home? Your ${noun} is autosaved, but save it to a file to keep it for sure.`)) return
    onHome()
  }

  const usedColors = useMemo(() => colorsIn(project), [project])

  // ---------- render ----------
  return (
    <div className="editor">
      <header className="topbar">
        <button className="btn ghost" onClick={goHome} title="Back to home">← Home</button>
        <span className="brand-small">HoboPress</span>
        <input
          className="title-input"
          value={project.title}
          onChange={(e) => { set((p) => ({ ...p, title: e.target.value }), false); setDirty(true) }}
          aria-label="Title"
        />
        <span className="format-badge">{format.short}{multi ? `, ${project.pages.length} page${project.pages.length > 1 ? 's' : ''}` : ''}</span>
        <div className="spacer" />
        <button className="btn ghost" onClick={() => { endEdit(); h.undo() }} disabled={!h.canUndo} title="Undo (Ctrl+Z)">↶ Undo</button>
        <button className="btn ghost" onClick={() => { endEdit(); h.redo() }} disabled={!h.canRedo} title="Redo (Ctrl+Y)">↷ Redo</button>
        <button className="btn ghost" onClick={doOpen} title="Open a saved project">Open</button>
        <button className="btn" onClick={() => doSave(false)} title="Save (Ctrl+S)">{dirty ? 'Save •' : 'Save'}</button>
        <button className="btn primary" onClick={() => { endEdit(); setSelectedId(null); setShowPrint(true) }} title="Print preview (Ctrl+P)">
          🖨 Print preview
        </button>
        {multi && desktop() && (
          <button className="btn primary" onClick={() => { endEdit(); setSelectedId(null); setShowPublish(true) }} title="Put this newsletter on the family website">
            🌐 Publish
          </button>
        )}
      </header>

      <div className="workspace">
        <LeftPanel
          photos={photos}
          onImport={async () => {
            const files = await pickImages()
            if (files?.length) {
              const imported = await importFiles(files)
              if (imported[0]) addPhotoToSelectionOrPage(imported[0])
            }
          }}
          onUsePhoto={addPhotoToSelectionOrPage}
          onAdd3D={desktop() ? () => { endEdit(); setStereoFor('new') } : null}
          onAddText={addText}
          onAddArticle={addArticle}
          onAddShape={addShape}
          onAddSticker={addSticker}
          onAddFrame={addEmptyFrame}
          kind={noun}
          theme={theme}
          pageSize={size}
          onAddPage={multi ? addPage : null}
        />

        <main className="canvas-area">
          <div
            ref={stageRef}
            className={`stage ${dropHover ? 'drop-hover' : ''}`}
            onPointerDown={() => { setSelectedId(null); endEdit() }}
            onDragOver={(e) => { e.preventDefault(); setDropHover(true) }}
            onDragLeave={(e) => { if (e.currentTarget === e.target) setDropHover(false) }}
            onDrop={onDrop}
          >
            <div className="page-holder" ref={pageRef} style={{ width: size.w * zoom, height: size.h * zoom }}>
              <Scaled w={size.w} h={size.h} scale={zoom}>
                <PageView
                  page={page}
                  size={size}
                  mode="edit"
                  margin={format.margin}
                  editingId={editingId}
                  onElementPointerDown={(e, el) => {
                    if (editingId === el.id) return
                    startDrag(e, el, 'move')
                  }}
                  onElementDoubleClick={(e, el) => {
                    e.stopPropagation()
                    if (el.type === 'text') setEditingId(el.id)
                    if (el.type === 'image') replacePhoto(el)
                  }}
                  text={{ control: words, onChange: onTyped, onSelect: setWordStyle, onDone: endEdit }}
                >
                  {guides.map((g, i) =>
                    g.v !== undefined ? (
                      <div key={i} className="guide v" style={{ left: g.v }} />
                    ) : (
                      <div key={i} className="guide hz" style={{ top: g.hz }} />
                    ),
                  )}
                  {selected && editingId !== selected.id && (
                    <SelectionBox el={selected} zoom={zoom} onHandle={(e, mode, handle) => startDrag(e, selected, mode, handle)} />
                  )}
                </PageView>
              </Scaled>
            </div>
            {dropHover && <div className="drop-hint">Drop photos onto a frame, or anywhere on the {noun}</div>}
          </div>

          <div className="canvas-footer">
            <div className="page-tabs">
              {project.pages.map((pg, i) => (
                <button
                  key={pg.id}
                  className={`page-tab ${i === curIdx ? 'active' : ''}`}
                  onClick={() => { endEdit(); setPageIdx(i); setSelectedId(null) }}
                >
                  <Scaled w={size.w} h={size.h} scale={56 / Math.max(size.w, size.h)}>
                    <PageView page={pg} size={size} mode="thumb" />
                  </Scaled>
                  <span>{pg.name}</span>
                </button>
              ))}
              {multi && (
                <button className="page-tab add-page" onClick={() => addPage('blank')} title="Add a blank page after this one (more layouts in the Pages tab)">
                  + Add page
                </button>
              )}
            </div>
            <div className="zoom-controls">
              <button className="btn ghost small" onClick={() => { setFit(false); setZoom((z) => Math.max(0.2, z - 0.1)) }}>−</button>
              <span className="zoom-label">{Math.round(zoom * 100)}%</span>
              <button className="btn ghost small" onClick={() => { setFit(false); setZoom((z) => Math.min(3, z + 0.1)) }}>+</button>
              <button className={`btn ghost small ${fit ? 'on' : ''}`} onClick={() => setFit(true)}>Fit</button>
            </div>
          </div>
        </main>

        <PropertiesPanel
          page={page}
          selected={selected}
          onChangeEl={(patch, record = true) => selected && updateEl(selected.id, patch, record)}
          onCheckpoint={h.checkpoint}
          onChangePage={(patch, record = true) => updatePage((pg) => ({ ...pg, ...patch }), record)}
          onDelete={deleteSelected}
          onDuplicate={duplicateSelected}
          onArrange={arrange}
          onReplacePhoto={() => selected && replacePhoto(selected)}
          onEdit3D={desktop() ? () => selected?.stereo && setStereoFor(selected.id) : null}
          usedColors={usedColors}
          words={
            selected?.type === 'text'
              ? {
                  typing: editingId === selected.id,
                  count: 0,
                  missing: isWarped(selected) ? warpShape(selected)?.missing : [],
                  ...((editingId && wordStyle) || summarize(fullRuns(selected), baseStyle(selected))),
                  // Sizes of a whole box are set by its main size; the rest follow.
                  set: styleText,
                  setBox: (patch, record) => updateText(selected.id, patch, record),
                  setWarp,
                }
              : null
          }
          onEditText={() => selected && setEditingId(selected.id)}
          onFitText={() => selected && fitTextBox(selected)}
          ai={{ available: aiWritingAvailable(), busy: drafting, write: () => selected && writeArticle(selected) }}
          pageTools={multi ? { count: project.pages.length, index: curIdx, duplicate: duplicatePage, remove: deletePage, move: movePage } : null}
        />
      </div>

      {showPrint && <PrintPreview project={project} onClose={() => setShowPrint(false)} notify={notify} />}
      {stereoFor && (
        <StereoDialog
          initial={stereoFor === 'new' ? null : project.pages.flatMap((pg) => pg.elements).find((e) => e.id === stereoFor)?.stereo}
          onClose={() => setStereoFor(null)}
          onDone={done3D}
        />
      )}
      {showPublish && (
        <PublishDialog
          project={project}
          last={published}
          onClose={() => setShowPublish(false)}
          onPublished={(info) => {
            setPublished(info)
            setDirty(true)
          }}
        />
      )}
    </div>
  )
}

const withIssue = (project, published) => (published ? { ...project, published } : project)

const HANDLES = [
  [-1, -1, 'nwse'], [0, -1, 'ns'], [1, -1, 'nesw'], [1, 0, 'ew'],
  [1, 1, 'nwse'], [0, 1, 'ns'], [-1, 1, 'nesw'], [-1, 0, 'ew'],
]

function SelectionBox({ el, zoom, onHandle }) {
  const hs = 10 / zoom
  return (
    <div
      className="selection"
      style={{
        left: el.x, top: el.y, width: el.w, height: el.h,
        transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
        borderWidth: 1.5 / zoom,
      }}
    >
      {HANDLES.map(([sx, sy, cur]) => (
        <div
          key={`${sx}${sy}`}
          className="handle"
          style={{
            width: hs, height: hs, borderWidth: 1.5 / zoom,
            left: `calc(${(sx + 1) * 50}% - ${hs / 2}px)`,
            top: `calc(${(sy + 1) * 50}% - ${hs / 2}px)`,
            cursor: `${cur}-resize`,
          }}
          onPointerDown={(e) => onHandle(e, 'resize', [sx, sy])}
        />
      ))}
      <div className="rotate-stem" style={{ height: 22 / zoom, width: 1.5 / zoom, top: -22 / zoom }} />
      <div
        className="handle rotate"
        title="Drag to rotate (hold Shift to snap)"
        style={{ width: hs * 1.3, height: hs * 1.3, borderWidth: 1.5 / zoom, left: `calc(50% - ${(hs * 1.3) / 2}px)`, top: -22 / zoom - hs * 1.3 }}
        onPointerDown={(e) => onHandle(e, 'rotate')}
      />
    </div>
  )
}

// Finds the closest snap line to any of an item's edges or center.
function snapAxis(edges, lines) {
  let best = null
  for (const edge of edges) {
    for (const line of lines) {
      const delta = line - edge
      if (Math.abs(delta) < SNAP && (!best || Math.abs(delta) < Math.abs(best.delta))) best = { delta, line }
    }
  }
  return best
}

function collectPhotos(project) {
  const seen = new Set()
  const out = []
  project.pages.forEach((p) =>
    p.elements.forEach((e) => {
      if (e.type === 'image' && e.src && !seen.has(e.src)) {
        seen.add(e.src)
        out.push({ src: e.src, stereo: e.stereo, w: e.w, h: e.h })
      }
    }),
  )
  return out
}
