import FileExplorerFileIconSmall from "../icons/FileExplorerFileIconSmall";
import FileExplorerFolderIcon from "../icons/FileExplorerFolderIcon";

interface VirtualisedRowIconProps {
  isDirectory: boolean;
  fullPath: string;
}

export default function VirtualisedRowIcon({ isDirectory, fullPath }: VirtualisedRowIconProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginLeft: "0.25rem"
      }}
    >
      {isDirectory ? <FileExplorerFolderIcon /> : <FileExplorerFileIconSmall filePath={fullPath} />}
    </div>
  );
}
