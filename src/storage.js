// Saving, opening and photo import. Uses the desktop bridge (window.hobo)
// when running in Electron, and plain browser downloads otherwise.
import { validateProject } from './model.js'

const desktop = () => (typeof window !== 'undefined' && window.hobo?.isDesktop ? window.hobo : null)

const slug = (s) => (s || 'my-card').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-card'

export async function saveProject(project, filePath) {
  const json = JSON.stringify(project)
  const d = desktop()
  if (d) return d.saveProject({ json, filePath, suggestedName: `${slug(project.title)}.hobo` })
  const blob = new Blob([json], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `${slug(project.title)}.hobo`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  return null
}

export async function openProject() {
  const d = desktop()
  if (d) {
    const res = await d.openProject()
    if (!res) return null
    return { project: validateProject(JSON.parse(res.json)), filePath: res.filePath }
  }
  const file = await pickFile('.hobo,application/json')
  if (!file) return null
  return { project: validateProject(JSON.parse(await file.text())), filePath: null }
}

function pickFile(accept, multiple = false) {
  return new Promise((resolve) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = accept
    input.multiple = multiple
    input.onchange = () => resolve(multiple ? [...input.files] : input.files[0] || null)
    input.click()
  })
}

export const pickImages = () => pickFile('image/*', true)

// Shrinks big phone photos so projects stay a manageable size,
// while keeping enough detail to print sharply (about 300 dpi at 8 in).
export function imageFileToDataUrl(file, maxSide = 2400) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(reader.error)
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('That file is not an image HoboPress can read.'))
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height))
        if (scale === 1 && file.size < 1.5e6) {
          resolve({ src: reader.result, w: img.width, h: img.height })
          return
        }
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * scale)
        c.height = Math.round(img.height * scale)
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        const isPng = file.type === 'image/png'
        resolve({ src: c.toDataURL(isPng ? 'image/png' : 'image/jpeg', 0.9), w: c.width, h: c.height })
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export async function savePdf(title) {
  const d = desktop()
  if (!d) {
    window.print() // browsers offer "Save as PDF" in the print dialog
    return null
  }
  return d.savePdf({ suggestedName: `${slug(title)}.pdf` })
}

export async function printPaper() {
  const d = desktop()
  if (!d) {
    window.print()
    return
  }
  return d.printPaper()
}

const AUTOSAVE_KEY = 'hobopress:autosave'
export function autosave(project) {
  try {
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ at: Date.now(), project }))
  } catch {
    // Storage full (lots of photos). Autosave is a convenience, so skip quietly.
  }
}
export function loadAutosave() {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY)
    if (!raw) return null
    const { at, project } = JSON.parse(raw)
    return { at, project: validateProject(project) }
  } catch {
    return null
  }
}
export const clearAutosave = () => localStorage.removeItem(AUTOSAVE_KEY)

/**
 * Writes an export bundle into a folder the user picks, and puts the PDF in
 * beside it. Desktop only: a browser tab cannot write a folder, and zipping
 * one would mean pulling in a zip library for a button most people will
 * press from the app.
 */
export async function exportWeb(bundle) {
  const d = desktop()
  if (!d) throw new Error('Exporting a folder needs the desktop app, not the browser version.')
  return d.exportWeb({ folder: bundle.folder, files: bundle.files })
}
