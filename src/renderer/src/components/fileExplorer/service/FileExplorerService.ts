import { AssertionError } from "@renderer/utilities/assertion";
import { Purpl } from "src/preload/types";

const WINDOWS_PATH_SEPARATOR = "\\";
const LIST_OF_DRIVES = "__LIST_OF_DRIVES__";

function isRootDrive(fullPath: string) {
  return /^[A-Z]:\\$/.test(fullPath);
}

function generatePathComponents(fullPath: string): string[] {
  /**
   * - `"C:\\Users\\Stefan Lee"` -> `["C:", "Users", "Stefan Lee"]`
   * - `"C:\\"` -> `["C:", ""]`
   */
  const pathComponents = fullPath.split(WINDOWS_PATH_SEPARATOR);

  if (isRootDrive(fullPath)) {
    return [pathComponents[0]];
  } else {
    return pathComponents;
  }
}

/**
 *
 * @param fullPath `"C:\\Users\\Stefan Lee"`
 * @returns `["C:\\", "C:\\Users", "C:\\Users\\Stefan Lee"]`
 */
function generateIncrementalFullPaths(fullPath: string): string[] {
  if (isRootDrive(fullPath)) {
    return [fullPath];
  }

  /** `"C:\\Users\\Stefan Lee"` -> `["C:", "Users", "Stefan Lee"]` */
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
): string {
  const pathComponents = generatePathComponents(fileExplorerActiveFullPath);
  const zeroBasedIndex = getActiveZeroBasedIndex(pathComponents, mappingFilenameToZeroBasedIndex);

  if (zeroBasedIndex === 0) {
    return fileExplorerActiveFullPath;
  }

  const newZeroBasedIndex = zeroBasedIndex - 1;
  const newActiveFilename = files[newZeroBasedIndex].longName;
  const newActiveFullPath = computeNewActiveFullPath(pathComponents, newActiveFilename);

  return newActiveFullPath;
}

export function getNewActiveFullPathAfterArrowDown(
  files: Purpl.File[],
  fileExplorerActiveFullPath: string,
  mappingFilenameToZeroBasedIndex: Record<string, number>
): string {
  const pathComponents = generatePathComponents(fileExplorerActiveFullPath);
  const zeroBasedIndex = getActiveZeroBasedIndex(pathComponents, mappingFilenameToZeroBasedIndex);

  if (zeroBasedIndex === files.length - 1) {
    return fileExplorerActiveFullPath;
  }

  const newZeroBasedIndex = zeroBasedIndex + 1;
  const newActiveFilename = files[newZeroBasedIndex].longName;
  const newActiveFullPath = computeNewActiveFullPath(pathComponents, newActiveFilename);

  return newActiveFullPath;
}

export function getNewActiveFullPathAfterArrowLeft(fileExplorerActiveFullPath: string) {
  if (isRootDrive(fileExplorerActiveFullPath)) {
    return fileExplorerActiveFullPath;
  }

  /** `"C:\\Users"` -> `["C:", "Users"]` */
  const pathComponents = fileExplorerActiveFullPath.split(WINDOWS_PATH_SEPARATOR);

  /** `["C:", "Users"]` -> `["C:"]` */
  pathComponents.pop();

  if (pathComponents.length === 1) {
    /** `"C:\\"` */
    const newActiveFullPath = pathComponents[0] + WINDOWS_PATH_SEPARATOR;

    if (!isRootDrive(newActiveFullPath)) {
      throw new AssertionError();
    }

    return newActiveFullPath;
  }

  const newActiveFullPath = pathComponents.join(WINDOWS_PATH_SEPARATOR);

  return newActiveFullPath;
}

export function getNewActiveFullPathAfterArrowRight(
  fileExplorerActiveFullPath: string,
  previewColumn: Purpl.File[]
) {
  if (isRootDrive(fileExplorerActiveFullPath)) {
    return fileExplorerActiveFullPath + previewColumn[0].longName;
  } else {
    return fileExplorerActiveFullPath + WINDOWS_PATH_SEPARATOR + previewColumn[0].longName;
  }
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
  if (isRootDrive(fileExplorerActiveFullPath)) {
    return columnIndex === 0;
  }

  const pathComponents = fileExplorerActiveFullPath.split(WINDOWS_PATH_SEPARATOR);
  const isActiveColumn = columnIndex === pathComponents.length - 1;

  return isActiveColumn;
}

export function getActiveItemInColumn(
  files: Purpl.File[],
  fileExplorerActiveFullPath: string,
  mappingFilenameToZeroBasedIndex: Record<string, number>
) {
  const pathComponents = generatePathComponents(fileExplorerActiveFullPath);
  const zeroBasedIndex = getActiveZeroBasedIndex(pathComponents, mappingFilenameToZeroBasedIndex);
  const activeItem = files[zeroBasedIndex];

  return activeItem;
}
