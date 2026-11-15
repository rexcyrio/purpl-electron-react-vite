import { useGetLargeIconQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import FileExplorerFileIconInternal from "./FileExplorerFileIconInternal";

interface FileExplorerLargeFileIconProps {
  filePath: string;
}

export default function FileExplorerLargeFileIcon({ filePath }: FileExplorerLargeFileIconProps) {
  const { data } = useGetLargeIconQuery(filePath);

  return (
    <FileExplorerFileIconInternal
      data={data}
      filePath={filePath}
      style={{ height: "5rem", width: "5rem" }}
    />
  );
}
