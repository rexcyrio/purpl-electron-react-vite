import { useGetDirectoryContentsQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import { useMemo } from "react";
import VirtualisedColumn from "./VirtualisedColumn";
import { sortByFoldersFirst } from "./service/FileExplorerService";

interface FileExplorerColumnNormalProps {
  incrementalFullPath: string;
  columnIndex: number;
}

export default function FileExplorerColumnNormal({
  incrementalFullPath,
  columnIndex
}: FileExplorerColumnNormalProps) {
  const { data: files = [] } = useGetDirectoryContentsQuery(incrementalFullPath);

  const sortedFiles = useMemo(() => sortByFoldersFirst(files), [files]);

  return <VirtualisedColumn files={sortedFiles} columnIndex={columnIndex} />;
}
