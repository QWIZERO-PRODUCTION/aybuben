const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  sync: s => ipcRenderer.send('sync', s),
  test: () => ipcRenderer.send('test'),
  auto: v => ipcRenderer.send('auto', v)
});
