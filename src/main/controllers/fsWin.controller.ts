import { ipcMain } from "electron";
import path from "path";
import { z } from "zod";
import { Purpl, PurplSchema } from "../../preload/types";
import withAllMiddlewaresAsync from "../middlewares/withAllMiddlewaresAsync";
import { formatAsOk } from "../responses/responses";
import FsWinService from "../services/fsWin.service";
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
    const purplFiles = data.map(
      (each) =>
        ({
          fullPath: path.win32.join(folderPath, each.LONG_NAME),
          longName: each.LONG_NAME,
          shortName: each.SHORT_NAME,
          creationTime: each.CREATION_TIME.toISOString(),
          lastAccessTime: each.LAST_ACCESS_TIME.toISOString(),
          lastWriteTime: each.LAST_WRITE_TIME.toISOString(),
          size: each.SIZE,
          rawAttributes: each.RAW_ATTRIBUTES,
          isArchived: each.IS_ARCHIVED,
          isCompressed: each.IS_COMPRESSED,
          isDevice: each.IS_DEVICE,
          isDirectory: each.IS_DIRECTORY,
          isEncrypted: each.IS_ENCRYPTED,
          isHidden: each.IS_HIDDEN,
          isNotContentIndexed: each.IS_NOT_CONTENT_INDEXED,
          isOffline: each.IS_OFFLINE,
          isReadOnly: each.IS_READ_ONLY,
          isSparseFile: each.IS_SPARSE_FILE,
          isSystem: each.IS_SYSTEM,
          isTemporary: each.IS_TEMPORARY,
          isIntegrityStream: each.IS_INTEGRITY_STREAM,
          isNoScrubData: each.IS_NO_SCRUB_DATA,
          isRecallOnDataAccess: each.IS_RECALL_ON_DATA_ACCESS,
          isRecallOnOpen: each.IS_RECALL_ON_OPEN,
          isVirtual: each.IS_VIRTUAL,
          isEa: each.IS_EA,
          isPinned: each.IS_PINNED,
          isUnpinned: each.IS_UNPINNED,
          reparsePointTag: each.REPARSE_POINT_TAG
        }) as Purpl.File
    );

    return formatAsOk(purplFiles);
  };
}
