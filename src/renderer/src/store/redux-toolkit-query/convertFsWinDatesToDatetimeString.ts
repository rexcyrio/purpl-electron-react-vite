import type fswin from "fswin";

export type FsWinFile = Omit<fswin.Find.File, "CREATION_TIME" | "LAST_ACCESS_TIME" | "LAST_WRITE_TIME"> & {
  CREATION_TIME: string;
  LAST_ACCESS_TIME: string;
  LAST_WRITE_TIME: string;
};

export default function convertFsWinDatesToDatetimeString(files: fswin.Find.File[]): FsWinFile[] {
  return files.map((file) => ({
    ...file,
    CREATION_TIME: file.CREATION_TIME.toISOString(),
    LAST_ACCESS_TIME: file.LAST_ACCESS_TIME.toISOString(),
    LAST_WRITE_TIME: file.LAST_WRITE_TIME.toISOString()
  }));
}
