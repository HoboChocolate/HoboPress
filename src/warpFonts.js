// The font files, opened up so their letters can be bent (see warp.js).
// Loaded in the background, because most pages never need it.
import { parse } from 'opentype.js'

const FILES = import.meta.glob(
  [
    '../node_modules/@fontsource/{mountains-of-christmas,dancing-script,cinzel,oswald}/files/*-{latin,latin-ext}-{400,700}-normal.woff',
    '../node_modules/@fontsource/great-vibes/files/*-{latin,latin-ext}-400-normal.woff',
    '../node_modules/@fontsource/{lato,merriweather}/files/*-{latin,latin-ext}-{400-normal,700-normal,400-italic}.woff',
    '../node_modules/@fontsource/playfair-display/files/*-{latin,latin-ext}-{400,700}-{normal,italic}.woff',
  ],
  { eager: true, query: '?inline', import: 'default' },
)

const slugOf = (family) => family.toLowerCase().replaceAll(' ', '-')
const byName = Object.fromEntries(Object.entries(FILES).map(([path, src]) => [path.split('/').pop().replace('.woff', ''), src]))
const opened = new Map()

function open(name) {
  if (!byName[name]) return null
  if (!opened.has(name)) opened.set(name, parse(Uint8Array.from(atob(byName[name].split(',')[1]), (c) => c.charCodeAt(0)).buffer))
  return opened.get(name)
}

/** Font files for a style. Says so when slant or weight has to be imitated. */
export function fontsFor({ fontFamily, bold, italic }) {
  const slug = slugOf(fontFamily)
  const tries = [[bold ? 700 : 400, italic], [bold ? 700 : 400, false], [400, italic], [400, false]]
  for (const [weight, slanted] of tries) {
    const end = `${weight}-${slanted ? 'italic' : 'normal'}`
    const fonts = [open(`${slug}-latin-${end}`), open(`${slug}-latin-ext-${end}`)].filter(Boolean)
    if (fonts.length) return { fonts, slant: !!italic && !slanted, thicken: !!bold && weight === 400 }
  }
  return fontsFor({ fontFamily: 'Lato', bold, italic })
}
