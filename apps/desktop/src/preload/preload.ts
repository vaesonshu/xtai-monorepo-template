// Preload: 仅通过 contextBridge 暴露白名单 API，不要把 ipcRenderer 整包丢给渲染进程。
// 业务 IPC 可放在本目录（例如 api.ts），通道名放到 src/shared。
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
