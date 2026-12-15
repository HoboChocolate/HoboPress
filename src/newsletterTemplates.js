// Starter newsletter templates and page layouts (letter size, 816 x 1056 px).
// Everything sits inside the 0.5 in margin so home printers don't clip it.
import { newProject, newPage, renumberPages, textEl, imageEl, shapeEl, stickerEl, uid } from './model.js'

const YEAR = new Date().getFullYear()
const SEASON = ['Winter', 'Winter', 'Spring', 'Spring', 'Spring', 'Summer', 'Summer', 'Summer', 'Fall', 'Fall', 'Fall', 'Winter'][new Date().getMonth()]

const W = 816
const M = 48 // margin
const CW = W - M * 2 // content width (720)

export const THEMES = {
  classic: { name: 'Classic navy', ink: '#2b2620', accent: '#1d2b4f', soft: '#eef1f7', light: '#fff8ef', gold: '#c9962b', head: 'Playfair Display', body: 'Merriweather' },
  holiday: { name: 'Holiday red', ink: '#2b2620', accent: '#b3261e', soft: '#f6ece4', light: '#fff8ef', gold: '#1f5c3a', head: 'Playfair Display', body: 'Merriweather' },
  bright: { name: 'Bright and modern', ink: '#26303b', accent: '#2a7f74', soft: '#e8f3f1', light: '#ffffff', gold: '#e0893a', head: 'Oswald', body: 'Lato' },
}

const bg = (color = '#ffffff') => ({ color, pattern: 'none', patternColor: '#ffffff' })

const STORY =
  "Tell everyone what's been happening. Who did what, where you went, and what made you laugh. Double-click this text to replace it with your own story.\n\nA few short paragraphs work well. If the words don't fit, HoboPress will tell you, and you can make the box bigger or the text smaller."
const SHORT = 'Double-click to write a short update. Two or three sentences is plenty for a little box like this one.'

// A headline and its story, linked by a shared articleId.
export function article(t, { x, y, w, headline, body = STORY, bodyH, headH = 48, headSize = 30, bodySize = 14, columns = 1 }) {
  const articleId = uid('art')
  return [
    textEl({ x, y, w, h: headH, text: headline, fontFamily: t.head, fontSize: headSize, color: t.accent, align: 'left', bold: true, lineHeight: 1.15, role: 'headline', articleId }),
    textEl({ x, y: y + headH + 6, w, h: bodyH, text: body, fontFamily: t.body, fontSize: bodySize, color: t.ink, align: 'left', lineHeight: 1.6, columns, role: 'article', articleId, notes: '' }),
  ]
}

const caption = (t, x, y, w, text = 'Add a caption') =>
  textEl({ x, y, w, h: 24, text, fontFamily: t.body, fontSize: 12, italic: true, color: '#6b6258', align: 'left', role: 'caption' })

const rule = (t, y, x = M, w = CW, h = 3) => shapeEl({ x, y, w, h, fill: t.accent })

function masthead(t, title, subtitle) {
  return [
    shapeEl({ x: M, y: M, w: CW, h: 128, fill: t.accent, radius: 10 }),
    textEl({ x: M + 16, y: M + 14, w: CW - 32, h: 70, text: title, fontFamily: t.head, fontSize: 54, color: t.light, bold: true, role: 'masthead' }),
    textEl({ x: M + 16, y: M + 88, w: CW - 32, h: 28, text: subtitle, fontFamily: 'Lato', fontSize: 16, color: t.light, role: 'masthead' }),
  ]
}

const runningHead = (t, title) => [
  textEl({ x: M, y: M, w: CW, h: 22, text: title, fontFamily: 'Lato', fontSize: 12, color: '#7a6f62', align: 'left', bold: true }),
  rule(t, M + 26, M, CW, 2),
]

// ---------- page layouts (also offered in the editor's "Pages" tab) ----------

