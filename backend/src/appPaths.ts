import { app } from 'electron';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

export interface AppPaths {
  rootDir: string;
  databasePath: string;
  assetsDir: string;
  cacheDir: string;
  exportsDir: string;
  tempDir: string;
  secretVaultPath: string;
}

const APP_NAME = 'childrens-book';

export function resolveAppPaths(): AppPaths {
  const rootDir = path.join(app.getPath('userData'), APP_NAME);
  const databasePath = path.join(rootDir, 'data', 'app.sqlite');
  const assetsDir = path.join(rootDir, 'assets');
  const cacheDir = path.join(rootDir, 'cache');
  const exportsDir = path.join(rootDir, 'exports');
  const tempDir = path.join(rootDir, 'temp');
  const secretVaultPath = path.join(rootDir, 'secrets.json');

  for (const dir of [rootDir, path.dirname(databasePath), assetsDir, cacheDir, exportsDir, tempDir]) {
    mkdirSync(dir, { recursive: true });
  }

  return {
    rootDir,
    databasePath,
    assetsDir,
    cacheDir,
    exportsDir,
    tempDir,
    secretVaultPath
  };
}
