import { AssertionError } from "@renderer/utilities/assertion";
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
  const folderItems: Purpl.File[] = [];
  const fileItems: Purpl.File[] = [];

  for (const file of files) {
    if (file.isDirectory) {
      folderItems.push(file);
    } else {
      fileItems.push(file);
    }
  }

  return [...folderItems, ...fileItems];
}

function getActiveZeroBasedIndex(
  pathComponents: string[],
  mappingFilenameToZeroBasedIndex: Record<string, number>
) {
  const lastPathComponent = pathComponents[pathComponents.length - 1];

  if (lastPathComponent === "") {
    throw new AssertionError();
  }

  if (!Object.hasOwn(mappingFilenameToZeroBasedIndex, lastPathComponent)) {
    throw new AssertionError();
  }

  const zeroBasedIndex = mappingFilenameToZeroBasedIndex[lastPathComponent];

  return zeroBasedIndex;
}

function computeNewActiveFullPath(pathComponents: readonly string[], newFilename: string) {
  const pathComponentsCopy = [...pathComponents];

  pathComponentsCopy[pathComponentsCopy.length - 1] = newFilename;
  const newFullPath = pathComponentsCopy.join(WINDOWS_PATH_SEPARATOR);

  return newFullPath;
}

export function getNewActiveFullPathAfterArrowUp(
  files: Purpl.File[],
  fileExplorerActiveFullPath: string,
  mappingFilenameToZeroBasedIndex: Record<string, number>
) {
  const pathComponents = fileExplorerActiveFullPath.split(WINDOWS_PATH_SEPARATOR);
  const zeroBasedIndex = getActiveZeroBasedIndex(pathComponents, mappingFilenameToZeroBasedIndex);

  const newZeroBasedIndex = zeroBasedIndex - 1;
  const newActiveFilename = files[newZeroBasedIndex].longName;
  const newActiveFullPath = computeNewActiveFullPath(pathComponents, newActiveFilename);

  return newActiveFullPath;
}

export function getNewActiveFullPathAfterArrowDown(
  files: Purpl.File[],
  fileExplorerActiveFullPath: string,
  mappingFilenameToZeroBasedIndex: Record<string, number>
) {
  const pathComponents = fileExplorerActiveFullPath.split(WINDOWS_PATH_SEPARATOR);
  const zeroBasedIndex = getActiveZeroBasedIndex(pathComponents, mappingFilenameToZeroBasedIndex);

  const newZeroBasedIndex = zeroBasedIndex + 1;
  const newActiveFilename = files[newZeroBasedIndex].longName;
  const newActiveFullPath = computeNewActiveFullPath(pathComponents, newActiveFilename);

  return newActiveFullPath;
}

export function getNewActiveFullPathAfterArrowLeft(fileExplorerActiveFullPath: string) {
  const pathComponents = fileExplorerActiveFullPath.split(WINDOWS_PATH_SEPARATOR);
  pathComponents.pop();
  const newActiveFullPath = pathComponents.join(WINDOWS_PATH_SEPARATOR);

  return newActiveFullPath;
}

export function isActiveAncestorRow(
  self: Purpl.File,
  fileExplorerActiveFullPath: string,
  columnIndex: number,
  isActiveColumn: boolean
) {
  const pathComponents = fileExplorerActiveFullPath.split(WINDOWS_PATH_SEPARATOR);
  const activeInColumn = pathComponents[columnIndex];

  return self.longName === activeInColumn && !isActiveColumn;
}

export function isActiveRow(
  self: Purpl.File,
  fileExplorerActiveFullPath: string,
  columnIndex: number,
  isActiveColumn: boolean
) {
  const pathComponents = fileExplorerActiveFullPath.split(WINDOWS_PATH_SEPARATOR);
  const activeInColumn = pathComponents[columnIndex];

  return self.longName === activeInColumn && isActiveColumn;
}

export function isActiveColumn(fileExplorerActiveFullPath: string, columnIndex: number) {
  const pathComponents = fileExplorerActiveFullPath.split(WINDOWS_PATH_SEPARATOR);
  const isActiveColumn = columnIndex === pathComponents.length - 1;

  return isActiveColumn;
}
