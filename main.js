const { app, BrowserWindow, screen } = require('electron');

function createWindow() {
  const winWidth = 320;
  const winHeight = 550;

  const win = new BrowserWindow({
    width: winWidth,
    height: winHeight,
    alwaysOnTop: true,
    frame: false,
    transparent: false,
    resizable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false // Required for nodeIntegration
    }
  });

  const { width: screenW, height: screenH } = screen.getPrimaryDisplay().workAreaSize;
  const x = screenW - winWidth - 10;
  const y = screenH - winHeight - 10;
  win.setBounds({ x, y, width: winWidth, height: winHeight });

  win.loadFile('duck_widget.html');
}

app.whenReady().then(createWindow);