export const PAGE_LAYOUTS = [
  {
    id: 'story-photo',
    name: 'Big story with photo',
    make: (t) => {
      const [head, body] = article(t, { x: M, y: 96, w: CW, headline: 'Headline for your story', headH: 52, headSize: 36, bodyH: 420, columns: 2 })
      return [head, imageEl({ x: M, y: 158, w: CW, h: 380 }), caption(t, M, 544, CW), { ...body, y: 584 }]
    },
  },
  {
    id: 'two-stories',
    name: 'Two stories side by side',
    make: (t) => {
      const cw = (CW - 24) / 2
      return [
        ...article(t, { x: M, y: 96, w: cw, headline: 'First story', bodyH: 330 }),
        imageEl({ x: M, y: 500, w: cw, h: 260 }),
        caption(t, M, 766, cw),
        ...article(t, { x: M + cw + 24, y: 96, w: cw, headline: 'Second story', bodyH: 330 }),
        imageEl({ x: M + cw + 24, y: 500, w: cw, h: 260 }),
        caption(t, M + cw + 24, 766, cw),
        shapeEl({ x: M, y: 812, w: CW, h: 196, fill: t.soft, radius: 10 }),
        ...article(t, { x: M + 20, y: 828, w: CW - 40, headline: 'Quick notes', headSize: 22, headH: 34, body: SHORT, bodyH: 110, columns: 2 }),
      ]
    },
  },
  {
    id: 'photo-grid',
    name: 'Photo page',
    make: (t) => {
      const pw = (CW - 24) / 3
      const out = [textEl({ x: M, y: 90, w: CW, h: 56, text: 'Snapshots', fontFamily: t.head, fontSize: 40, color: t.accent, bold: true, align: 'left', role: 'headline' })]
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const x = M + c * (pw + 12)
          const y = 160 + r * 280
          out.push(imageEl({ x, y, w: pw, h: 236, radius: 3 }))
          out.push(caption(t, x, y + 240, pw))
        }
      }
      return out
    },
  },
  {
    id: 'letter',
    name: 'Letter page',
    make: (t) => [
      textEl({ x: M + 40, y: 110, w: CW - 80, h: 60, text: 'Dear friends and family,', fontFamily: 'Dancing Script', fontSize: 36, color: t.accent, align: 'left' }),
      textEl({ x: M + 40, y: 186, w: CW - 80, h: 680, text: STORY, fontFamily: t.body, fontSize: 15, color: t.ink, align: 'left', lineHeight: 1.75, role: 'article', articleId: uid('art'), notes: '' }),
      textEl({ x: M + 40, y: 890, w: CW - 80, h: 90, text: 'With love,\nThe Family', fontFamily: 'Dancing Script', fontSize: 32, color: t.accent, align: 'left' }),
    ],
  },
  { id: 'blank', name: 'Blank page', make: () => [] },
]

export function layoutPage(layoutId, theme = THEMES.classic, title = '') {
  const layout = PAGE_LAYOUTS.find((l) => l.id === layoutId) || PAGE_LAYOUTS[0]
  const page = newPage('Page')
  page.elements = [...(title && layoutId !== 'blank' ? runningHead(theme, title) : []), ...layout.make(theme)]
  return page
}

// ---------- whole newsletters ----------

function familyUpdate() {
  const t = THEMES.classic
  const title = 'The Family Gazette'
  const p = { ...newProject('letter', 'Family Update'), theme: 'classic' }
  const [p1] = p.pages
  p1.background = bg('#ffffff')
  const [leadHead, leadBody] = article(t, { x: M, y: 196, w: CW, headline: 'The big news this season', headH: 52, headSize: 36, bodyH: 350 })
  p1.elements = [
    ...masthead(t, title, `${SEASON} ${YEAR}  ·  News from our house`),
    leadHead,
    imageEl({ x: M, y: 258, w: 430, h: 320, radius: 2 }),
    caption(t, M, 584, 430),
    { ...leadBody, x: M + 450, y: 258, w: CW - 450 },
    rule(t, 628, M, CW, 2),
    ...article(t, { x: M, y: 644, w: CW, headline: 'What everyone has been up to', headSize: 26, headH: 40, bodyH: 160, columns: 2 }),
    shapeEl({ x: M, y: 868, w: CW, h: 140, fill: t.soft, radius: 10 }),
    stickerEl({ x: M + 18, y: 884, w: 34, h: 34, kind: 'house', color: t.accent }),
    textEl({ x: M + 62, y: 886, w: 400, h: 34, text: 'Around the house', fontFamily: t.head, fontSize: 22, color: t.accent, bold: true, align: 'left', role: 'headline' }),
    textEl({ x: M + 18, y: 928, w: CW - 36, h: 70, text: SHORT, fontFamily: t.body, fontSize: 13, color: t.ink, align: 'left', lineHeight: 1.55, columns: 2, role: 'article', articleId: uid('art'), notes: '' }),
  ]
  const p2 = layoutPage('two-stories', t, `${title}  ·  ${SEASON} ${YEAR}`)
  p.pages = [p1, p2]
  return renumberPages(p)
}

