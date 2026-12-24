// Color sums for the color picker, and the colors it offers.

export const PALETTE = [
  ['Holiday', ['#b3261e', '#7d1420', '#d7263d', '#1f5c3a', '#0f3d2e', '#5a8f5c', '#f2c14e', '#c9962c', '#1d2b4f', '#fff8ef']],
  ['Bright', ['#ff3b30', '#ff7a00', '#ffc400', '#7ac70c', '#00a86b', '#00b8d9', '#2f6fdf', '#6b3fd4', '#c724b1', '#ff5c8a']],
  ['Soft', ['#f7c5c0', '#fbd9b5', '#fff0b3', '#d5e8c8', '#bfe3dc', '#c5dff5', '#cfd3f3', '#e2ccf0', '#f6cfe0', '#ead9c8']],
  ['Earthy', ['#5b2e1f', '#8b5e3c', '#b07d4f', '#d2a679', '#6b6b3a', '#8a9a5b', '#4e6e6b', '#36525e', '#7a4b5c', '#a8553a']],
  ['Plain', ['#000000', '#222222', '#444444', '#6b6b6b', '#8f8f8f', '#b0b0b0', '#c0c7d1', '#dcdcdc', '#f1f1f1', '#ffffff']],
]

/** Reads "#abc", "abc" or "#aabbcc". Returns "#aabbcc", or null if it is not a color. */
export function readHex(text) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(text).trim())
  if (!m) return null
  const h = m[1].toLowerCase()
  return '#' + (h.length === 3 ? [...h].map((c) => c + c).join('') : h)
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

export function hexToHsv(hex) {
  const [r, g, b] = rgb(hex).map((v) => v / 255)
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  return { h: h * 60, s: max ? d / max : 0, v: max }
}

export function hsvToHex({ h, s, v }) {
  const f = (n) => {
    const k = (n + h / 60) % 6
    return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, '0')
  }
  return `#${f(5)}${f(3)}${f(1)}`
}

export function isLight(hex) {
  const [r, g, b] = rgb(readHex(hex) || '#000000')
  return (r * 299 + g * 587 + b * 114) / 1000 > 150
}

/** The colors a card or newsletter already uses, most used first. */
export function colorsIn(project) {
  const count = new Map()
  const add = (c) => readHex(c || '') && count.set(c.toLowerCase(), (count.get(c.toLowerCase()) || 0) + 1)
  for (const page of project.pages) {
    add(page.background?.color)
    if (page.background?.pattern && page.background.pattern !== 'none') add(page.background.patternColor)
    for (const e of page.elements) {
      if (e.type === 'text' || e.type === 'sticker') add(e.color)
      if (e.type === 'text') add(e.highlight)
      if (e.outlineWidth) add(e.outlineColor)
      if (e.fill) add(e.fill)
      if (e.borderWidth) add(e.borderColor)
      if (e.strokeWidth) add(e.strokeColor)
      if (e.warp?.ribbon && e.warp.ribbon !== 'none') add(e.warp.ribbonColor)
      for (const r of e.runs || []) {
        add(r.color)
        add(r.highlight)
      }
    }
  }
  return [...count].sort((a, b) => b[1] - a[1]).map(([c]) => c).slice(0, 20)
}
