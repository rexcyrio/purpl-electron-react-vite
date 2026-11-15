import { FileExplorerItem } from "@renderer/utilities/FileExplorerItem";
import FileExplorerFolderIcon from "../icons/FileExplorerFolderIcon";
import FileExplorerSmallFileIcon from "../icons/FileExplorerSmallFileIcon";

interface VirtualisedRowIconProps {
  type: FileExplorerItem["type"];
  fullPath: string;
}

export default function VirtualisedRowIcon({ type, fullPath }: VirtualisedRowIconProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginLeft: "0.25rem"
      }}
    >
      {type === "file" ? (
        <FileExplorerSmallFileIcon filePath={fullPath} />
      ) : (
        <FileExplorerFolderIcon />
      )}
    </div>
  );
}
