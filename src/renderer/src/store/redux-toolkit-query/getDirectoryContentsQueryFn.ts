import { sortByFoldersFirst } from "@renderer/components/fileExplorer/service/FileExplorerService";
import z from "zod";

export default async function getDirectoryContentsQueryFn({
  folderPath,
  isSortByFoldersFirst
}: {
  folderPath: string;
  isSortByFoldersFirst: boolean;
}) {
  try {
    const { status, message, data } = await window.api.getDirectoryContents(folderPath);

    if (status !== 200) {
      return {
        error: {
          status: status,
          message: message
        }
      };
    }

    if (isSortByFoldersFirst) {
      return { data: sortByFoldersFirst(data) };
    }

    return { data };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        error: {
          status: -1,
          message: error.issues
        }
      };
    }

    return {
      error: {
        status: -1,
        message: "An unknown error occurred over IPC"
      }
    };
  }
}