function holidayLetter() {
  const t = THEMES.holiday
  const p = { ...newProject('letter', 'Holiday Letter'), theme: 'holiday' }
  const [p1] = p.pages
  p1.background = bg(t.light)
  p1.elements = [
    stickerEl({ x: M + 6, y: M + 4, w: 54, h: 54, kind: 'holly', color: '#1f5c3a' }),
    stickerEl({ x: W - M - 60, y: M + 4, w: 54, h: 54, kind: 'holly', color: '#1f5c3a' }),
    textEl({ x: M + 60, y: M, w: CW - 120, h: 80, text: "Season's Greetings", fontFamily: 'Great Vibes', fontSize: 64, color: t.accent }),
    textEl({ x: M, y: 132, w: CW, h: 28, text: `from our family to yours  ·  ${YEAR}`, fontFamily: 'Cinzel', fontSize: 16, color: t.gold, bold: true }),
    imageEl({ x: (W - 250) / 2, y: 180, w: 250, h: 250, radius: 50, borderWidth: 6, borderColor: '#ffffff' }),
    textEl({ x: M + 30, y: 452, w: CW - 60, h: 50, text: 'Dear friends and family,', fontFamily: 'Dancing Script', fontSize: 32, color: t.accent, align: 'left' }),
    textEl({
      x: M + 30, y: 506, w: CW - 60, h: 380,
      text: "What a year it has been! Use this space to catch everyone up on the highlights: trips, new jobs, school news, new pets, and the funny moments you'll remember.\n\nDouble-click this text to write your own letter. It's laid out in two columns so it's easy to read.",
      fontFamily: t.body, fontSize: 14, color: t.ink, align: 'left', lineHeight: 1.7, columns: 2, role: 'article', articleId: uid('art'), notes: '',
    }),
    textEl({ x: M + 30, y: 900, w: CW - 60, h: 90, text: 'Wishing you joy and peace in the new year.\nWith love, The Family', fontFamily: 'Dancing Script', fontSize: 28, color: t.accent }),
  ]
  return p
}

function photoSpread() {
  const t = THEMES.bright
  const p = { ...newProject('letter', 'Our Year in Pictures'), theme: 'bright' }
  const [p1] = p.pages
  const pw = (CW - 24) / 3
  p1.background = bg('#ffffff')
  p1.elements = [
    textEl({ x: M, y: M, w: CW, h: 64, text: `OUR ${YEAR} IN PICTURES`, fontFamily: 'Oswald', fontSize: 48, color: t.accent, bold: true, align: 'left', role: 'masthead' }),
    textEl({ x: M, y: M + 66, w: CW, h: 26, text: 'A few favorite moments from the year', fontFamily: 'Lato', fontSize: 16, color: '#6b6258', align: 'left' }),
    rule(t, M + 100, M, 120, 5),
    imageEl({ x: M, y: 168, w: CW, h: 380, radius: 2 }),
    caption(t, M, 552, CW),
    ...[0, 1, 2].flatMap((i) => [imageEl({ x: M + i * (pw + 12), y: 590, w: pw, h: 200, radius: 2 }), caption(t, M + i * (pw + 12), 794, pw)]),
    shapeEl({ x: M, y: 838, w: CW, h: 170, fill: t.soft, radius: 10 }),
    ...article(t, { x: M + 20, y: 852, w: CW - 40, headline: 'The story behind the pictures', headSize: 22, headH: 34, body: SHORT, bodyH: 100, columns: 2 }),
  ]
  return p
}

function blankNewsletter() {
  return { ...newProject('letter', 'My Newsletter'), theme: 'classic' }
}

export const NEWSLETTER_TEMPLATES = [
  { id: 'nl-family-update', name: 'Family Update', note: '2 pages', make: familyUpdate },
  { id: 'nl-holiday-letter', name: 'Holiday Letter', note: '1 page', make: holidayLetter },
  { id: 'nl-photo-spread', name: 'Year in Pictures', note: '1 page', make: photoSpread },
  { id: 'nl-blank', name: 'Blank newsletter', note: '1 page', make: blankNewsletter },
]
