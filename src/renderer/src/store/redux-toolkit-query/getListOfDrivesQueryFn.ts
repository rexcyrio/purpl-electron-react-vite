import convertLogicalDrivesToFsWinFiles from "./convertLogicalDrivesToFsWinFiles";

export default async function getListOfDrivesQueryFn() {
  try {
    const { status, message, data } = await window.api.getListOfDrives();

    if (status !== 200) {
      return {
        error: {
          status: status,
          message: message
        }
      };
    }

    return { data: convertLogicalDrivesToFsWinFiles(data) };
  } catch (error) {
    return {
      error: {
        status: -1,
        message: "An unknown error occurred over IPC"
      }
    };
  }
}
