interface FileExplorerFileIconInternalProps {
  data: string | undefined;
  filePath: string;
  style: React.CSSProperties;
}

const EMPTY_FILE_ICON_DATA_URL =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export default function FileExplorerFileIconInternal({
  data,
  filePath,
  style
}: FileExplorerFileIconInternalProps) {
  return <img src={data ?? EMPTY_FILE_ICON_DATA_URL} alt={`Icon of ${filePath}`} style={style} />;
}
