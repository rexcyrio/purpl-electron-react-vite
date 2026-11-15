import ErrorSnackbar from "./ErrorSnackbar";
import FileExplorer from "./components/fileExplorer/FileExplorer";
import Sidebar from "./components/sidebar/Sidebar";
import Topbar from "./components/topbar/Topbar";
import { useGetStartingDirectoryQuery } from "./store/redux-toolkit-query/electronIpcApiSlice";

export default function App() {
  const { data: startingDirectory } = useGetStartingDirectoryQuery(null);

  return (
    <>
      <div className="grid-container">
        <Topbar />
        <Sidebar />
        {startingDirectory !== undefined && <FileExplorer startingDirectory={startingDirectory} />}
      </div>

      <ErrorSnackbar />
    </>
  );
}
