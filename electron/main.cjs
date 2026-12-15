// HoboPress desktop shell. The app itself is a normal web app (src/),
// so it can later be published on a website unchanged.
const { app, BrowserWindow, ipcMain, dialog, Menu } = require('electron')
const path = require('path')
const fs = require('fs/promises')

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

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
