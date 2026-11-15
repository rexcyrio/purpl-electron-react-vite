interface VirtualisedRowDisplayNameProps {
  displayName: string;
  isActive: boolean;
}

export default function VirtualisedRowDisplayName({
  displayName,
  isActive
}: VirtualisedRowDisplayNameProps) {
  return (
    <span
      className="overflow-ellipsis"
      style={{
        cursor: "default",
        marginLeft: "0.25rem",
        color: isActive ? "white" : "black"
      }}
    >
      {displayName}
    </span>
  );
}
