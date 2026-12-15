// Starter holiday card templates. Photos start empty: drop your own in.
import { newProject, textEl, imageEl, stickerEl, shapeEl, cloneWithNewIds } from './model.js'
import { NEWSLETTER_TEMPLATES } from './newsletterTemplates.js'

const YEAR = new Date().getFullYear()
const CREAM = '#fff8ef'
const RED = '#b3261e'
const GREEN = '#1f5c3a'
const GOLD = '#f2c14e'
const NAVY = '#1d2b4f'

const bg = (color, pattern = 'none', patternColor = '#ffffff') => ({ color, pattern, patternColor })

function merryBright() {
  const p = newProject('flat5x7', 'Merry & Bright')
  const [front, back] = p.pages
  front.background = bg(RED, 'dots', '#c8463e')
  front.elements = [
    imageEl({ x: 24, y: 24, w: 432, h: 468, borderWidth: 6, borderColor: CREAM }),
    textEl({ x: 20, y: 500, w: 440, h: 96, text: 'Merry & Bright', fontFamily: 'Great Vibes', fontSize: 66, color: CREAM, shadow: true }),
    textEl({ x: 40, y: 600, w: 400, h: 36, text: `Love, The Family · ${YEAR}`, fontFamily: 'Lato', fontSize: 18, color: CREAM }),
    stickerEl({ x: 54, y: 528, w: 30, h: 30, kind: 'sparkle', color: GOLD }),
    stickerEl({ x: 398, y: 520, w: 24, h: 24, kind: 'sparkle', color: GOLD }),
  ]
  back.background = bg(CREAM)
  back.elements = [
    stickerEl({ x: 205, y: 140, w: 70, h: 70, kind: 'holly', color: GREEN }),
    textEl({ x: 50, y: 240, w: 380, h: 170, text: 'Wishing you a season full of warmth, laughter, and time together with the people you love.', fontFamily: 'Playfair Display', fontSize: 22, color: '#333333', lineHeight: 1.45 }),
    textEl({ x: 90, y: 620, w: 300, h: 24, text: 'Made with HoboPress', fontFamily: 'Lato', fontSize: 11, color: '#9a8f80' }),
  ]
  return p
}

function seasonsGreetings() {
  const p = newProject('flat7x5', "Season's Greetings")
  const [front, back] = p.pages
  front.background = bg(GREEN, 'snow', '#ffffff')
  front.elements = [
    imageEl({ x: 24, y: 24, w: 250, h: 432, borderWidth: 4, borderColor: CREAM }),
    imageEl({ x: 286, y: 24, w: 150, h: 210, borderWidth: 4, borderColor: CREAM }),
    imageEl({ x: 286, y: 246, w: 150, h: 210, borderWidth: 4, borderColor: CREAM }),
    stickerEl({ x: 527, y: 60, w: 44, h: 44, kind: 'star', color: GOLD }),
    textEl({ x: 448, y: 120, w: 204, h: 100, text: "Season's\nGreetings", fontFamily: 'Cinzel', fontSize: 32, color: CREAM, bold: true }),
    textEl({ x: 448, y: 236, w: 204, h: 80, text: 'from our home\nto yours', fontFamily: 'Dancing Script', fontSize: 26, color: GOLD }),
    textEl({ x: 448, y: 370, w: 204, h: 50, text: `The Family\n${YEAR}`, fontFamily: 'Lato', fontSize: 16, color: CREAM }),
  ]
  back.background = bg(CREAM)
  back.elements = [
    textEl({ x: 96, y: 150, w: 480, h: 140, text: 'May your holidays sparkle with joy and your new year be full of good things.', fontFamily: 'Playfair Display', fontSize: 24, color: '#333333', lineHeight: 1.45 }),
    stickerEl({ x: 314, y: 320, w: 44, h: 44, kind: 'tree', color: GREEN }),
    textEl({ x: 186, y: 440, w: 300, h: 24, text: 'Made with HoboPress', fontFamily: 'Lato', fontSize: 11, color: '#9a8f80' }),
  ]
  return p
}

function letItSnow() {
  const p = newProject('flat5x7', 'Let It Snow')
  const [front, back] = p.pages
  front.background = bg(NAVY, 'snow', '#ffffff')
  const flakes = [
    [30, 40, 40], [400, 30, 50], [60, 470, 34], [395, 450, 44], [210, 590, 28], [20, 600, 30], [420, 610, 36],
  ]
  front.elements = [
    textEl({ x: 20, y: 40, w: 440, h: 96, text: 'Let It Snow', fontFamily: 'Mountains of Christmas', fontSize: 64, color: '#ffffff', bold: true, shadow: true }),
    imageEl({ x: 90, y: 160, w: 300, h: 300, radius: 50, borderWidth: 8, borderColor: '#ffffff' }),
    textEl({ x: 40, y: 500, w: 400, h: 70, text: 'Happy Holidays\nfrom The Family', fontFamily: 'Lato', fontSize: 20, color: '#e8eef8', lineHeight: 1.4 }),
    ...flakes.map(([x, y, s]) => stickerEl({ x, y, w: s, h: s, kind: 'snowflake', color: '#ffffff', opacity: 0.85 })),
  ]
  back.background = bg(NAVY)
  back.elements = [
    stickerEl({ x: 200, y: 150, w: 80, h: 80, kind: 'snowman', color: '#ffffff' }),
    textEl({ x: 50, y: 260, w: 380, h: 150, text: 'Wishing you cozy nights, warm cocoa, and a happy new year.', fontFamily: 'Playfair Display', fontSize: 22, color: '#ffffff', lineHeight: 1.45 }),
    textEl({ x: 90, y: 620, w: 300, h: 24, text: 'Made with HoboPress', fontFamily: 'Lato', fontSize: 11, color: '#8fa0c0' }),
  ]
  return p
}

