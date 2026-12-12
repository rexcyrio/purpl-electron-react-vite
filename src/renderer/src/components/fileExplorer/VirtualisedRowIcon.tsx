import { FileExplorerItem } from "@renderer/utilities/FileExplorerItem";
import FileExplorerFolderIcon from "../icons/FileExplorerFolderIcon";
import FileExplorerFileIconSmall from "../icons/FileExplorerFileIconSmall";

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
        <FileExplorerFileIconSmall filePath={fullPath} />
      ) : (
        <FileExplorerFolderIcon />
      )}
    </div>
  );
}
