import { contextBridge, ipcRenderer } from "electron";
import { HttpLikeResponseSchema } from "./types";

// NOTE: invoke() = asynchronous + response

export const api = {
  quitApp: async () => {
    const result = await ipcRenderer.invoke("QUIT_APP");
    return HttpLikeResponseSchema.Boolean.parse(result);
  },
  openFileExplorer: async (folderPath: string) => {
    const result = await ipcRenderer.invoke("OPEN_FILE_EXPLORER", folderPath);
    return HttpLikeResponseSchema.Boolean.parse(result);
  },
  runQuickLook: async (fullPath: string) => {
    const result = await ipcRenderer.invoke("RUN_QUICK_LOOK", fullPath);
    return HttpLikeResponseSchema.Boolean.parse(result);
  },
  // startDrag: async (fullPath: string): Promise<HttpLikeResponse<boolean>> => {
  //   return await ipcRenderer.invoke("START_DRAG", fullPath);
  // },
  getStartingDirectory: async () => {
    const result = await ipcRenderer.invoke("GET_STARTING_DIRECTORY");
    return HttpLikeResponseSchema.String.parse(result);
  },
  getDirectoryContents: async (folderPath: string) => {
    const result = await ipcRenderer.invoke("GET_DIRECTORY_CONTENTS", folderPath);
    return HttpLikeResponseSchema.Purpl.Files.parse(result);
  },
  getListOfDrives: async () => {
    const result = await ipcRenderer.invoke("GET_LIST_OF_DRIVES");
    return HttpLikeResponseSchema.Purpl.ListOfDrives.parse(result);
  },
  getSmallIcon: async (filePath: string) => {
    const result = await ipcRenderer.invoke("GET_SMALL_ICON", filePath);
    return HttpLikeResponseSchema.String.parse(result);
  },
  getLargeIcon: async (filePath: string) => {
    const result = await ipcRenderer.invoke("GET_LARGE_ICON", filePath);
    return HttpLikeResponseSchema.String.parse(result);
  },
  createNewFolder: async (folderPath: string) => {
    const result = await ipcRenderer.invoke("CREATE_NEW_FOLDER", folderPath);
    return HttpLikeResponseSchema.Boolean.parse(result);
  }
};

contextBridge.exposeInMainWorld("api", api);