function happyHolidaysFolded() {
  const p = newProject('folded', 'Happy Holidays (folded)')
  const [front, inL, inR, back] = p.pages
  front.background = bg(CREAM)
  front.elements = [
    imageEl({ x: 32, y: 32, w: 464, h: 560 }),
    textEl({ x: 24, y: 606, w: 480, h: 100, text: 'Happy Holidays', fontFamily: 'Great Vibes', fontSize: 72, color: RED }),
    stickerEl({ x: 229, y: 716, w: 70, h: 70, kind: 'holly', color: GREEN }),
  ]
  inL.background = bg(CREAM, 'stripes', '#f3e6d2')
  inL.elements = [
    imageEl({ x: 64, y: 140, w: 400, h: 300, borderWidth: 10, borderColor: '#ffffff', rotation: -3 }),
    textEl({ x: 64, y: 476, w: 400, h: 90, text: 'A favorite moment from our year', fontFamily: 'Dancing Script', fontSize: 26, color: '#5a4a3a' }),
  ]
  inR.background = bg(CREAM)
  inR.elements = [
    textEl({ x: 56, y: 100, w: 416, h: 50, text: 'Dear friends and family,', fontFamily: 'Dancing Script', fontSize: 32, color: RED, align: 'left' }),
    textEl({ x: 56, y: 170, w: 416, h: 420, text: 'Write your holiday letter here. Share a few highlights from the year, a funny story, or simply wish everyone well for the season ahead.', fontFamily: 'Playfair Display', fontSize: 20, color: '#333333', align: 'left', lineHeight: 1.6 }),
    textEl({ x: 56, y: 640, w: 416, h: 90, text: 'With love,\nThe Family', fontFamily: 'Dancing Script', fontSize: 30, color: GREEN, align: 'left' }),
  ]
  back.background = bg(CREAM)
  back.elements = [
    stickerEl({ x: 244, y: 640, w: 40, h: 40, kind: 'star', color: GOLD }),
    textEl({ x: 114, y: 700, w: 300, h: 24, text: 'Made with HoboPress', fontFamily: 'Lato', fontSize: 11, color: '#9a8f80' }),
  ]
  return p
}

function warmWishesFolded() {
  const p = newProject('folded', 'Warm Wishes (folded)')
  const [front, inL, inR, back] = p.pages
  front.background = bg(GREEN, 'snow', '#ffffff')
  front.elements = [
    stickerEl({ x: 84, y: 120, w: 360, h: 360, kind: 'wreath', color: '#2e7d4f' }),
    imageEl({ x: 169, y: 205, w: 190, h: 190, radius: 50, borderWidth: 6, borderColor: CREAM }),
    textEl({ x: 24, y: 520, w: 480, h: 70, text: 'Warm Wishes', fontFamily: 'Cinzel', fontSize: 50, color: CREAM, bold: true }),
    textEl({ x: 64, y: 600, w: 400, h: 40, text: `Merry Christmas ${YEAR}`, fontFamily: 'Lato', fontSize: 20, color: GOLD }),
  ]
  inL.background = bg(CREAM)
  inL.elements = [
    stickerEl({ x: 20, y: 20, w: 90, h: 90, kind: 'holly', color: GREEN, rotation: -20 }),
    stickerEl({ x: 418, y: 706, w: 90, h: 90, kind: 'holly', color: GREEN, rotation: 160 }),
    imageEl({ x: 74, y: 170, w: 380, h: 280 }),
    imageEl({ x: 74, y: 466, w: 182, h: 182 }),
    imageEl({ x: 272, y: 466, w: 182, h: 182 }),
  ]
  inR.background = bg(CREAM)
  inR.elements = [
    textEl({ x: 48, y: 230, w: 432, h: 240, text: 'May the warmth of the season fill your home with joy, and may the new year bring you health and happiness.', fontFamily: 'Playfair Display', fontSize: 24, color: '#333333', lineHeight: 1.55, italic: true }),
    textEl({ x: 48, y: 520, w: 432, h: 90, text: 'With love,\nThe Family', fontFamily: 'Dancing Script', fontSize: 32, color: RED }),
  ]
  back.background = bg(GREEN)
  back.elements = [
    shapeEl({ x: 0, y: 760, w: 528, h: 56, fill: '#174a2e' }),
    textEl({ x: 114, y: 776, w: 300, h: 24, text: 'Made with HoboPress', fontFamily: 'Lato', fontSize: 11, color: '#cfe3d6' }),
  ]
  return p
}

function blank(format, title) {
  return () => newProject(format, title)
}

export const TEMPLATES = [
  { id: 'merry-bright', name: 'Merry & Bright', make: merryBright },
  { id: 'let-it-snow', name: 'Let It Snow', make: letItSnow },
  { id: 'seasons-greetings', name: "Season's Greetings", make: seasonsGreetings },
  { id: 'happy-holidays-folded', name: 'Happy Holidays (folded)', make: happyHolidaysFolded },
  { id: 'warm-wishes-folded', name: 'Warm Wishes (folded)', make: warmWishesFolded },
  { id: 'blank-5x7', name: 'Blank 5 x 7 portrait', make: blank('flat5x7', 'My Holiday Card') },
  { id: 'blank-7x5', name: 'Blank 7 x 5 landscape', make: blank('flat7x5', 'My Holiday Card') },
  { id: 'blank-folded', name: 'Blank folded card', make: blank('folded', 'My Holiday Card') },
]

export { NEWSLETTER_TEMPLATES }

export function fromTemplate(id) {
  const t = [...TEMPLATES, ...NEWSLETTER_TEMPLATES].find((x) => x.id === id)
  return cloneWithNewIds(t.make())
}
