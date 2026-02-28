import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS, type IpcChannels, type IpcRequest, type IpcResponse } from '@children/shared';

function makeInvoke<T extends IpcChannels>(channel: T) {
  return (payload?: IpcRequest<T>) => ipcRenderer.invoke(channel, payload) as Promise<IpcResponse<T>>;
}

contextBridge.exposeInMainWorld('bookBridge', {
  invoke: <T extends IpcChannels>(channel: T, payload?: IpcRequest<T>) => makeInvoke(channel)(payload),
  app: {
    ping: () => makeInvoke(IPC_CHANNELS.APP_PING)(),
    info: () => makeInvoke(IPC_CHANNELS.APP_INFO)(),
    canonicalCanvas: () => makeInvoke(IPC_CHANNELS.APP_CANONICAL_CANVAS)()
  },
  settings: {
    setOpenRouterKey: (payload: IpcRequest<typeof IPC_CHANNELS.SETTINGS_OPENROUTER_KEY_SET>) =>
      makeInvoke(IPC_CHANNELS.SETTINGS_OPENROUTER_KEY_SET)(payload),
    getOpenRouterKeyStatus: () => makeInvoke(IPC_CHANNELS.SETTINGS_OPENROUTER_KEY_STATUS)()
  },
  migration: {
    ensure: () => makeInvoke(IPC_CHANNELS.MIGRATIONS_ENSURE)()
  }
});
