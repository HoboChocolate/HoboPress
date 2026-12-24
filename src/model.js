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
  letter: {
    id: 'letter',
    kind: 'newsletter',
    label: 'Newsletter, letter size 8.5 x 11 in',
    short: 'Letter newsletter',
    page: { w: inch(8.5), h: inch(11) },
    pageNames: ['Page 1'],
    paperOptions: ['letterPage'],
    // Newsletters can have any number of pages, and show a margin guide
    // because most home printers can't print right to the edge.
    multiPage: true,
    maxPages: 12,
    margin: inch(0.5),
  },
}

export const PAPERS = {
  card5x7: { id: 'card5x7', label: '5 x 7 in card stock, one card per sheet' },
  letter2up: { id: 'letter2up', label: 'Letter paper, two cards per sheet with cut marks' },
  letterFold: { id: 'letterFold', label: 'Letter paper, landscape, fold in half' },
  letterPage: { id: 'letterPage', label: 'Letter paper, one page per sheet' },
}

export function newPage(name, background = { color: '#ffffff', pattern: 'none', patternColor: '#ffffff' }) {
  return { id: uid('pg'), name, background, elements: [] }
}

export const kindOf = (project) => FORMATS[project.format]?.kind || 'card'
// The word to use in messages: "card" or "newsletter".
export const nounFor = (project) => kindOf(project)

export function newProject(formatId = 'flat5x7', title = 'My Holiday Card') {
  const f = FORMATS[formatId]
  return {
    app: 'HoboPress',
    version: 1,
    kind: f.kind || 'card',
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
  { id: 'Merriweather', label: 'Merriweather (easy reading)' },
  { id: 'Oswald', label: 'Oswald (headline)' },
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
    columns: 1,
    underline: false,
    strike: false,
    highlight: '', // color behind the words, '' for none
    spacing: 0, // extra pixels between letters
    outlineWidth: 0,
    outlineColor: '#ffffff',
    // runs: pieces with their own font, size or color (see richText.js)
    // warp: { kind, bend, ribbon, ribbonColor } bends the words (see warp.js)
    // role: '' | 'masthead' | 'headline' | 'article' | 'caption'.
    // Articles also carry `notes` (Randolph's short brief) and an `articleId`
    // shared with their headline, ready for AI-written articles later.
    role: '',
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
// A copy of a page with fresh ids. Headlines and stories that belonged
// together stay linked to each other (with a new shared articleId).
export function clonePage(page) {
  const copy = structuredClone(page)
  const articles = new Map()
  copy.id = uid('pg')
  copy.elements.forEach((e) => {
    e.id = uid()
    if (e.articleId) {
      if (!articles.has(e.articleId)) articles.set(e.articleId, uid('art'))
      e.articleId = articles.get(e.articleId)
    }
  })
  return copy
}

export function cloneWithNewIds(project) {
  return { ...structuredClone(project), pages: project.pages.map(clonePage) }
}

export function validateProject(obj) {
  if (!obj || obj.app !== 'HoboPress' || !Array.isArray(obj.pages) || !FORMATS[obj.format]) {
    throw new Error('This file is not a HoboPress project.')
  }
  return obj
}

// Gives newsletter pages their running names (Page 1, Page 2, ...).
export function renumberPages(project) {
  if (!FORMATS[project.format]?.multiPage) return project
  return { ...project, pages: project.pages.map((p, i) => (p.name === `Page ${i + 1}` ? p : { ...p, name: `Page ${i + 1}` })) }
}
