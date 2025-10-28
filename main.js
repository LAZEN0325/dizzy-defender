const { app, BrowserWindow, Tray, Menu, ipcMain, desktopCapturer, screen } = require('electron');
const path = require('path');

let mainWindow;
let tray;
let controlsVisible = true;
let currentTranslations = {
  openPanel: 'Open Control Panel',
  closePanel: 'Close Control Panel',
  alwaysOnTop: 'Always on Top',
  exit: 'Exit'
};

function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.bounds;
  
  mainWindow = new BrowserWindow({
    width: width,
    height: height,
    x: 0,
    y: 0,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    title: 'Dizzy Defender',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'icon.ico')
  });

  mainWindow.loadFile('index.html');
  
  // 預設不穿透滑鼠，讓控制面板可以點擊
  mainWindow.setIgnoreMouseEvents(false);

  // 啟用螢幕擷取權限
  mainWindow.webContents.session.setPermissionRequestHandler((webContents, permission, callback) => {
    if (permission === 'media') {
      callback(true);
    } else {
      callback(false);
    }
  });

  // 點擊關閉時最小化到系統匣
  mainWindow.on('close', (event) => {
    if (!app.isQuiting) {
      event.preventDefault();
      mainWindow.hide();
    }
    return false;
  });
}

function updateTrayMenu() {
  const contextMenu = Menu.buildFromTemplate([
    {
      label: controlsVisible ? currentTranslations.closePanel : currentTranslations.openPanel,
      click: () => {
        controlsVisible = !controlsVisible;
        mainWindow.webContents.executeJavaScript('window.toggleControls()');
        if (!mainWindow.isVisible()) {
          mainWindow.show();
        }
        updateTrayMenu();
      }
    },
    {
      type: 'separator'
    },
    {
      label: currentTranslations.alwaysOnTop,
      type: 'checkbox',
      checked: true,
      click: (item) => {
        mainWindow.setAlwaysOnTop(item.checked);
      }
    },
    {
      type: 'separator'
    },
    {
      label: currentTranslations.exit,
      click: () => {
        app.isQuiting = true;
        app.quit();
      }
    }
  ]);

  tray.setContextMenu(contextMenu);
}

function createTray() {
  tray = new Tray(path.join(__dirname, 'icon.ico'));
  
  tray.setToolTip('Dizzy Defender');
  updateTrayMenu();

  // 雙擊系統匣圖示切換控制面板
  tray.on('double-click', () => {
    controlsVisible = !controlsVisible;
    mainWindow.webContents.executeJavaScript('window.toggleControls()');
    if (!mainWindow.isVisible()) {
      mainWindow.show();
    }
    updateTrayMenu();
  });
}

// 接收來自渲染進程的訊息
ipcMain.on('set-controls-visible', (event, visible) => {
  controlsVisible = visible;
  updateTrayMenu();
});

// 處理語言更新
ipcMain.on('set-language', (event, data) => {
  if (data && data.translations) {
    currentTranslations = data.translations;
    updateTrayMenu();
  }
});

// 處理滑鼠穿透設定
ipcMain.on('set-mouse-passthrough', (event, enabled) => {
  if (enabled) {
    mainWindow.setIgnoreMouseEvents(true, { forward: true });
  } else {
    mainWindow.setIgnoreMouseEvents(false);
  }
});

// 處理螢幕擷取請求
ipcMain.handle('get-sources', async () => {
  try {
    const sources = await desktopCapturer.getSources({
      types: ['screen', 'window'],
      thumbnailSize: { width: 150, height: 150 }
    });
    return sources;
  } catch (error) {
    console.error('Error getting sources:', error);
    return [];
  }
});

app.whenReady().then(() => {
  createWindow();
  createTray();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
