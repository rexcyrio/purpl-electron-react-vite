import { useGetDirectoryContentsQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import VirtualisedColumn from "./VirtualisedColumn";

interface FileExplorerColumnNormalProps {
  incrementalFullPath: string;
}

export default function FileExplorerColumnNormal({
  incrementalFullPath
}: FileExplorerColumnNormalProps) {
  const { data: files } = useGetDirectoryContentsQuery(incrementalFullPath);

  return files !== undefined && <VirtualisedColumn files={files} />;
}
