const WINDOWS_PATH_SEPARATOR = "\\";
const LIST_OF_DRIVES = "__LIST_OF_DRIVES__";

/**
 *
 * @param fullPath `"C:\\Users\\Stefan Lee"`
 * @returns `["C:\\", "C:\\Users", "C:\\Users\\Stefan Lee"]`
 */
function generateIncrementalFullPaths(fullPath: string) {
  const pathComponents = fullPath.split(WINDOWS_PATH_SEPARATOR);
  pathComponents[0] += WINDOWS_PATH_SEPARATOR;
  return pathComponents;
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
