const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  setControlsVisible: (visible) => {
    ipcRenderer.send('set-controls-visible', visible);
  },
  getSources: () => ipcRenderer.invoke('get-sources'),
  setMousePassthrough: (enabled) => {
    ipcRenderer.send('set-mouse-passthrough', enabled);
  }
});