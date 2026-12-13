import { useGetListOfDrivesQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import VirtualisedColumn from "./VirtualisedColumn";

interface FileExplorerColumnListOfDrivesProps {
  columnIndex: number;
}

export default function FileExplorerColumnListOfDrives({
  columnIndex
}: FileExplorerColumnListOfDrivesProps) {
  const { data: drives = [] } = useGetListOfDrivesQuery(null);

  return <VirtualisedColumn files={drives} columnIndex={columnIndex} />;
}
