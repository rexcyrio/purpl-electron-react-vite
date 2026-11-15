import FileExplorerColumnListOfDrives from "./FileExplorerColumnListOfDrives";
import FileExplorerColumnNormal from "./FileExplorerColumnNormal";
import { isListOfDrivesSentinel } from "./service/FileExplorerService";

interface FileExplorerColumnProps {
  incrementalFullPathWithListOfDrivesSentinel: string;
}

export default function FileExplorerColumn({
  incrementalFullPathWithListOfDrivesSentinel
}: FileExplorerColumnProps) {
  return (
    <>
      {isListOfDrivesSentinel(incrementalFullPathWithListOfDrivesSentinel) ? (
        <FileExplorerColumnListOfDrives />
      ) : (
        <FileExplorerColumnNormal
          incrementalFullPath={incrementalFullPathWithListOfDrivesSentinel}
        />
      )}
    </>
  );
}
