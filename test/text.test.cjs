const test = require('node:test')
const assert = require('node:assert')
const fs = require('fs')
const path = require('path')
const { parse } = require('opentype.js')

const rich = import('../src/richText.js')
const warp = import('../src/warp.js')
const colors = import('../src/colors.js')

const el = { type: 'text', text: 'Happy big Christmas', fontFamily: 'Lato', fontSize: 20, color: '#111111', align: 'center', lineHeight: 1.2 }

test('changes a few words and leaves the rest alone', async () => {
  const { fullRuns, styleRange, packRuns, hasRuns } = await rich
  const out = { ...el, ...packRuns(styleRange(fullRuns(el), 6, 9, { fontSize: 50, color: '#ff0000' }), el) }
  assert.equal(out.text, el.text)
  assert.ok(hasRuns(out))
  assert.deepEqual(out.runs, [{ text: 'Happy ' }, { text: 'big', scale: 2.5, color: '#ff0000' }, { text: ' Christmas' }])
  assert.equal(fullRuns(out)[1].fontSize, 50)
})

test('changing every word is the same as changing the box', async () => {
  const { fullRuns, styleRange, packRuns } = await rich
  const out = packRuns(styleRange(fullRuns(el), 0, el.text.length, { bold: true, fontSize: 30 }), el)
  assert.equal(out.runs, undefined)
  assert.equal(out.bold, true)
  assert.equal(out.fontSize, 30)
})

test('making the whole box bigger keeps big words bigger, and a new color covers all', async () => {
  const { fullRuns, styleAll } = await rich
  const mixed = { ...el, runs: [{ text: 'Happy ' }, { text: 'big', scale: 2, color: '#ff0000' }, { text: ' Christmas' }] }
  assert.deepEqual(fullRuns({ ...mixed, ...styleAll(mixed, { fontSize: 40 }) }).map((r) => r.fontSize), [40, 80, 40])
  assert.ok(fullRuns({ ...mixed, ...styleAll(mixed, { color: '#00ff00' }) }).every((r) => r.color === '#00ff00'))
})

test('typing, deleting and stale pieces', async () => {
  const { fullRuns, replaceRange, textOf, textDiff, hasRuns } = await rich
  const runs = fullRuns(el)
  assert.equal(textOf(replaceRange(runs, 6, 10, [])), 'Happy Christmas')
  assert.deepEqual(textDiff('cafe now', 'café now'), { from: 3, to: 4, insert: 'é' })
  assert.equal(hasRuns({ ...el, text: 'New words', runs: [{ text: 'Old' }] }), false)
})

test('every shape and ribbon makes a drawing with real numbers', async () => {
  const { WARPS, RIBBONS, bendText } = await warp
  const buf = fs.readFileSync(path.join(__dirname, '../node_modules/@fontsource/lato/files/lato-latin-400-normal.woff'))
  const font = parse(new Uint8Array(buf).buffer)
  const fontsFor = () => ({ fonts: [font], slant: false, thicken: false })
  for (const kind of Object.keys(WARPS)) {
    for (const bend of [-100, 0, 100]) {
      for (const ribbon of Object.keys(RIBBONS)) {
        const { layers, box } = bendText({ ...el, warp: { kind, bend, ribbon, ribbonColor: '#b3261e' } }, fontsFor)
        assert.ok(layers.length && box.w > 1 && box.h > 1, `${kind} ${bend} ${ribbon}`)
        assert.ok(!layers.some((l) => /NaN|Infinity/.test(l.d + l.fill)), `${kind} ${bend} ${ribbon}`)
      }
    }
  }
  assert.deepEqual(bendText({ ...el, text: 'Hi 🎄', warp: { kind: 'arc', bend: 40 } }, fontsFor).missing, ['🎄'])
  assert.ok(bendText({ ...el, text: '', warp: { kind: 'arc', bend: 40 } }, fontsFor).box.w > 0)
})

test('color codes survive the picker', async () => {
  const { PALETTE, hexToHsv, hsvToHex, readHex } = await colors
  for (const c of PALETTE.flatMap(([, list]) => list)) assert.equal(hsvToHex(hexToHsv(c)), c)
  assert.equal(readHex('ABC'), '#aabbcc')
  assert.equal(readHex('red'), null)
})
