/**
 * main / preload / renderer 共用的 IPC 约定。
 * 新增业务时在此声明通道名与 payload 类型，避免三层各写一份。
 */
export const ipcChannels = {
  // example: "app:ping"
} as const

export type IpcChannel = (typeof ipcChannels)[keyof typeof ipcChannels]
