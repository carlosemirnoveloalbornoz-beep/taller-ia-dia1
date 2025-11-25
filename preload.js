const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    onLog: (callback) => {
        ipcRenderer.on('log', (_, text) => callback(text));
    },
    // ejemplo: exponer invoke/send si lo necesitas
    invoke: (channel, ...args) => ipcRenderer.invoke(channel, ...args),
    send: (channel, ...args) => ipcRenderer.send(channel, ...args)
});
