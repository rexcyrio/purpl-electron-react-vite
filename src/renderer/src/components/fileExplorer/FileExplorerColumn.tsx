import FileExplorerColumnListOfDrives from "./FileExplorerColumnListOfDrives";
import FileExplorerColumnNormal from "./FileExplorerColumnNormal";
import { isListOfDrivesSentinel } from "./service/FileExplorerService";

interface FileExplorerColumnProps {
  incrementalFullPathWithListOfDrivesSentinel: string;
  columnIndex: number;
}

export default function FileExplorerColumn({
  incrementalFullPathWithListOfDrivesSentinel,
  columnIndex
}: FileExplorerColumnProps) {
  return (
    <>
      {isListOfDrivesSentinel(incrementalFullPathWithListOfDrivesSentinel) ? (
        <FileExplorerColumnListOfDrives columnIndex={columnIndex} />
      ) : (
        <FileExplorerColumnNormal
          incrementalFullPath={incrementalFullPathWithListOfDrivesSentinel}
          columnIndex={columnIndex}
        />
      )}
    </>
  );
}
