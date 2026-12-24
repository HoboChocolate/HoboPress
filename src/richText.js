// Text whose words can each have their own font, size, color and style.
//
// A text element keeps its whole words in `text` and its main style in its own
// fields (fontFamily, fontSize, color, ...). When part of it looks different it
// also has `runs`: pieces that add up to `text`, each listing only what differs.
// A piece's size is a `scale` of the element's fontSize, so making the whole
// box bigger keeps a big word big. Elements without `runs` are all one style.

export const STYLE_KEYS = ['fontFamily', 'fontSize', 'color', 'bold', 'italic', 'underline', 'strike', 'highlight']

const BLANK = { fontFamily: 'Lato', fontSize: 16, color: '#222222', bold: false, italic: false, underline: false, strike: false, highlight: '' }

export function baseStyle(el) {
  const out = {}
  for (const k of STYLE_KEYS) out[k] = el[k] ?? BLANK[k]
  return out
}

const same = (a, b) => STYLE_KEYS.every((k) => a[k] === b[k])
const pick = (r) => Object.fromEntries(STYLE_KEYS.map((k) => [k, r[k]]))
const round = (n) => Math.round(n * 10) / 10

// Pieces are ignored if they no longer match the words (for example when the
// words were replaced by something that knows nothing about pieces).
export const hasRuns = (el) => Array.isArray(el.runs) && el.runs.length > 0 && el.runs.map((r) => r.text).join('') === el.text

/** The element's words as pieces that each carry a complete style. */
export function fullRuns(el) {
  const base = baseStyle(el)
  if (!hasRuns(el)) return el.text ? [{ text: el.text, ...base }] : []
  return merge(
    el.runs.map(({ text, scale, ...own }) => ({ text, ...base, ...own, fontSize: scale ? round(base.fontSize * scale) : base.fontSize })),
  )
}

/** Joins neighbours that look the same and drops empty pieces. */
export function merge(runs) {
  const out = []
  for (const r of runs) {
    if (!r.text) continue
    const last = out[out.length - 1]
    if (last && same(last, r)) last.text += r.text
    else out.push({ ...r })
  }
  return out
}

/** Turns complete pieces back into element fields: `text`, `runs` and the main style. */
export function packRuns(full, el) {
  const runs = merge(full)
  const base = baseStyle(el)
  // Whatever every piece agrees on is simply the element's own style.
  if (runs.length) for (const k of STYLE_KEYS) if (runs.every((r) => r[k] === runs[0][k])) base[k] = runs[0][k]
  const packed = runs.map((r) => {
    const own = { text: r.text }
    for (const k of STYLE_KEYS) {
      if (r[k] === base[k]) continue
      if (k === 'fontSize') own.scale = Math.round((r.fontSize / base.fontSize) * 1e5) / 1e5
      else own[k] = r[k]
    }
    return own
  })
  return { ...base, text: runs.map((r) => r.text).join(''), runs: packed.some((r) => Object.keys(r).length > 1) ? packed : undefined }
}

/** Splits pieces at two places; the middle part is what lies between them. */
function cut(runs, from, to) {
  const parts = [[], [], []]
  let at = 0
  for (const r of runs) {
    const end = at + r.text.length
    const bits = [[at, Math.min(end, from)], [Math.max(at, from), Math.min(end, to)], [Math.max(at, to), end]]
    bits.forEach(([a, b], i) => b > a && parts[i].push({ ...r, text: r.text.slice(a - at, b - at) }))
    at = end
  }
  return parts
}

export const sliceRuns = (runs, from, to) => cut(runs, from, to)[1]
export const lengthOf = (runs) => runs.reduce((n, r) => n + r.text.length, 0)
export const textOf = (runs) => runs.map((r) => r.text).join('')

/** Replaces the words between two places with other pieces. */
export function replaceRange(runs, from, to, pieces) {
  const [before, , after] = cut(runs, from, to)
  return merge([...before, ...pieces, ...after])
}

/** Changes the style of the words between two places. */
export function styleRange(runs, from, to, patch) {
  const [before, mid, after] = cut(runs, from, to)
  return merge([...before, ...mid.map((r) => ({ ...r, ...patch })), ...after])
}

