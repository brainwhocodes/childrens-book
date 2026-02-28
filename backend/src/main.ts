import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'node:path';
import { existsSync } from 'node:fs';
import { resolveAppPaths } from './appPaths.js';
import { registerIpcHandlers } from './ipc/registerHandlers.js';
import { runMigrations } from './services/migrationRunner.js';

let mainWindow: BrowserWindow | null = null;

function getPreloadPath(): string {
  const candidates = [
    path.join(process.cwd(), 'backend', 'dist', 'preload.js'),
    path.join(process.cwd(), 'backend', 'dist', 'preload.cjs'),
    path.join(process.cwd(), 'backend', 'src', 'preload.js'),
    path.join(process.cwd(), 'backend', 'src', 'preload.cjs'),
    path.join(__dirname, 'preload.js'),
    path.join(__dirname, 'preload.cjs')
  ];
  const found = candidates.find((candidate) => existsSync(candidate));
  return found ?? path.join(process.cwd(), 'backend', 'dist', 'preload.cjs');
}

function createWindow() {
  const preloadPath = getPreloadPath();
  const showUI = process.env.BOOK_SHOW_UI === 'true';

  if (!showUI) {
    return;
  }

  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      contextIsolation: true,
      preload: preloadPath,
      nodeIntegration: false
    }
  });

  if (process.env.BOOK_RENDERER_URL) {
    mainWindow.loadURL(process.env.BOOK_RENDERER_URL);
  } else {
    mainWindow.loadFile(path.join(process.cwd(), 'frontend', 'index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  const paths = resolveAppPaths();
  const migrations = runMigrations(paths.databasePath);
  registerIpcHandlers({ paths, migrations });

  createWindow();

  ipcMain.on('renderer-ready', () => {
    mainWindow?.webContents.send('app:migration-ready', migrations);
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
