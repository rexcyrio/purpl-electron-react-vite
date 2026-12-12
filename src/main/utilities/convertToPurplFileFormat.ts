import type fswin from "fswin";
import { Purpl } from "../../preload/types";

export default function convertToPurplFileFormat(file: fswin.Find.File) {
  const purplFile: Purpl.File = {
    longName: file.LONG_NAME,
    shortName: file.SHORT_NAME,
    creationTime: file.CREATION_TIME.toISOString(),
    lastAccessTime: file.LAST_ACCESS_TIME.toISOString(),
    lastWriteTime: file.LAST_WRITE_TIME.toISOString(),
    size: file.SIZE,
    rawAttributes: file.RAW_ATTRIBUTES,
    isArchived: file.IS_ARCHIVED,
    isCompressed: file.IS_COMPRESSED,
    isDevice: file.IS_DEVICE,
    isDirectory: file.IS_DIRECTORY,
    isEncrypted: file.IS_ENCRYPTED,
    isHidden: file.IS_HIDDEN,
    isNotContentIndexed: file.IS_NOT_CONTENT_INDEXED,
    isOffline: file.IS_OFFLINE,
    isReadOnly: file.IS_READ_ONLY,
    isSparseFile: file.IS_SPARSE_FILE,
    isSystem: file.IS_SYSTEM,
    isTemporary: file.IS_TEMPORARY,
    isIntegrityStream: file.IS_INTEGRITY_STREAM,
    isNoScrubData: file.IS_NO_SCRUB_DATA,
    isRecallOnDataAccess: file.IS_RECALL_ON_DATA_ACCESS,
    isRecallOnOpen: file.IS_RECALL_ON_OPEN,
    isVirtual: file.IS_VIRTUAL,
    isEa: file.IS_EA,
    isPinned: file.IS_PINNED,
    isUnpinned: file.IS_UNPINNED,
    reparsePointTag: file.REPARSE_POINT_TAG
  };

  return purplFile;
}
