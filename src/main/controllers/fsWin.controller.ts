import { ipcMain } from "electron";
import { z } from "zod";
import { PurplSchema } from "../../preload/types";
import withAllMiddlewaresAsync from "../middlewares/withAllMiddlewaresAsync";
import { formatAsOk } from "../responses/responses";
import FsWinService from "../services/fsWin.service";
import convertToPurplFileFormat from "../utilities/convertToPurplFileFormat";
import IRegisterHandles from "./IRegisterHandles";

export default class FsWinController implements IRegisterHandles {
  private fsWinService: FsWinService;

  constructor() {
    this.fsWinService = new FsWinService();
  }

  registerHandles(): void {
    ipcMain.handle("GET_LIST_OF_DRIVES", withAllMiddlewaresAsync(this.getListOfDrives));
    ipcMain.handle("GET_DIRECTORY_CONTENTS", withAllMiddlewaresAsync(this.getDirectoryContents));
  }

  getListOfDrives = async (event: Electron.IpcMainInvokeEvent, ...args: unknown[]) => {
    const data = await this.fsWinService.getListOfDrives();

    const purplListOfDrives = PurplSchema.ListOfDrives.parse(data);
    return formatAsOk(purplListOfDrives);
  };

  getDirectoryContents = async (event: Electron.IpcMainInvokeEvent, ...args: unknown[]) => {
    const folderPath = z.string().parse(args[0]);

    const data = await this.fsWinService.getDirectoryContents(folderPath);
    const purplFiles = data.map((each) => convertToPurplFileFormat(each));

    return formatAsOk(purplFiles);
  };
}
