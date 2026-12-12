import { useGetListOfDrivesQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import VirtualisedColumn from "./VirtualisedColumn";

export default function FileExplorerColumnListOfDrives() {
  const { data: drives = [] } = useGetListOfDrivesQuery(null);

  return <VirtualisedColumn files={drives} />;
}
