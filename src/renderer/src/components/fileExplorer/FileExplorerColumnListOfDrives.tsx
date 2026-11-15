import { useGetListOfDrivesQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import VirtualisedColumn from "./VirtualisedColumn";

export default function FileExplorerColumnListOfDrives() {
  const { data: files } = useGetListOfDrivesQuery(null);

  return files !== undefined && <VirtualisedColumn files={files} />;
}
