import { FsWinFile } from "@renderer/types/types";
import fswin from "fswin";

const EMPTY_DATE = new Date(0).toISOString();

export default function convertLogicalDrivesToFsWinFiles(
  drives: fswin.LogicalDriveList
): FsWinFile[] {
  return Object.entries(drives).map(([driveLetter, _driveType]) => ({
    LONG_NAME: driveLetter + ":",
    SHORT_NAME: driveLetter + ":",
    SIZE: 0,
    RAW_ATTRIBUTES: 0,
    IS_ARCHIVED: false,
    IS_COMPRESSED: false,
    IS_DEVICE: false,
    IS_DIRECTORY: false,
    IS_ENCRYPTED: false,
    IS_HIDDEN: false,
    IS_NOT_CONTENT_INDEXED: false,
    IS_OFFLINE: false,
    IS_READ_ONLY: false,
    IS_SPARSE_FILE: false,
    IS_SYSTEM: false,
    IS_TEMPORARY: false,
    IS_INTEGRITY_STREAM: false,
    IS_NO_SCRUB_DATA: false,
    IS_RECALL_ON_DATA_ACCESS: false,
    IS_RECALL_ON_OPEN: false,
    IS_VIRTUAL: false,
    IS_EA: false,
    IS_PINNED: false,
    IS_UNPINNED: false,
    REPARSE_POINT_TAG: 0,
    CREATION_TIME: EMPTY_DATE,
    LAST_ACCESS_TIME: EMPTY_DATE,
    LAST_WRITE_TIME: EMPTY_DATE
  }));
}
