const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('hobo', {
  isDesktop: true,
  saveProject: (args) => ipcRenderer.invoke('project:save', args),
  openProject: () => ipcRenderer.invoke('project:open'),
  savePdf: (args) => ipcRenderer.invoke('print:pdf', args),
  printPaper: () => ipcRenderer.invoke('print:paper'),
  exportWeb: (args) => ipcRenderer.invoke('export:web', args),
})
