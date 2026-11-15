import { useGetSmallIconQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import FileExplorerFileIconInternal from "./FileExplorerFileIconInternal";

interface FileExplorerSmallFileIconProps {
  filePath: string;
}

export default function FileExplorerSmallFileIcon({ filePath }: FileExplorerSmallFileIconProps) {
  const { data } = useGetSmallIconQuery(filePath);

  return (
    <FileExplorerFileIconInternal
      data={data}
      filePath={filePath}
      style={{
        height: "1.25rem",
        width: "1.25rem",
        margin: "0 0.125rem"
      }}
    />
  );
}
