import { Purpl } from "src/preload/types";

const EMPTY_DATE = new Date(0).toISOString();

export default function convertListOfDrivesToFiles(drives: Purpl.ListOfDrives) {
  const purplFiles: Purpl.File[] = Object.entries(drives).map(([driveLetter, _driveType]) => ({
    fullPath: driveLetter + ":\\",
    longName: driveLetter + ":",
    shortName: driveLetter + ":",
    creationTime: EMPTY_DATE,
    lastAccessTime: EMPTY_DATE,
    lastWriteTime: EMPTY_DATE,
    size: 0,
    rawAttributes: 0,
    isArchived: false,
    isCompressed: false,
    isDevice: false,
    isDirectory: true, // required for arrow right
    isEncrypted: false,
    isHidden: false,
    isNotContentIndexed: false,
    isOffline: false,
    isReadOnly: false,
    isSparseFile: false,
    isSystem: false,
    isTemporary: false,
    isIntegrityStream: false,
    isNoScrubData: false,
    isRecallOnDataAccess: false,
    isRecallOnOpen: false,
    isVirtual: false,
    isEa: false,
    isPinned: false,
    isUnpinned: false,
    reparsePointTag: null
  }));

  return purplFiles;
}
