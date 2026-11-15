import type fswin from "fswin";

export interface ReactToolkitQueryError {
  status: number;
  message: string;
}

export type FsWinFile = Omit<
  fswin.Find.File,
  "CREATION_TIME" | "LAST_ACCESS_TIME" | "LAST_WRITE_TIME"
> & {
  CREATION_TIME: string;
  LAST_ACCESS_TIME: string;
  LAST_WRITE_TIME: string;
};
