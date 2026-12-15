// Core data model for HoboPress projects.
// All positions and sizes are in CSS pixels at 96 per inch, so a page
// prints at exactly its real size.

export const DPI = 96
export const inch = (n) => Math.round(n * DPI)

let counter = 0
export const uid = (p = 'el') => `${p}_${Date.now().toString(36)}_${(counter++).toString(36)}`

// Card formats. `sheets` describes how pages are laid onto paper for printing.
export const FORMATS = {
  flat5x7: {
    id: 'flat5x7',
    label: 'Flat card, 5 x 7 in (portrait)',
    short: '5x7 flat',
    page: { w: inch(5), h: inch(7) },
    pageNames: ['Front', 'Back'],
    paperOptions: ['card5x7', 'letter2up'],
  },
  flat7x5: {
    id: 'flat7x5',
    label: 'Flat card, 7 x 5 in (landscape)',
    short: '7x5 flat',
    page: { w: inch(7), h: inch(5) },
    pageNames: ['Front', 'Back'],
    paperOptions: ['card5x7', 'letter2up'],
  },
  folded: {
    id: 'folded',
    label: 'Folded card, 5.5 x 8.5 in (prints on letter paper)',
    short: 'Folded',
    page: { w: inch(5.5), h: inch(8.5) },
    pageNames: ['Front cover', 'Inside left', 'Inside right', 'Back'],
    paperOptions: ['letterFold'],
  },
}

export const PAPERS = {
  card5x7: { id: 'card5x7', label: '5 x 7 in card stock, one card per sheet' },
  letter2up: { id: 'letter2up', label: 'Letter paper, two cards per sheet with cut marks' },
  letterFold: { id: 'letterFold', label: 'Letter paper, landscape, fold in half' },
}

export function newPage(name, background = { color: '#ffffff', pattern: 'none', patternColor: '#ffffff' }) {
  return { id: uid('pg'), name, background, elements: [] }
}

export function newProject(formatId = 'flat5x7', title = 'My Holiday Card') {
  const f = FORMATS[formatId]
  return {
    app: 'HoboPress',
    version: 1,
    kind: 'card',
    title,
    format: formatId,
    pages: f.pageNames.map((n) => newPage(n)),
  }
}

export const FONTS = [
  { id: 'Mountains of Christmas', label: 'Mountains of Christmas' },
  { id: 'Great Vibes', label: 'Great Vibes (script)' },
  { id: 'Dancing Script', label: 'Dancing Script' },
  { id: 'Playfair Display', label: 'Playfair Display' },
  { id: 'Cinzel', label: 'Cinzel (classic caps)' },
  { id: 'Lato', label: 'Lato (clean)' },
]

export function textEl(props) {
  return {
    id: uid(),
    type: 'text',
    x: 40, y: 40, w: 300, h: 80, rotation: 0,
    text: 'Double-click to edit',
    fontFamily: 'Playfair Display',
    fontSize: 32,
    color: '#222222',
    align: 'center',
    bold: false,
    italic: false,
    lineHeight: 1.2,
    shadow: false,
    ...props,
  }
}

export function imageEl(props) {
  return {
    id: uid(),
    type: 'image',
    x: 40, y: 40, w: 300, h: 300, rotation: 0,
    src: null,
    radius: 0, // percent; 50 = circle
    borderWidth: 0,
    borderColor: '#ffffff',
    zoom: 1,
    panX: 50,
    panY: 50,
    ...props,
  }
}

export function stickerEl(props) {
  return {
    id: uid(),
    type: 'sticker',
    x: 40, y: 40, w: 80, h: 80, rotation: 0,
    kind: 'star',
    color: '#f2c14e',
    opacity: 1,
    ...props,
  }
}

export function shapeEl(props) {
  return {
    id: uid(),
    type: 'shape',
    x: 0, y: 0, w: 200, h: 100, rotation: 0,
    shape: 'rect', // rect | ellipse
    fill: '#b3261e',
    opacity: 1,
    radius: 0,
    strokeWidth: 0,
    strokeColor: '#ffffff',
    ...props,
  }
}

// Fresh ids for every page and element, so a template can be reused.
export function cloneWithNewIds(project) {
  const copy = structuredClone(project)
  copy.pages.forEach((p) => {
    p.id = uid('pg')
    p.elements.forEach((e) => (e.id = uid()))
  })
  return copy
}

export function validateProject(obj) {
  if (!obj || obj.app !== 'HoboPress' || !Array.isArray(obj.pages) || !FORMATS[obj.format]) {
    throw new Error('This file is not a HoboPress card project.')
  }
  return obj
}
