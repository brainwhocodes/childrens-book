import { app, ipcMain } from 'electron';
import {
  CANONICAL_CANVAS,
  IPC_CHANNELS,
  type IpcChannels,
  type IpcPayloadMap,
  type IpcRequest
} from '@children/shared';
import { AppPaths } from '../appPaths';
import { MigrationResult } from '../services/migrationRunner';
import { hasStoredOpenRouterKey, getSecretStatus, setOpenRouterKey } from '../services/openrouterVault';

export interface IpcBootstrapContext {
  paths: AppPaths;
  migrations: MigrationResult;
}

type HandlerSignature<T extends IpcChannels> = (
  event: Electron.IpcMainInvokeEvent,
  payload: IpcRequest<T>
) => Promise<IpcPayloadMap[T]['response']> | IpcPayloadMap[T]['response'];

type HandlerMap = {
  [K in IpcChannels]: HandlerSignature<K>;
};

const createCanonicalHandler = (orientation: 'portrait' | 'landscape') => () => {
  const preset = CANONICAL_CANVAS[orientation];
  return {
    orientation,
    widthPx: preset.px.width,
    heightPx: preset.px.height,
    widthIn: preset.inches.width,
    heightIn: preset.inches.height,
    dpi: 300
  };
};

export function registerIpcHandlers(context: IpcBootstrapContext): void {
  const handlers: HandlerMap = {
    [IPC_CHANNELS.APP_PING]: async () => ({
      pong: true,
      at: new Date().toISOString()
    }),
    [IPC_CHANNELS.APP_INFO]: async () => ({
      appVersion: app.getVersion(),
      electron: process.versions.electron,
      platform: process.platform,
      node: process.versions.node,
      userData: app.getPath('userData')
    }),
    [IPC_CHANNELS.APP_CANONICAL_CANVAS]: async () =>
      createCanonicalHandler('portrait')(),
    [IPC_CHANNELS.SETTINGS_OPENROUTER_KEY_STATUS]: async () => ({
      ...getSecretStatus(context.paths.secretVaultPath),
      hasKey: hasStoredOpenRouterKey(context.paths.secretVaultPath)
    }),
    [IPC_CHANNELS.SETTINGS_OPENROUTER_KEY_SET]: async (_event, payload) => {
      const status = getSecretStatus(context.paths.secretVaultPath);
      if (!status.encryptionAvailable) {
        return { ok: false as const, keySet: false };
      }

      if (!payload?.encryptedValue) {
        return { ok: false as const, keySet: false };
      }

      try {
        // payload is encrypted for transport only if upstream IPC ever changes; backend keeps it encrypted.
        const decrypted = atob(payload.encryptedValue);
        setOpenRouterKey(context.paths.secretVaultPath, decrypted);
        return { ok: true, keySet: true };
      } catch {
        return { ok: false as const, keySet: false };
      }
    },
    [IPC_CHANNELS.MIGRATIONS_ENSURE]: async () => ({
      databasePath: context.migrations.databasePath,
      currentVersion: context.migrations.currentVersion,
      applied: context.migrations.applied,
      unapplied: context.migrations.unapplied,
      appliedThisRun: context.migrations.appliedThisRun
    })
  };

  for (const [channel, handler] of Object.entries(handlers)) {
    ipcMain.handle(channel, handler as (event: Electron.IpcMainInvokeEvent, request: unknown) => unknown);
  }
}
