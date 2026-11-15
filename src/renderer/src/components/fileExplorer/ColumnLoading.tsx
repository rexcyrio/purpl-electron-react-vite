import CircularProgress from "@mui/material/CircularProgress";

export default function ColumnLoading() {
  return (
    <div
      style={{
        height: "100%",
        overflowY: "scroll",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <CircularProgress />
    </div>
  );
}
