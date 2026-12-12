import { useGetDirectoryContentsQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import { useMemo } from "react";
import VirtualisedColumn from "./VirtualisedColumn";

interface FileExplorerColumnNormalProps {
  incrementalFullPath: string;
}

export default function FileExplorerColumnNormal({
  incrementalFullPath
}: FileExplorerColumnNormalProps) {
  const { data: files = [] } = useGetDirectoryContentsQuery(incrementalFullPath);

  const sortedFiles = useMemo(() => {
    // sort by folders first
    return [...files].sort((a, b) => (a.isDirectory ? -1 : 1));
  }, [files]);

  return <VirtualisedColumn files={sortedFiles} />;
}
