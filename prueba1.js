const { app, BrowserWindow, Menu, dialog } = require('electron');
const path = require('path');

const isMac = process.platform === 'darwin';

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')
        }
    });

    // Cargamos una pequeña UI inline para que sea un solo archivo
    const html = `
        <!doctype html>
        <html>
        <head><meta charset="utf-8"><title>Menú - Ventana</title></head>
        <body style="font-family: sans-serif; padding: 20px;">
            <h1>Programa de menú en ventana</h1>
            <p>Usa el menú de la ventana para ejecutar acciones.</p>
            <div id="log"></div>
            <script>
                if (window.api && typeof window.api.onLog === 'function') {
                    window.api.onLog((text) => {
                        const d = document.getElementById('log');
                        const p = document.createElement('p');
                        p.textContent = text;
                        d.appendChild(p);
                    });
                } else {
                    console.warn('API de preload no disponible');
                }
            </script>
        </body>
        </html>
    `;
    win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(html));

    // Menú de la aplicación
    const template = [
        ...(isMac ? [{ label: app.name, submenu: [{ role: 'about', label: 'Acerca de' }, { type: 'separator' }, { role: 'quit', label: 'Salir' }] }] : []),
        {
            label: 'Archivo',
            submenu: [
                {
                    label: 'Abrir...',
                    accelerator: 'CmdOrCtrl+O',
                    click: async () => {
                        const res = await dialog.showOpenDialog(win, { properties: ['openFile', 'multiSelections'] });
                        if (!res.canceled) {
                            win.webContents.send('log', 'Seleccionado: ' + res.filePaths.join(', '));
                        }
                    }
                },
                {
                    label: 'Guardar como...',
                    accelerator: 'CmdOrCtrl+S',
                    click: async () => {
                        const res = await dialog.showSaveDialog(win, { title: 'Guardar archivo' });
                        if (!res.canceled) {
                            win.webContents.send('log', 'Guardar en: ' + res.filePath);
                        }
                    }
                },
                { type: 'separator' },
                { role: isMac ? 'close' : 'quit', label: isMac ? 'Cerrar' : 'Salir' }
            ]
        },
        {
            label: 'Edición',
            submenu: [
                { role: 'undo', label: 'Deshacer' },
                { role: 'redo', label: 'Rehacer' },
                { type: 'separator' },
                { role: 'cut', label: 'Cortar' },
                { role: 'copy', label: 'Copiar' },
                { role: 'paste', label: 'Pegar' }
            ]
        },
        {
            label: 'Ayuda',
            submenu: [
                {
                    label: 'Acerca de esta app',
                    click: () => {
                        dialog.showMessageBox(win, {
                            type: 'info',
                            title: 'Acerca de',
                            message: 'Programa de menú en ventana\nHecho con Electron',
                            buttons: ['OK']
                        });
                    }
                }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (!isMac) app.quit();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});