// HoboPress desktop shell. The app itself is a normal web app (src/),
// so it can later be published on a website unchanged.
const { app, BrowserWindow, ipcMain, dialog, Menu, shell, clipboard } = require('electron')
const path = require('path')
const fs = require('fs/promises')
const pub = require('./publish.cjs')
const stereo = require('./stereo.cjs')
const family = require('./family.cjs')

const isDev = !app.isPackaged && process.env.HOBOPRESS_DEV === '1'
let win

function createWindow() {
  win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 680,
    title: 'HoboPress',
    backgroundColor: '#f4efe6',
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })
  Menu.setApplicationMenu(null)
  // The page says "there is unsaved work" when the window is closed. Electron
  // shows nothing by itself and just stays open, so ask here.
  win.webContents.on('will-prevent-unload', (e) => {
    const pick = dialog.showMessageBoxSync(win, {
      type: 'question',
      title: 'HoboPress',
      message: 'Save your work before closing?',
      detail: "If you don't save, your latest changes may be lost.",
      buttons: ['Save', "Don't save", 'Keep working'],
      defaultId: 0,
      cancelId: 2,
      noLink: true,
    })
    if (pick === 0) win.webContents.send('app:save-then-close')
    else if (pick === 1) e.preventDefault() // lets the window close
  })
  if (isDev) {
    win.loadURL('http://localhost:5173')
  } else {
    win.loadFile(path.join(__dirname, '..', 'dist', 'index.html'))
  }
}

const FILTERS = [{ name: 'HoboPress project', extensions: ['hobo'] }]

ipcMain.handle('project:save', async (_e, { json, suggestedName, filePath }) => {
  let target = filePath
  if (!target) {
    const res = await dialog.showSaveDialog(win, {
      title: 'Save project',
      defaultPath: suggestedName || 'my-card.hobo',
      filters: FILTERS,
    })
    if (res.canceled || !res.filePath) return null
    target = res.filePath.endsWith('.hobo') ? res.filePath : res.filePath + '.hobo'
  }
  await fs.writeFile(target, json, 'utf8')
  return target
})

ipcMain.handle('project:open', async () => {
  const res = await dialog.showOpenDialog(win, {
    title: 'Open project',
    filters: FILTERS,
    properties: ['openFile'],
  })
  if (res.canceled || !res.filePaths[0]) return null
  const json = await fs.readFile(res.filePaths[0], 'utf8')
  return { json, filePath: res.filePaths[0] }
})

ipcMain.handle('print:pdf', async (_e, { suggestedName }) => {
  const res = await dialog.showSaveDialog(win, {
    title: 'Save as PDF',
    defaultPath: suggestedName || 'my-card.pdf',
    filters: [{ name: 'PDF', extensions: ['pdf'] }],
  })
  if (res.canceled || !res.filePath) return null
  // Page size comes from the @page CSS rule set by the print view.
  const data = await win.webContents.printToPDF({
    printBackground: true,
    preferCSSPageSize: true,
    margins: { marginType: 'none' },
  })
  await fs.writeFile(res.filePath, data)
  return res.filePath
})

ipcMain.handle('print:paper', async () => {
  return new Promise((resolve) => {
    win.webContents.print({ printBackground: true, margins: { marginType: 'none' } }, (ok, reason) =>
      resolve({ ok, reason }),
    )
  })
})

// The page finished saving after "Save" was picked while closing.
ipcMain.handle('app:close-now', () => win.destroy())

// ---------- publish to the family site ----------
const settingsFile = () => path.join(app.getPath('userData'), 'settings.json')
const readSettings = async () => {
  try {
    return JSON.parse(await fs.readFile(settingsFile(), 'utf8'))
  } catch {
    return {}
  }
}
const stagingRoot = () => path.join(app.getPath('userData'), 'publish-preview')

async function findSite() {
  const home = app.getPath('home')
  const tries = [(await readSettings()).siteDir, path.join(home, 'Projects/apps/hobochocolate_com'), path.join(home, 'hobochocolate_com')]
  for (const dir of tries.filter(Boolean)) if (!(await pub.siteProblem(dir))) return dir
  return null
}

// Errors come back as { error } so the page shows our wording, not Electron's.
const handle = (name, fn) =>
  ipcMain.handle(name, async (_e, args) => {
    try {
      return await fn(args || {})
    } catch (err) {
      return { error: err.message, saved: !!err.saved }
    }
  })

handle('publish:status', async () => {
  const site = await findSite()
  return { site, checks: site ? await pub.privacyCheck(site) : [] }
})

handle('publish:choose-site', async () => {
  const res = await dialog.showOpenDialog(win, { title: 'Choose your website folder', properties: ['openDirectory'] })
  if (res.canceled || !res.filePaths[0]) return null
  const problem = await pub.siteProblem(res.filePaths[0])
  if (problem) throw new Error(problem)
  await fs.writeFile(settingsFile(), JSON.stringify({ ...(await readSettings()), siteDir: res.filePaths[0] }, null, 2))
  return { site: res.filePaths[0] }
})

