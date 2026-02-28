export const IPC_CHANNELS = {
  APP_PING: 'app:ping',
  APP_INFO: 'app:info',
  APP_CANONICAL_CANVAS: 'app:canonical-canvas',
  SETTINGS_OPENROUTER_KEY_SET: 'settings:openrouter-key:set',
  SETTINGS_OPENROUTER_KEY_STATUS: 'settings:openrouter-key:status',
  MIGRATIONS_ENSURE: 'migrations:ensure'
} as const;

export type IpcChannels = (typeof IPC_CHANNELS)[keyof typeof IPC_CHANNELS];

export interface IpcPayloadMap {
  [IPC_CHANNELS.APP_PING]: {
    request: undefined;
    response: {
      pong: true;
      at: string;
    };
  };
  [IPC_CHANNELS.APP_INFO]: {
    request: undefined;
    response: {
      appVersion: string;
      electron: string;
      platform: string;
      node: string;
      userData: string;
    };
  };
  [IPC_CHANNELS.APP_CANONICAL_CANVAS]: {
    request: undefined;
    response: {
      orientation: 'portrait' | 'landscape';
      widthPx: number;
      heightPx: number;
      widthIn: number;
      heightIn: number;
      dpi: number;
    };
  };
  [IPC_CHANNELS.SETTINGS_OPENROUTER_KEY_SET]: {
    request: {
      encryptedValue: string;
      checksum?: string;
    };
    response: {
      ok: boolean;
      keySet: boolean;
      reason?: string;
    };
  };
  [IPC_CHANNELS.SETTINGS_OPENROUTER_KEY_STATUS]: {
    request: undefined;
    response: {
      hasKey: boolean;
      encryptionAvailable: boolean;
      updatedAt?: string | null;
    };
  };
  [IPC_CHANNELS.MIGRATIONS_ENSURE]: {
    request: undefined;
    response: {
      databasePath: string;
      currentVersion: number;
      applied: string[];
      unapplied: string[];
      appliedThisRun: number;
    };
  };
}

export type IpcRequest<T extends IpcChannels> = IpcPayloadMap[T]['request'];
export type IpcResponse<T extends IpcChannels> = IpcPayloadMap[T]['response'];
