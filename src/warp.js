// Bends words into arcs, waves and other shapes, with an optional ribbon behind
// them. The letters' real outlines are bent, so the result is a sharp drawing
// that looks the same on screen, on paper, in a PDF and on the website.
import { baseStyle, fullRuns } from './richText.js'

export const WARPS = {
  straight: { label: 'Straight' },
  arc: { label: 'Arc', bend: 45 },
  circle: { label: 'Circle', bend: 70 },
  arch: { label: 'Rainbow', bend: 55 },
  hill: { label: 'Hill', bend: 70 },
  valley: { label: 'Valley', bend: 70 },
  bulge: { label: 'Bulge', bend: 65 },
  pinch: { label: 'Pinch', bend: 55 },
  wave: { label: 'Wave', bend: 45 },
  ripple: { label: 'Ripple', bend: 35 },
  rise: { label: 'Uphill', bend: 40 },
  grow: { label: 'Growing', bend: 50 },
  crawl: { label: 'Far away', bend: 55 },
}

export const RIBBONS = {
  none: 'None',
  folded: 'Folded ribbon',
  flag: 'Ribbon with cut ends',
  tag: 'Rounded tag',
}

export const isWarped = (el) => el.type === 'text' && !!el.warp

/** Returns a function that moves any point of the flat words to its bent place. */
export function bender(kind, bend, { x0, x1, y0, y1 }) {
  const b = Math.max(-1, Math.min(1, bend / 100))
  const W = x1 - x0
  const H = y1 - y0
  const cx = (x0 + x1) / 2
  const cy = (y0 + y1) / 2
  const t = (x) => (2 * (x - cx)) / W // -1 at the left end, 1 at the right end
  const dome = (x) => 1 - t(x) ** 2
  if (kind === 'arc' || kind === 'circle') {
    const sweep = kind === 'circle' ? Math.sign(b || 1) * (200 + 145 * Math.abs(b)) : b * 300
    if (Math.abs(sweep) < 2) return (x, y) => [x, y]
    const R = W / ((sweep * Math.PI) / 180) // negative when bending downward
    const foot = R > 0 ? y1 : y0 // the side nearest the middle keeps its length
    return (x, y) => {
      const a = (x - cx) / R
      const r = R + foot - y
      return [cx + r * Math.sin(a), foot + R - r * Math.cos(a)]
    }
  }
  // How much taller letters get when growing; when shrinking, never to nothing.
  const stretch = (amount) => (amount >= 0 ? 1 + 1.4 * amount : 1 + 0.75 * amount)
  switch (kind) {
    case 'arch':
      return (x, y) => [x, y - b * Math.max(H, W * 0.3) * dome(x)]
    case 'hill':
      return (x, y) => [x, y1 - (y1 - y) * stretch(b * dome(x))]
    case 'valley':
      return (x, y) => [x, y0 + (y - y0) * stretch(b * dome(x))]
    case 'bulge':
      return (x, y) => [x, cy + (y - cy) * stretch(b * dome(x))]
    case 'pinch':
      return (x, y) => [x, cy + (y - cy) * stretch(-b * dome(x))]
    case 'wave':
      return (x, y) => [x, y - b * Math.max(H * 0.6, W * 0.12) * Math.sin(Math.PI * t(x))]
    case 'ripple':
      return (x, y) => [x, y - b * Math.max(H * 0.5, W * 0.06) * Math.sin(3 * Math.PI * t(x))]
    case 'rise':
      return (x, y) => [x, y - b * W * 0.35 * t(x)]
    case 'grow':
      return (x, y) => [x, cy + (y - cy) * (1 + 0.8 * b * t(x))]
    case 'crawl':
      return (x, y) => [cx + (x - cx) * (1 - 0.7 * (b >= 0 ? b * ((y1 - y) / H) : -b * ((y - y0) / H))), y]
    default:
      return (x, y) => [x, y]
  }
}

