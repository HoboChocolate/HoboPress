const { contextBridge, ipcRenderer, webUtils } = require('electron')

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
  stereoStatus: () => ipcRenderer.invoke('stereo:status'),
  stereoChooseStudio: () => ipcRenderer.invoke('stereo:choose-studio'),
  stereoChoosePhotos: () => ipcRenderer.invoke('stereo:choose-photos'),
  stereoMake: (args) => ipcRenderer.invoke('stereo:make', args),
  stereoCancel: () => ipcRenderer.invoke('stereo:cancel'),
  onStereoStep: (fn) => {
    const cb = (_e, step) => fn(step)
    ipcRenderer.on('stereo:step', cb)
    return () => ipcRenderer.removeListener('stereo:step', cb)
  },
  pathOf: (file) => webUtils.getPathForFile(file),
  publishStatus: () => ipcRenderer.invoke('publish:status'),
  publishChooseSite: () => ipcRenderer.invoke('publish:choose-site'),
  publishPreview: (args) => ipcRenderer.invoke('publish:preview', args),
  publishGo: (args) => ipcRenderer.invoke('publish:go', args),
  familyList: () => ipcRenderer.invoke('family:list'),
  familySave: (args) => ipcRenderer.invoke('family:save', args),
  familyEmail: (args) => ipcRenderer.invoke('family:email', args),
  publishOpenSite: () => ipcRenderer.invoke('publish:open-site'),
})
