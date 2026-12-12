import { useGetLargeIconQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import FileExplorerFileIconInternal from "./FileExplorerFileIconInternal";

interface FileExplorerFileIconLargeProps {
  filePath: string;
}

export default function FileExplorerFileIconLarge({ filePath }: FileExplorerFileIconLargeProps) {
  const { data } = useGetLargeIconQuery(filePath);

  return (
    <FileExplorerFileIconInternal
      data={data}
      style={{ height: "5rem", width: "5rem" }}
    />
  );
}
