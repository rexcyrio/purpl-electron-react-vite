import { Purpl } from "src/preload/types";

const WINDOWS_PATH_SEPARATOR = "\\";
const LIST_OF_DRIVES = "__LIST_OF_DRIVES__";

/**
 *
 * @param fullPath `"C:\\Users\\Stefan Lee"`
 * @returns `["C:\\", "C:\\Users", "C:\\Users\\Stefan Lee"]`
 */
function generateIncrementalFullPaths(fullPath: string) {
  const pathComponents = fullPath.split(WINDOWS_PATH_SEPARATOR);

  const incrementalFullPaths: string[] = [];
  incrementalFullPaths.push(pathComponents[0] + WINDOWS_PATH_SEPARATOR);

  for (let i = 1; i < pathComponents.length; i++) {
    const incrementalFullPath = pathComponents.slice(0, i + 1).join(WINDOWS_PATH_SEPARATOR);
    incrementalFullPaths.push(incrementalFullPath);
  }

  return incrementalFullPaths;
}

/**
 *
 * @param fullPath `"C:\\Users\\Stefan Lee"`
 * @returns `["__LIST_OF_DRIVES__", "C:\\", "C:\\Users", "C:\\Users\\Stefan Lee"]`
 */
export function generateIncrementalFullPathsWithListOfDrivesSentinel(fullPath: string) {
  return [LIST_OF_DRIVES, ...generateIncrementalFullPaths(fullPath)];
}

export function isListOfDrivesSentinel(incrementalFullPath: string) {
  return incrementalFullPath === LIST_OF_DRIVES;
}

/**
 *
 * @param files
 * @returns A new sorted array
 */
export function sortByFoldersFirst(files: readonly Purpl.File[]) {
  return [...files].sort((a, b) => (a.isDirectory ? -1 : 1));
}
