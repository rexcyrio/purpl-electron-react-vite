import { useGetDirectoryContentsQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import VirtualisedColumn from "./VirtualisedColumn";

interface FileExplorerColumnNormalProps {
  incrementalFullPath: string;
  columnIndex: number;
}

export default function FileExplorerColumnNormal({
  incrementalFullPath,
  columnIndex
}: FileExplorerColumnNormalProps) {
  const { data: files = [] } = useGetDirectoryContentsQuery({
    folderPath: incrementalFullPath,
    isSortByFoldersFirst: true
  });

  return <VirtualisedColumn files={files} columnIndex={columnIndex} />;
}
