const { app, BrowserWindow } = require('electron');
const path = require('node:path');
const { spawn } = require('node:child_process');

const createWindow = () => {

  const mainWindow = new BrowserWindow({
    width: 1920,
    height: 1080,
    webPreferences: {
      // preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false
    },
    kiosk: true,
  });


  mainWindow.loadFile(path.join(__dirname, 'index.html'));
  // mainWindow.loadFile(path.join(__dirname, 'review.html'));
  // mainWindow.loadFile(path.join(__dirname, 'calculate.html'));
};
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});
app.on('window-all-closed', () => {
  // const logoff = spawn('shutdown', ['/l'], {
  //   detached: true,
  //   stdio: 'ignore',
  //   windowsHide: true
  // });
  
  // uncomment when this is actually in its own profile and packaged
  
  app.quit();
  // logoff.unref(); which will go first not sure
});