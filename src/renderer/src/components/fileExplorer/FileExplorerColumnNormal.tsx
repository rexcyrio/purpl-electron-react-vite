import { useGetDirectoryContentsQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import { useMemo } from "react";
import VirtualisedColumn from "./VirtualisedColumn";
import { sortByFoldersFirst } from "./service/FileExplorerService";

interface FileExplorerColumnNormalProps {
  incrementalFullPath: string;
}

export default function FileExplorerColumnNormal({
  incrementalFullPath
}: FileExplorerColumnNormalProps) {
  const { data: files = [] } = useGetDirectoryContentsQuery(incrementalFullPath);

  const sortedFiles = useMemo(() => sortByFoldersFirst(files), [files]);

  return <VirtualisedColumn files={sortedFiles} />;
}
