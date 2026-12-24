// Autosave: keeps the latest work on this computer, so a crash or a closed
// window loses little. It lives in the browser's database (IndexedDB), which has
// room for hundreds of megabytes. Works the same on the desktop and on a website.
//
// Photos are by far the biggest part of a project and rarely change, so each one
// is stored once, apart from the pages. Moving a word then saves only the pages.
import { uid, validateProject } from './model.js'

const OLD_KEY = 'hobopress:autosave' // localStorage, used before; only about 5 MB fits
const BIG = 10_000

// Copies `value`, handing every embedded picture to `fn` to be swapped.
const mapValues = (value, fn) => {
  const swapped = fn(value)
  if (swapped !== value) return swapped
  if (Array.isArray(value)) return value.map((v) => mapValues(v, fn))
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, mapValues(v, fn)]))
  return value
}

// Takes the pictures out. `known` is a Map of picture -> id from last time, so
// a picture keeps its id. Returns the pages and a Map of the pictures they use.
export function takePhotosOut(project, known = new Map()) {
  const photos = new Map()
  const pages = mapValues(project, (v) => {
    if (typeof v !== 'string' || v.length < BIG || !v.startsWith('data:')) return v
    if (!photos.has(v)) photos.set(v, known.get(v) || uid('photo'))
    return { $photo: photos.get(v) }
  })
  return { pages, photos }
}

export const photoIdsIn = (pages) => {
  const ids = new Set()
  mapValues(pages, (v) => {
    if (v?.$photo) ids.add(v.$photo)
    return v
  })
  return [...ids]
}

// Puts them back. `byId` is a Map of id -> picture.
export const putPhotosBack = (pages, byId) =>
  mapValues(pages, (v) => {
    if (!v?.$photo) return v
    if (!byId.has(v.$photo)) throw new Error('A photo is missing from the autosaved work.')
    return byId.get(v.$photo)
  })

// ---------- the database ----------
const wait = (req) =>
  new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })

let opening
function openDb() {
  opening ??= new Promise((resolve, reject) => {
    const req = indexedDB.open('hobopress', 1)
    req.onupgradeneeded = () => {
      req.result.createObjectStore('work') // 'latest' -> { at, title, pages }
      req.result.createObjectStore('photos') // id -> picture
    }
    req.onsuccess = () => {
      req.result.onclose = () => (opening = null)
      resolve(req.result)
    }
    req.onerror = () => reject(req.error)
  }).catch((err) => {
    opening = null // so the next autosave tries again
    throw err
  })
  return opening
}

let known = new Map()

// Rejects if the work could not be stored. The previous autosave is then
// still whole, because everything is written in one go or not at all.
export async function autosave(project) {
  const { pages, photos } = takePhotosOut(project, known)
  known = photos
  const at = Date.now()
  const db = await openDb()
  const tx = db.transaction(['work', 'photos'], 'readwrite', { durability: 'strict' })
  const done = new Promise((resolve, reject) => {
    tx.oncomplete = resolve
    tx.onabort = () => reject(tx.error || new Error('Autosave was stopped.'))
  })
  const store = tx.objectStore('photos')
  store.getAllKeys().onsuccess = (e) => {
    try {
      const stored = new Set(e.target.result)
      const used = new Set(photos.values())
      for (const [photo, id] of photos) if (!stored.has(id)) store.put(photo, id)
      for (const id of stored) if (!used.has(id)) store.delete(id)
      tx.objectStore('work').put({ at, title: project.title, pages }, 'latest')
    } catch (err) {
      tx.abort()
      throw err
    }
  }
  await done
  localStorage.removeItem(OLD_KEY)
}

function oldAutosave() {
  try {
    const { at, project } = JSON.parse(localStorage.getItem(OLD_KEY))
    return { at, project: validateProject(project) }
  } catch {
    return null
  }
}

// What the home screen shows: { at, title }, or null if there is nothing.
export async function autosaveInfo() {
  try {
    const db = await openDb()
    const work = await wait(db.transaction('work').objectStore('work').get('latest'))
    if (work) return { at: work.at, title: work.title }
  } catch {
    // Fall through to work saved by an older version.
  }
  const old = oldAutosave()
  return old && { at: old.at, title: old.project.title }
}

export async function loadAutosave() {
  const db = await openDb()
  const tx = db.transaction(['work', 'photos'])
  const work = await wait(tx.objectStore('work').get('latest'))
  if (!work) return oldAutosave()?.project || null
  const ids = photoIdsIn(work.pages)
  const photos = await Promise.all(ids.map((id) => wait(tx.objectStore('photos').get(id))))
  const byId = new Map(ids.map((id, i) => [id, photos[i]]).filter(([, photo]) => photo))
  const project = validateProject(putPhotosBack(work.pages, byId))
  known = new Map([...byId].map(([id, photo]) => [photo, id]))
  return project
}