/** The style new words get when typed at a place: that of the letter before it. */
export function styleAt(runs, pos, fallback) {
  if (!runs.length) return fallback
  const [r] = pos > 0 ? sliceRuns(runs, pos - 1, pos) : runs
  return pick(r || runs[runs.length - 1])
}

/** One style describing some pieces, and which parts of it differ among them. */
export function summarize(runs, fallback) {
  if (!runs.length) return { style: fallback, mixed: {} }
  const mixed = {}
  for (const k of STYLE_KEYS) if (runs.some((r) => r[k] !== runs[0][k])) mixed[k] = true
  return { style: pick(runs[0]), mixed }
}

/** Changes a whole box: every word follows, but bigger words stay bigger. */
export function styleAll(el, patch) {
  if (!hasRuns(el)) return patch
  const runs = el.runs.map((r) => Object.fromEntries(Object.entries(r).filter(([k]) => k === 'text' || !(k in patch))))
  return { ...patch, runs: runs.some((r) => Object.keys(r).length > 1) ? runs : undefined }
}

/** Finds the one stretch that differs between two texts. */
export function textDiff(a, b) {
  let from = 0
  while (from < a.length && from < b.length && a[from] === b[from]) from++
  let end = 0
  while (end < a.length - from && end < b.length - from && a[a.length - 1 - end] === b[b.length - 1 - end]) end++
  return { from, to: a.length - end, insert: b.slice(from, b.length - end) }
}

export function fontsIn(el) {
  return new Set([el.fontFamily, ...(hasRuns(el) ? el.runs.map((r) => r.fontFamily).filter(Boolean) : [])])
}

// ---------- how it is drawn ----------
const lines = (s) => [s.underline && 'underline', s.strike && 'line-through'].filter(Boolean).join(' ') || 'none'

/** CSS for one piece. `k` lays it out that many times larger (see webExport.js). */
export const runCss = (s, k = 1) => ({
  fontFamily: `'${s.fontFamily}', serif`,
  fontSize: `${s.fontSize * k}px`,
  color: s.color,
  fontWeight: s.bold ? 700 : 400,
  fontStyle: s.italic ? 'italic' : 'normal',
  textDecorationLine: lines(s),
  backgroundColor: s.highlight || 'transparent',
})

/** Does this element need its words drawn piece by piece? */
export const needsPieces = (el) => hasRuns(el) || !!(el.underline || el.strike || el.highlight)

/**
 * CSS for the box around the words. With mixed sizes the box itself uses the
 * smallest one, or a line of small words would be spaced like the big ones.
 */
export function boxCss(el, k = 1) {
  const size = hasRuns(el) ? Math.min(...fullRuns(el).map((r) => r.fontSize)) : el.fontSize
  const css = {
    width: '100%',
    height: '100%',
    fontFamily: `'${el.fontFamily}', serif`,
    fontSize: `${size * k}px`,
    color: el.color,
    textAlign: el.align,
    fontWeight: el.bold ? 700 : 400,
    fontStyle: el.italic ? 'italic' : 'normal',
    lineHeight: el.lineHeight,
    letterSpacing: el.spacing ? `${el.spacing * k}px` : 'normal',
    whiteSpace: 'pre-wrap',
    overflowWrap: 'break-word',
    textShadow: el.shadow ? `0 ${2 * k}px ${6 * k}px rgba(0,0,0,.35)` : 'none',
    outline: 'none',
  }
  if (el.outlineWidth) {
    // Drawn behind the letters, so it grows outward and never eats into them.
    css.WebkitTextStroke = `${el.outlineWidth * 2 * k}px ${el.outlineColor || '#ffffff'}`
    css.paintOrder = 'stroke fill'
  }
  if (el.columns > 1) Object.assign(css, { columnCount: el.columns, columnGap: `${Math.round(el.fontSize * 1.6) * k}px`, columnFill: 'balance', overflow: 'hidden' })
  if (k > 1) Object.assign(css, { width: `${k * 100}%`, height: `${k * 100}%`, transform: `scale(${1 / k})`, transformOrigin: '0 0' })
  return css
}
