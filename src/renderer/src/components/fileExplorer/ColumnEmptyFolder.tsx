import { useAppDispatch } from "@renderer/store/hooks";
import { navigateTo } from "@renderer/store/slices/fileExplorerItemsSlice";
import { useCallback } from "react";

interface ColumnEmptyFolderProps {
  columnIndex: number;
}

export default function ColumnEmptyFolder({ columnIndex }: ColumnEmptyFolderProps) {
  const dispatch = useAppDispatch();

  const handleClick = useCallback(() => {
    dispatch(navigateTo(columnIndex, -1));
  }, [dispatch, columnIndex]);

  return (
    <div
      onClick={handleClick}
      style={{
        height: "100%",
        overflowY: "scroll"
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontStyle: "italic",
          color: "grey",
          cursor: "default"
        }}
      >
        This folder is empty
      </div>
    </div>
  );
}
