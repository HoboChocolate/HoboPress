const test = require('node:test')
const assert = require('node:assert/strict')

const auto = import('../src/autosave.js')
const pic = (c) => `data:image/jpeg;base64,${c.repeat(20_000)}`

const project = () => ({
  app: 'HoboPress',
  title: 'data: a title',
  pages: [
    { elements: [{ src: pic('a') }, { src: pic('b'), stereo: { left: pic('b'), depthLeft: pic('c'), view: { depth: 3 } } }] },
    { elements: [{ src: pic('a') }, { src: null }, { text: 'Hi', runs: undefined }] },
  ],
})

test('stores each photo once, 3D ones too, and puts everything back', async () => {
  const { takePhotosOut, putPhotosBack, photoIdsIn } = await auto
  const before = project()
  const { pages, photos } = takePhotosOut(before)
  assert.equal(photos.size, 3)
  assert.ok(JSON.stringify(pages).length < 1000)
  assert.deepEqual(photoIdsIn(pages).sort(), [...photos.values()].sort())
  assert.deepEqual(putPhotosBack(pages, new Map([...photos].map(([p, id]) => [id, p]))), before)
  assert.deepEqual(before, project()) // the open project is not touched
})

test('a photo keeps its id, so it is not written again', async () => {
  const { takePhotosOut } = await auto
  const first = takePhotosOut(project())
  assert.deepEqual(takePhotosOut(project(), first.photos), first)
})

test('says so when a photo is missing, instead of opening with a hole', async () => {
  const { takePhotosOut, putPhotosBack } = await auto
  assert.throws(() => putPhotosBack(takePhotosOut(project()).pages, new Map()), /missing/)
})
