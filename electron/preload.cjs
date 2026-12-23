const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('hobo', {
  isDesktop: true,
  saveProject: (args) => ipcRenderer.invoke('project:save', args),
  openProject: () => ipcRenderer.invoke('project:open'),
  savePdf: (args) => ipcRenderer.invoke('print:pdf', args),
  printPaper: () => ipcRenderer.invoke('print:paper'),
  // Runs `fn` when "Save" is picked while closing. Returns a function to stop listening.
  onSaveThenClose: (fn) => {
    const cb = () => fn()
    ipcRenderer.on('app:save-then-close', cb)
    return () => ipcRenderer.removeListener('app:save-then-close', cb)
  },
  closeNow: () => ipcRenderer.invoke('app:close-now'),
  publishStatus: () => ipcRenderer.invoke('publish:status'),
  publishChooseSite: () => ipcRenderer.invoke('publish:choose-site'),
  publishPreview: (args) => ipcRenderer.invoke('publish:preview', args),
  publishGo: (args) => ipcRenderer.invoke('publish:go', args),
  publishOpenSite: () => ipcRenderer.invoke('publish:open-site'),
})