let previewWin
// Builds the web page (and PDF) on this computer only, and shows it.
handle('publish:preview', async ({ html, images, withPdf, date, title, folder }) => {
  const name = folder || pub.folderFor(date, title)
  if (!pub.FOLDER_OK.test(name)) throw new Error('Please pick a date for this issue.')
  const site = await findSite()
  if (!folder && site && (await pub.issueExists(site, name))) throw new Error('There is already an issue with that date and title. Change one of them, so the old issue is not replaced.')
  const pdf = withPdf ? await win.webContents.printToPDF({ printBackground: true, preferCSSPageSize: true, margins: { marginType: 'none' } }) : null
  await fs.rm(stagingRoot(), { recursive: true, force: true })
  const dir = path.join(stagingRoot(), name)
  const bytes = await pub.writeIssue(dir, { html, images, pdf })
  if (previewWin && !previewWin.isDestroyed()) previewWin.destroy()
  previewWin = new BrowserWindow({ parent: win, width: 960, height: 860, title: 'Preview (not online yet)', webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false } })
  previewWin.on('page-title-updated', (e) => e.preventDefault())
  previewWin.loadFile(path.join(dir, 'newsletter.html'))
  return { folder: name, bytes }
})

handle('publish:go', async ({ folder, date, title, body }) => {
  if (!pub.FOLDER_OK.test(folder)) throw new Error('Preview the newsletter first.')
  const res = await pub.publishIssue({ site: await findSite(), staged: path.join(stagingRoot(), folder), folder, date, title, body })
  if (previewWin && !previewWin.isDestroyed()) previewWin.destroy()
  return res
})

handle('publish:open-site', () => shell.openExternal(`${pub.SITE_URL}/family/news`))

// ---------- tell the family ----------
const familyPeople = async () => family.readAddresses(((await readSettings()).family || []).join('\n'))

handle('family:list', async () => ({ people: await familyPeople() }))

handle('family:save', async ({ text }) => {
  const people = family.readAddresses(text)
  if (!people.length && String(text || '').trim()) throw new Error('No email addresses were found in that. They look like name@example.com.')
  await fs.writeFile(settingsFile(), JSON.stringify({ ...(await readSettings()), family: people }, null, 2))
  return { people }
})

handle('family:email', async ({ subject, message }) => {
  const people = await familyPeople()
  if (!people.length) throw new Error('Add your family list first.')
  const { url, pasteBcc } = family.gmailLink({ people, subject: String(subject), message: String(message) })
  if (pasteBcc) clipboard.writeText(people.join(', '))
  await shell.openExternal(url)
  return { pasteBcc }
})

// ---------- 3D photos ----------
const studioPlaces = async () => {
  const home = app.getPath('home')
  return [
    (await readSettings()).studioDir,
    path.join(__dirname, '..', '..', 'stereogram-studio'), // beside HoboPress
    path.join(home, 'Projects/apps/stereogram-studio'),
    path.join(home, 'Python/stereogram-studio'),
    path.join(home, 'stereogram-studio'),
  ].filter(Boolean)
}
const PHOTOS = [{ name: 'Photos', extensions: ['jpg', 'jpeg', 'png', 'tif', 'tiff', 'bmp', 'webp', 'JPG', 'JPEG', 'PNG'] }]
const isPhoto = (p) => typeof p === 'string' && path.isAbsolute(p) && /\.(jpe?g|png|tiff?|bmp|webp)$/i.test(p)

handle('stereo:status', async () => stereo.findStudio(await studioPlaces()))

handle('stereo:choose-studio', async () => {
  const res = await dialog.showOpenDialog(win, { title: 'Where is Stereogram Studio?', properties: ['openDirectory'] })
  if (res.canceled || !res.filePaths[0]) return null
  const problem = await stereo.studioProblem(res.filePaths[0])
  if (problem) throw new Error(problem)
  await fs.writeFile(settingsFile(), JSON.stringify({ ...(await readSettings()), studioDir: res.filePaths[0] }, null, 2))
  return { dir: res.filePaths[0], problem: null }
})

handle('stereo:choose-photos', async () => {
  const last = (await readSettings()).stereoFolder
  const res = await dialog.showOpenDialog(win, {
    title: 'Choose the left and right photos (hold Ctrl to pick both)',
    buttonLabel: 'Use these',
    defaultPath: last,
    filters: PHOTOS,
    properties: ['openFile', 'multiSelections'],
  })
  if (res.canceled || !res.filePaths.length) return null
  await fs.writeFile(settingsFile(), JSON.stringify({ ...(await readSettings()), stereoFolder: path.dirname(res.filePaths[0]) }, null, 2))
  return { photos: res.filePaths }
})

let stereoJob
handle('stereo:make', async ({ photos, first }) => {
  if (!Array.isArray(photos) || !photos.length || photos.length > 2 || !photos.every(isPhoto)) throw new Error('Choose two photos, or one finished side-by-side card.')
  const { dir, problem } = await stereo.findStudio(await studioPlaces())
  if (problem) throw new Error(problem)
  stereoJob?.cancel()
  const job = (stereoJob = stereo.makeStereo({ dir, photos, first: first === 'left' || first === 'right' ? first : null, onStep: (s) => win.webContents.send('stereo:step', s) }))
  try {
    return await job.result
  } finally {
    if (stereoJob === job) stereoJob = null
  }
})
ipcMain.handle('stereo:cancel', () => stereoJob?.cancel())

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
