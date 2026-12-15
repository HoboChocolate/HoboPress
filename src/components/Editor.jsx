import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import PageView from './PageView.jsx'
import Scaled from './Scaled.jsx'
import LeftPanel from './LeftPanel.jsx'
import PropertiesPanel from './PropertiesPanel.jsx'
import PrintPreview from './PrintPreview.jsx'
import useHistory from '../useHistory.js'
import { FORMATS, imageEl, stickerEl, textEl, uid } from '../model.js'
import { STICKERS } from '../stickers.jsx'
import { autosave, imageFileToDataUrl, openProject, pickImages, saveProject } from '../storage.js'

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
  const stageRef = useRef(null)
  const pageRef = useRef(null)
  const drag = useRef(null)

  // Text typed into a box is kept here until editing ends, then saved as one undo step.
  const pendingText = useRef(null)
  const endEdit = () => {
    const p = pendingText.current
    pendingText.current = null
    if (p) {
      const cur = h.current().pages.flatMap((pg) => pg.elements).find((x) => x.id === p.id)
      if (cur && cur.text !== p.text) updateEl(p.id, { text: p.text })
    }
    setEditingId(null)
  }

  const format = FORMATS[project.format]
  const size = format.page
  const page = project.pages[Math.min(pageIdx, project.pages.length - 1)]
  const selected = page.elements.find((e) => e.id === selectedId) || null

  // ---------- project updates ----------
  const updatePage = useCallback(
    (fn, record = true) => {
      set((p) => ({ ...p, pages: p.pages.map((pg, i) => (i === pageIdx ? fn(pg) : pg)) }), record)
      setDirty(true)
    },
    [set, pageIdx],
  )

  const updateEl = useCallback(
    (id, patch, record = true) =>
      updatePage((pg) => ({ ...pg, elements: pg.elements.map((e) => (e.id === id ? { ...e, ...patch } : e)) }), record),
    [updatePage],
  )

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
  useEffect(() => {
    const t = setTimeout(() => autosave(project), 800)
    return () => clearTimeout(t)
  }, [project])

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
    drag.current = { mode, handle, el: { ...el }, sx: e.clientX, sy: e.clientY, started: false }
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
        const cx = x + el.w / 2
        const cy = y + el.h / 2
        if (Math.abs(cx - size.w / 2) < SNAP) { x = size.w / 2 - el.w / 2; g.push({ v: size.w / 2 }) }
        if (Math.abs(cy - size.h / 2) < SNAP) { y = size.h / 2 - el.h / 2; g.push({ hz: size.h / 2 }) }
        if (Math.abs(x) < SNAP) { x = 0; g.push({ v: 0 }) }
        if (Math.abs(y) < SNAP) { y = 0; g.push({ hz: 0 }) }
        if (Math.abs(x + el.w - size.w) < SNAP) { x = size.w - el.w; g.push({ v: size.w }) }
        if (Math.abs(y + el.h - size.h) < SNAP) { y = size.h - el.h; g.push({ hz: size.h }) }
      }
      setGuides(g)
      updateEl(el.id, { x: Math.round(x), y: Math.round(y) }, false)
    } else if (d.mode === 'resize') {
      const [sx, sy] = d.handle
      const local = rot(dx, dy, -el.rotation)
      let w = Math.max(MIN, el.w + sx * local.x)
      let hgt = Math.max(MIN, el.h + sy * local.y)
      const keepAspect = sx && sy && (el.type === 'sticker' || el.type === 'image') ? !e.shiftKey : sx && sy && e.shiftKey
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
      updateEl(target.id, { src: photo.src, zoom: 1, panX: 50, panY: 50 })
      setSelectedId(target.id)
      return
    }
    const maxW = size.w * 0.6
    const ratio = photo.w / photo.h
    const w = Math.min(maxW, size.h * 0.6 * ratio)
    const hh = w / ratio
    const c = pt || { x: size.w / 2, y: size.h / 2 }
    addElement(imageEl({ src: photo.src, x: Math.round(c.x - w / 2), y: Math.round(c.y - hh / 2), w: Math.round(w), h: Math.round(hh) }))
  }

  const addPhotoToSelectionOrPage = (photo) => {
    if (selected?.type === 'image') {
      updateEl(selected.id, { src: photo.src, zoom: 1, panX: 50, panY: 50 })
    } else {
      const empty = page.elements.find((e) => e.type === 'image' && !e.src)
      if (empty) {
        updateEl(empty.id, { src: photo.src })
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
    if (p) updateEl(el.id, { src: p.src, zoom: 1, panX: 50, panY: 50 })
  }

  // ---------- adding things ----------
  const addText = (preset) => {
    const w = Math.min(size.w - 40, preset.w || 360)
    const hh = preset.h || Math.round(preset.fontSize * 1.6)
    addElement(textEl({ ...preset, w, h: hh, x: Math.round((size.w - w) / 2), y: Math.round((size.h - hh) / 2) }))
  }
  const addSticker = (kind) => {
    const s = 90
    addElement(stickerEl({ kind, color: STICKERS[kind].color, x: Math.round(size.w / 2 - s / 2), y: Math.round(size.h / 2 - s / 2), w: s, h: s }))
  }
  const addEmptyFrame = (round) => {
    const s = Math.round(Math.min(size.w, size.h) * 0.5)
    addElement(imageEl({ x: Math.round((size.w - s) / 2), y: Math.round((size.h - s) / 2), w: s, h: s, radius: round ? 50 : 0 }))
  }

  // ---------- saving ----------
  const doSave = useCallback(
    async (saveAs = false) => {
      try {
        const path = await saveProject(h.current(), saveAs ? null : filePath)
        if (path) setFilePath(path)
        setDirty(false)
        notify(path ? `Saved to ${path}` : 'Card downloaded as a .hobo file')
      } catch (err) {
        notify(`Could not save: ${err.message}`)
      }
    },
    [filePath, h, notify],
  )

  const doOpen = async () => {
    if (dirty && !confirm('Open another card? Unsaved changes to this one will be lost.')) return
    try {
      const res = await openProject()
      if (!res) return
      h.reset(res.project)
      setPhotos(collectPhotos(res.project))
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
      if (showPrint) return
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
        setShowPrint(true)
        return
      }
      if (typing) return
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
  }, [showPrint, selected, selectedId, h, doSave, duplicateSelected, deleteSelected, updateEl])

  useEffect(() => {
    const warn = (e) => {
      if (dirty) {
        e.preventDefault()
        e.returnValue = ''
      }
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const goHome = () => {
    if (dirty && !confirm('Go back home? Your card is autosaved, but save it to a file to keep it for sure.')) return
    onHome()
  }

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
          aria-label="Card title"
        />
        <span className="format-badge">{format.short}</span>
        <div className="spacer" />
        <button className="btn ghost" onClick={h.undo} disabled={!h.canUndo} title="Undo (Ctrl+Z)">↶ Undo</button>
        <button className="btn ghost" onClick={h.redo} disabled={!h.canRedo} title="Redo (Ctrl+Y)">↷ Redo</button>
        <button className="btn ghost" onClick={doOpen} title="Open a saved card">Open</button>
        <button className="btn" onClick={() => doSave(false)} title="Save (Ctrl+S)">{dirty ? 'Save •' : 'Save'}</button>
        <button className="btn primary" onClick={() => { endEdit(); setSelectedId(null); setShowPrint(true) }} title="Print preview (Ctrl+P)">
          🖨 Print preview
        </button>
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
          onAddText={addText}
          onAddSticker={addSticker}
          onAddFrame={addEmptyFrame}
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
                  onTextInput={(id, text, done) => {
                    pendingText.current = { id, text }
                    if (done) endEdit()
                  }}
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
            {dropHover && <div className="drop-hint">Drop photos onto a frame, or anywhere on the card</div>}
          </div>

          <div className="canvas-footer">
            <div className="page-tabs">
              {project.pages.map((pg, i) => (
                <button
                  key={pg.id}
                  className={`page-tab ${i === pageIdx ? 'active' : ''}`}
                  onClick={() => { endEdit(); setPageIdx(i); setSelectedId(null) }}
                >
                  <Scaled w={size.w} h={size.h} scale={56 / Math.max(size.w, size.h)}>
                    <PageView page={pg} size={size} mode="thumb" />
                  </Scaled>
                  <span>{pg.name}</span>
                </button>
              ))}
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
          onEditText={() => selected && setEditingId(selected.id)}
        />
      </div>

      {showPrint && <PrintPreview project={project} onClose={() => setShowPrint(false)} notify={notify} />}
    </div>
  )
}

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

function collectPhotos(project) {
  const seen = new Set()
  const out = []
  project.pages.forEach((p) =>
    p.elements.forEach((e) => {
      if (e.type === 'image' && e.src && !seen.has(e.src)) {
        seen.add(e.src)
        out.push({ src: e.src, w: e.w, h: e.h })
      }
    }),
  )
  return out
}