// ---------- drawing with bent lines ----------
// Long lines and curves are cut into short pieces first, so they bend smoothly.
function pen(bend, step) {
  let d = ''
  let px = 0
  let py = 0
  let sx = 0
  let sy = 0
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }
  const at = (x, y) => {
    const [X, Y] = bend(x, y)
    if (X < box.x0) box.x0 = X
    if (X > box.x1) box.x1 = X
    if (Y < box.y0) box.y0 = Y
    if (Y > box.y1) box.y1 = Y
    return `${Math.round(X * 100) / 100} ${Math.round(Y * 100) / 100}`
  }
  const cuts = (len) => Math.max(1, Math.ceil(len / step))
  const me = {
    box,
    move(x, y) {
      d += `M${at(x, y)}`
      px = sx = x
      py = sy = y
    },
    line(x, y) {
      const n = cuts(Math.hypot(x - px, y - py))
      for (let i = 1; i <= n; i++) d += `L${at(px + ((x - px) * i) / n, py + ((y - py) * i) / n)}`
      px = x
      py = y
    },
    curve(...p) {
      // Quadratic curves are raised to cubic, so there is one case to cut up.
      const [x1, y1, x2, y2, x, y] =
        p.length === 6 ? p : [px + (2 / 3) * (p[0] - px), py + (2 / 3) * (p[1] - py), p[2] + (2 / 3) * (p[0] - p[2]), p[3] + (2 / 3) * (p[1] - p[3]), p[2], p[3]]
      const n = cuts(Math.hypot(x1 - px, y1 - py) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(x - x2, y - y2))
      const f = (a, b, c, e, t) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * e
      const g = (a, b, c, e, t) => 3 * ((1 - t) ** 2 * (b - a) + 2 * (1 - t) * t * (c - b) + t * t * (e - c))
      const X = (t) => f(px, x1, x2, x, t)
      const Y = (t) => f(py, y1, y2, y, t)
      const h = 1 / (3 * n)
      for (let i = 0; i < n; i++) {
        const a = i / n
        const b = (i + 1) / n
        d += `C${at(X(a) + g(px, x1, x2, x, a) * h, Y(a) + g(py, y1, y2, y, a) * h)} ${at(X(b) - g(px, x1, x2, x, b) * h, Y(b) - g(py, y1, y2, y, b) * h)} ${at(X(b), Y(b))}`
      }
      px = x
      py = y
    },
    close() {
      if (Math.hypot(px - sx, py - sy) > 0.01) me.line(sx, sy)
      d += 'Z'
    },
    polygon(points) {
      points.forEach(([x, y], i) => (i ? me.line(x, y) : me.move(x, y)))
      me.close()
    },
    take() {
      const out = d
      d = ''
      return out
    },
  }
  return me
}

export function darken(hex, amount) {
  const n = parseInt(hex.slice(1), 16)
  return '#' + [16, 8, 0].map((s) => Math.round(((n >> s) & 255) * (1 - amount)).toString(16).padStart(2, '0')).join('')
}

// The words set out flat: which letter goes where, before any bending.
function layOut(el, fontsFor) {
  const lines = [[]]
  for (const r of fullRuns(el)) {
    r.text.split('\n').forEach((text, i) => {
      if (i) lines.push([])
      if (text) lines[lines.length - 1].push({ ...r, text })
    })
  }
  const base = baseStyle(el)
  const missing = new Set()
  let y = 0
  const set = lines.map((runs, li) => {
    const big = Math.max(...(runs.length ? runs.map((r) => r.fontSize) : [base.fontSize]))
    if (li) y += big * (el.lineHeight || 1.2)
    let x = 0
    const pieces = runs.map((r) => {
      const { fonts, slant, thicken } = fontsFor(r)
      const start = x
      const glyphs = []
      // Accented letters can live in a second file of the same font.
      const chunks = []
      for (const ch of r.text) {
        const font = fonts.find((f) => f.hasChar(ch))
        if (!font) {
          missing.add(ch)
          continue
        }
        const last = chunks[chunks.length - 1]
        if (last?.font === font) last.text += ch
        else chunks.push({ font, text: ch })
      }
      for (const { font, text } of chunks) {
        const k = r.fontSize / font.unitsPerEm
        let prev = null
        for (const g of font.stringToGlyphs(text)) {
          if (prev) x += font.getKerningValue(prev, g) * k
          glyphs.push({ glyph: g, x, font })
          x += g.advanceWidth * k + (el.spacing || 0)
          prev = g
        }
      }
      return { run: r, glyphs, x0: start, x1: x, slant, thicken }
    })
    return { y, big, width: Math.max(0, x - (pieces.length ? el.spacing || 0 : 0)), pieces }
  })
  return { set, missing: [...missing] }
}

/**
 * The finished drawing: { layers: [{ d, fill, stroke, strokeWidth, part }], box, missing }.
 * `fontsFor(style)` gives the font files for a style (see warpFonts.js).
 */
