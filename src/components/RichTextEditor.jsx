import { useImperativeHandle, useLayoutEffect, useRef } from 'react'
import { baseStyle, boxCss, fullRuns, lengthOf, merge, packRuns, replaceRange, runCss, sliceRuns, styleAt, styleRange, summarize, textDiff, textOf } from '../richText.js'

const CLIP = 'application/x-hobo-text'
const MARK = 'hobo-selection'

/**
 * Typing on the page, where any words can have their own style.
 *
 * The words live in `st.runs`, and this redraws them after every change, so the
 * browser never invents styles of its own. The one exception is composed input
 * (accents, other languages): the browser types that, and we read it back.
 *
 * control: ref given { apply(stylePatch), focus() }
 * onChange(patch): new element fields. onSelect({ style, mixed, count })
 */
export default function RichTextEditor({ el, control, onChange, onSelect, onDone, bent, bentScale = 1 }) {
  const root = useRef(null)
  const st = useRef(null)
  st.current ??= { runs: fullRuns(el), sel: null, pending: null, undo: [], redo: [], last: null, composing: false }
  const latest = useRef({})
  latest.current = { el, onChange, onSelect, onDone, scale: bentScale }
  const api = useRef(null)

  useImperativeHandle(control, () => ({ apply: (p) => api.current.apply(p), focus: () => api.current.focus() }), [])

  useLayoutEffect(() => {
    const box = root.current
    const s = st.current
    const len = () => lengthOf(s.runs)
    const active = () => document.activeElement === box
    const fallback = () => s.pending || baseStyle(latest.current.el)

    // ---------- places in the text ----------
    const offsetOf = (node, offset) => {
      const r = document.createRange()
      r.setStart(box, 0)
      r.setEnd(node, offset)
      return r.toString().length
    }
    const pointAt = (pos) => {
      let left = pos
      const nodes = [...box.querySelectorAll('span')].map((n) => n.firstChild)
      for (const [i, n] of nodes.entries()) {
        // Just after a line break, the start of the next piece is the new line.
        if (left < n.length || (left === n.length && i < nodes.length - 1 && n.data[left - 1] !== '\n')) return [n, left]
        if (left === n.length && i === nodes.length - 1) return n.data[left - 1] === '\n' ? [box, box.childNodes.length - 1] : [n, left]
        left -= n.length
      }
      return [box, 0]
    }
    const readSelection = () => {
      const g = window.getSelection()
      if (!g.rangeCount || !box.contains(g.anchorNode) || !box.contains(g.focusNode)) return null
      const r = g.getRangeAt(0)
      return { from: offsetOf(r.startContainer, r.startOffset), to: offsetOf(r.endContainer, r.endOffset) }
    }
    const rangeOf = ({ from, to }) => {
      const r = document.createRange()
      r.setStart(...pointAt(from))
      r.setEnd(...pointAt(to))
      return r
    }
    // While a color or font is being picked the browser hides the selection,
    // so keep showing which words will change.
    const mark = () => {
      if (!window.CSS?.highlights) return
      if (active() || !s.sel || s.sel.from === s.sel.to) CSS.highlights.delete(MARK)
      else CSS.highlights.set(MARK, new Highlight(rangeOf(s.sel)))
    }
    const showSelection = () => {
      if (active()) {
        const g = window.getSelection()
        g.removeAllRanges()
        g.addRange(rangeOf(s.sel))
      }
      mark()
    }
    const tell = () => {
      const { from, to } = s.sel
      const info = from === to ? { style: s.pending || styleAt(s.runs, from, fallback()), mixed: {} } : summarize(sliceRuns(s.runs, from, to), fallback())
      latest.current.onSelect({ ...info, count: to - from })
    }

    // ---------- drawing ----------
    const draw = () => {
      box.replaceChildren(
        ...s.runs.map((r) => {
          const n = document.createElement('span')
          Object.assign(n.style, runCss(r, latest.current.scale))
          n.textContent = r.text
          return n
        }),
      )
      // A line break at the very end needs something after it to be seen.
      if (!s.runs.length || textOf(s.runs).endsWith('\n')) box.append(document.createElement('br'))
      showSelection()
    }

    // ---------- changes ----------
    const change = (runs, sel, kind) => {
      const now = Date.now()
      // Typing a word, or sliding a slider, is one step to undo.
      if (!(kind && s.last?.kind === kind && now - s.last.at < 1000)) {
        s.undo.push({ runs: s.runs, sel: s.sel })
        if (s.undo.length > 200) s.undo.shift()
      }
      s.last = { kind, at: now }
      s.redo = []
      s.runs = runs
      s.sel = sel
      commit()
    }
    const commit = () => {
      latest.current.onChange(packRuns(s.runs, latest.current.el))
      draw()
      tell()
    }
    const travel = (from, to) => {
      const step = from.pop()
      if (!step) return
      to.push({ runs: s.runs, sel: s.sel })
      Object.assign(s, { runs: step.runs, sel: step.sel, pending: null, last: null })
      commit()
    }
    const insert = ({ from, to }, pieces, kind) => {
      const n = lengthOf(pieces)
      change(replaceRange(s.runs, from, to, pieces), { from: from + n, to: from + n }, kind)
      s.pending = null
    }
    const typed = ({ from, to }, text, kind) => {
      const style = s.pending || (from === to ? styleAt(s.runs, from, fallback()) : summarize(sliceRuns(s.runs, from, to), fallback()).style)
      insert({ from, to }, [{ text: text.replace(/\r\n?/g, '\n'), ...style }], kind)
    }
    const remove = ({ from, to }, kind) => {
      if (from === to) return
      // Emptying the box keeps the style it had for whatever is typed next.
      const keep = to - from === len() ? styleAt(s.runs, from, fallback()) : null
      change(replaceRange(s.runs, from, to, []), { from, to: from }, kind)
      s.pending = keep
      tell()
    }

    api.current = {
      apply(patch) {
        const { from, to } = s.sel
        if (from === to) {
          s.pending = { ...(s.pending || styleAt(s.runs, from, fallback())), ...patch }
          tell()
        } else change(styleRange(s.runs, from, to, patch), s.sel, `style:${Object.keys(patch)}`)
      },
      focus() {
        box.focus()
        showSelection()
      },
    }
    const toggle = (key) => {
      const { from, to } = s.sel
      const on = from === to ? (s.pending || styleAt(s.runs, from, fallback()))[key] : sliceRuns(s.runs, from, to).every((r) => r[key])
      api.current.apply({ [key]: !on })
    }

    // The browser reports a moved cursor a moment late, so also look before acting.
    const moved = () => {
      if (s.composing || !active()) return
      const sel = readSelection()
      if (!sel || (sel.from === s.sel.from && sel.to === s.sel.to)) return
      Object.assign(s, { sel, pending: null, last: null })
      tell()
    }

    const target = (e) => {
      const t = e.getTargetRanges?.()[0]
      return t ? { from: offsetOf(t.startContainer, t.startOffset), to: offsetOf(t.endContainer, t.endOffset) } : null
    }
    const nextLetter = (pos, back) => {
      const text = textOf(s.runs)
      const letters = [...new Intl.Segmenter().segment(back ? text.slice(0, pos) : text.slice(pos))]
      const n = (back ? letters.at(-1) : letters[0])?.segment.length || 0
      return back ? { from: pos - n, to: pos } : { from: pos, to: pos + n }
    }

    const on = {
      beforeinput(e) {
        if (s.composing || e.inputType === 'insertCompositionText') return
        e.preventDefault()
        moved()
        const sel = s.sel
        const type = e.inputType
        if (type === 'insertText') typed(sel, e.data || '', /\s/.test(e.data) ? null : 'type')
        else if (type === 'insertReplacementText') typed(target(e) || sel, e.data ?? e.dataTransfer?.getData('text/plain') ?? '')
        else if (type === 'insertLineBreak' || type === 'insertParagraph') typed(sel, '\n')
        else if (type.startsWith('delete') && type !== 'deleteByDrag') {
          let r = sel.from === sel.to ? target(e) || sel : sel
          if (r.from === r.to) r = nextLetter(sel.from, !type.includes('Forward'))
          remove(r, 'delete')
        }
      },
      compositionstart() {
        s.composing = true
        s.sel = readSelection() || s.sel
      },
      compositionend() {
        s.composing = false
        const d = textDiff(textOf(s.runs), box.textContent)
        if (d.insert) typed(d, d.insert, 'type')
        else if (d.to > d.from) remove(d)
        else draw()
      },
      copy(e) {
        moved()
        if (s.sel.from === s.sel.to) return
        e.preventDefault()
        const part = sliceRuns(s.runs, s.sel.from, s.sel.to)
        e.clipboardData.setData('text/plain', textOf(part))
        e.clipboardData.setData(CLIP, JSON.stringify(part))
        if (e.type === 'cut') remove(s.sel)
      },
      paste(e) {
        e.preventDefault()
        moved()
        const sel = s.sel
        const own = e.clipboardData.getData(CLIP)
        if (own) return insert(sel, merge(JSON.parse(own)))
        const text = e.clipboardData.getData('text/plain')
        if (text) typed(sel, text)
      },
      dragstart: (e) => e.preventDefault(),
      focus: mark,
      blur: mark,
      keydown(e) {
        moved()
        const key = e.key.toLowerCase()
        const mod = e.ctrlKey || e.metaKey
        // Save and print work while typing; everything else stays in the text.
        if (!(mod && (key === 's' || key === 'p'))) e.stopPropagation()
        const own = { b: 'bold', i: 'italic', u: 'underline' }[key]
        if (e.key === 'Escape' && !e.isComposing) latest.current.onDone()
        else if (mod && own) toggle(own)
        else if (mod && (key === 'y' || (key === 'z' && e.shiftKey))) travel(s.redo, s.undo)
        else if (mod && key === 'z') travel(s.undo, s.redo)
        else return
        e.preventDefault()
      },
      pointerdown: (e) => e.stopPropagation(),
    }
    on.cut = on.copy
    for (const [name, fn] of Object.entries(on)) box.addEventListener(name, fn)
    document.addEventListener('selectionchange', moved)
    s.sel ??= { from: 0, to: len() }
    draw()
    api.current.focus()
    tell()
    return () => {
      for (const [name, fn] of Object.entries(on)) box.removeEventListener(name, fn)
      document.removeEventListener('selectionchange', moved)
      window.CSS?.highlights?.delete(MARK)
    }
  }, [])

  const style = { ...boxCss(el, 1), cursor: 'text' }
  if (bent) Object.assign(style, { columnCount: 'auto', whiteSpace: 'pre', fontSize: `${parseFloat(style.fontSize) * bentScale}px` })
  return <div ref={root} className={`text-editing ${bent ? `bent ${bent}` : ''}`} style={style} contentEditable suppressContentEditableWarning spellCheck role="textbox" aria-multiline="true" aria-label="Words in this box" />
}
