const test = require('node:test')
const assert = require('node:assert')
const path = require('path')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')

let server
let stickers
test.before(async () => {
  const { createServer } = await import('vite')
  server = await createServer({ root: path.join(__dirname, '..'), server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' })
  stickers = await server.ssrLoadModule('/src/stickers.jsx')
})
test.after(() => server.close())

const kindsFor = (q, group) => stickers.findStickers(q, group).flatMap((g) => g.stickers.map(([kind]) => kind))

test('every sticker draws, takes a color, and is safe to repeat on a page', () => {
  const { STICKERS, STICKER_GROUPS, StickerSvg } = stickers
  // Two groups using the same name would silently hide one sticker.
  assert.equal(STICKER_GROUPS.reduce((n, g) => n + Object.keys(g.stickers).length, 0), Object.keys(STICKERS).length)
  for (const [kind, s] of Object.entries(STICKERS)) {
    assert.ok(s.label, kind)
    assert.match(s.color, /^#[0-9a-f]{6}$/, kind)
    const svg = renderToStaticMarkup(createElement(StickerSvg, { kind, color: '#123456' }))
    assert.ok(svg.includes('#123456'), `${kind} ignores its color`)
    assert.doesNotMatch(svg, /NaN|undefined|\sid=|<text|<image|url\(/, kind)
  }
})

test('stickers already used in saved projects are still there', () => {
  for (const kind of ['snowflake', 'star', 'sparkle', 'tree', 'ornament', 'gift', 'candycane', 'holly', 'bell', 'heart', 'snowman', 'wreath', 'sun', 'flower', 'house', 'paw']) {
    assert.ok(stickers.STICKERS[kind], kind)
  }
})

test('searching for stickers', () => {
  assert.ok(kindsFor('turd').includes('turd'))
  assert.ok(kindsFor('CATS').includes('cat'))
  assert.deepEqual(kindsFor('pinata'), ['pinata'])
  assert.ok(!kindsFor('art').includes('heart'))
  assert.ok(kindsFor('mothers day').includes('bouquet'))
  assert.ok(!kindsFor('eid').includes('kinara'))
  assert.deepEqual(kindsFor('zzzzqq'), [])
  assert.ok(kindsFor('', 'Halloween').every((k) => stickers.STICKER_GROUPS.find((g) => g.label === 'Halloween').stickers[k]))
  assert.equal(kindsFor('').length, Object.keys(stickers.STICKERS).length)
})