export function bendText(el, fontsFor) {
  const { set, missing } = layOut(el, fontsFor)
  const fs = el.fontSize
  const wide = Math.max(1, ...set.map((l) => l.width))
  const shift = (l) => (el.align === 'right' ? wide - l.width : el.align === 'center' ? (wide - l.width) / 2 : 0)

  // The space the words really fill, at least as tall as a capital letter.
  const ink = { x0: 0, x1: wide, y0: Infinity, y1: -Infinity }
  for (const l of set) {
    ink.y0 = Math.min(ink.y0, l.y - l.big * 0.7)
    ink.y1 = Math.max(ink.y1, l.y)
    for (const p of l.pieces) {
      for (const g of p.glyphs) {
        const b = g.glyph.getBoundingBox()
        if (b.x1 === b.x2) continue
        const k = p.run.fontSize / g.font.unitsPerEm
        const x = shift(l) + g.x
        ink.x0 = Math.min(ink.x0, x + b.x1 * k)
        ink.x1 = Math.max(ink.x1, x + b.x2 * k)
        ink.y0 = Math.min(ink.y0, l.y - b.y2 * k)
        ink.y1 = Math.max(ink.y1, l.y - b.y1 * k)
      }
    }
  }

  const ribbon = el.warp?.ribbon && el.warp.ribbon !== 'none' ? el.warp.ribbon : null
  const band = ribbon ? { x0: ink.x0 - fs * 0.5, x1: ink.x1 + fs * 0.5, y0: ink.y0 - fs * 0.28, y1: ink.y1 + fs * 0.28 } : ink
  const tail = ribbon === 'folded' ? fs * 0.95 : ribbon === 'flag' ? fs * 0.6 : 0
  const domain = { ...band, x0: band.x0 - tail, x1: band.x1 + tail }
  const p = pen(bender(el.warp?.kind || 'straight', el.warp?.bend ?? 0, domain), Math.max(2, fs / 7))
  const layers = []
  const add = (part, fill, extra) => {
    const d = p.take()
    if (d) layers.push({ part, d, fill, ...extra })
  }

  if (ribbon) {
    const color = el.warp.ribbonColor || '#b3261e'
    const mid = (band.y0 + band.y1) / 2
    const notch = fs * 0.35
    if (ribbon === 'folded') {
      const drop = fs * 0.24
      const tuck = fs * 0.4
      for (const [edge, out] of [[band.x0, -1], [band.x1, 1]]) {
        const inner = edge - out * tuck
        const outer = edge + out * tail
        p.polygon([[inner, band.y0 + drop], [outer, band.y0 + drop], [outer - out * notch, mid + drop], [outer, band.y1 + drop], [inner, band.y1 + drop]])
      }
      add('ribbon', darken(color, 0.2))
      for (const [edge, out] of [[band.x0, -1], [band.x1, 1]]) p.polygon([[edge, band.y1], [edge - out * tuck, band.y1], [edge - out * tuck, band.y1 + drop]])
      add('ribbon', darken(color, 0.5))
      p.polygon([[band.x0, band.y0], [band.x1, band.y0], [band.x1, band.y1], [band.x0, band.y1]])
    } else if (ribbon === 'flag') {
      p.polygon([[domain.x0, band.y0], [domain.x1, band.y0], [domain.x1 - notch, mid], [domain.x1, band.y1], [domain.x0, band.y1], [domain.x0 + notch, mid]])
    } else {
      const r = Math.min(fs * 0.45, (band.y1 - band.y0) / 2)
      const c = r * 0.45
      p.move(band.x0 + r, band.y0)
      p.line(band.x1 - r, band.y0)
      p.curve(band.x1 - c, band.y0, band.x1, band.y0 + c, band.x1, band.y0 + r)
      p.line(band.x1, band.y1 - r)
      p.curve(band.x1, band.y1 - c, band.x1 - c, band.y1, band.x1 - r, band.y1)
      p.line(band.x0 + r, band.y1)
      p.curve(band.x0 + c, band.y1, band.x0, band.y1 - c, band.x0, band.y1 - r)
      p.line(band.x0, band.y0 + r)
      p.curve(band.x0, band.y0 + c, band.x0 + c, band.y0, band.x0 + r, band.y0)
      p.close()
    }
    add('ribbon', color)
  }

  const eachPiece = (fn) => set.forEach((l) => l.pieces.forEach((q) => fn(q, l.y, shift(l), q.run)))
  const bar = (q, dx, y0, y1) => q.x1 > q.x0 && p.polygon([[dx + q.x0, y0], [dx + q.x1, y0], [dx + q.x1, y1], [dx + q.x0, y1]])
  eachPiece((q, y, dx, r) => {
    if (!r.highlight) return
    bar(q, dx, y - r.fontSize * 0.95, y + r.fontSize * 0.27)
    add('highlight', r.highlight)
  })
  const ow = el.outlineWidth || 0
  eachPiece((q, y, dx, r) => {
    for (const g of q.glyphs) {
      const k = r.fontSize / g.font.unitsPerEm
      const X = (x, yy) => dx + g.x + (x + (q.slant ? yy * 0.2 : 0)) * k
      const Y = (yy) => y - yy * k
      for (const c of g.glyph.path.commands) {
        if (c.type === 'M') p.move(X(c.x, c.y), Y(c.y))
        else if (c.type === 'L') p.line(X(c.x, c.y), Y(c.y))
        else if (c.type === 'Q') p.curve(X(c.x1, c.y1), Y(c.y1), X(c.x, c.y), Y(c.y))
        else if (c.type === 'C') p.curve(X(c.x1, c.y1), Y(c.y1), X(c.x2, c.y2), Y(c.y2), X(c.x, c.y), Y(c.y))
        else if (c.type === 'Z') p.close()
      }
    }
    if (r.underline) bar(q, dx, y + r.fontSize * 0.1, y + r.fontSize * 0.16)
    if (r.strike) bar(q, dx, y - r.fontSize * 0.3, y - r.fontSize * 0.24)
    add('letters', r.color, { thicken: q.thicken ? r.fontSize * 0.035 : 0 })
  })

  const pad = ow + 0.5
  const b = p.box.x1 > p.box.x0 ? p.box : { x0: 0, x1: wide, y0: -fs, y1: 0 }
  return { layers, missing, box: { x: b.x0 - pad, y: b.y0 - pad, w: b.x1 - b.x0 + 2 * pad, h: b.y1 - b.y0 + 2 * pad } }
}
