import { useAppSelector } from "@renderer/store/hooks";
import type * as CSS from "csstype";
import { useMemo } from "react";
import { type RowComponentProps } from "react-window";
import { Purpl } from "src/preload/types";
import FolderArrowRight from "../icons/FolderArrowRight";
import { isActiveAncestorRow, isActiveRow } from "./service/FileExplorerService";
import VirtualisedRowDisplayName from "./VirtualisedRowDisplayName";
import VirtualisedRowIcon from "./VirtualisedRowIcon";

export default function VirtualisedRow({
  ariaAttributes,
  index,
  files,
  columnIndex,
  isActiveColumn,
  style
}: RowComponentProps<{
  files: Purpl.File[];
  columnIndex: number;
  isActiveColumn: boolean;
}>) {
  const self = files[index];
  const fileExplorerActiveFullPath = useAppSelector((state) => state.fileExplorerActiveFullPath);

  const isActive = useMemo(
    () => isActiveRow(self, fileExplorerActiveFullPath, columnIndex, isActiveColumn),
    [columnIndex, fileExplorerActiveFullPath, isActiveColumn, self]
  );

  const isActiveAncestor = useMemo(
    () => isActiveAncestorRow(self, fileExplorerActiveFullPath, columnIndex, isActiveColumn),
    [columnIndex, fileExplorerActiveFullPath, isActiveColumn, self]
  );

  return (
    <div
      title={self.longName}
      style={{
        ...style,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: getBackgroundColour(isActive, isActiveAncestor)
      }}
      {...ariaAttributes}
    >
      <div
        style={{
          width: "calc(100% - 1.75rem)",
          display: "flex",
          alignItems: "center"
          // opacity: isDragging ? 0.4 : 1
        }}
      >
        {self.fullPath !== undefined && (
          <VirtualisedRowIcon isDirectory={self.isDirectory} fullPath={self.fullPath} />
        )}
        <VirtualisedRowDisplayName displayName={self.longName} isActive={isActive} />
      </div>
      {self.isDirectory && <FolderArrowRight />}
    </div>
  );

  /*
  const dispatch = useAppDispatch();
  const virtualisedRowRef = useRef<HTMLDivElement | null>(null);

  const self = useAppSelector((state) => selectFileExplorerItem(state, columnIndex, rowIndex));

  const isActive = useAppSelector((state) => self === selectActiveFileExplorerItemIfAny(state));

  const isSelected = useAppSelector(
    (state) => self === selectSelectedFileExplorerItemInColumnIfAny(state, columnIndex)
  );

  const handleDragStart = useCallback(
    (event: DragEvent) => {
      event.preventDefault();
      window.api.startDrag(self.fullPath);
    },
    [self.fullPath]
  );

  useEffect(() => {
    if (virtualisedRowRef.current === null) {
      return;
    }

    virtualisedRowRef.current.addEventListener("dragstart", handleDragStart);

    const ref = virtualisedRowRef.current;
    return () => ref.removeEventListener("dragstart", handleDragStart);
  }, [handleDragStart]);

  // const [{ isDragging }, drag, dragPreview] = useDrag(
  //   () => ({
  //     type: "virtualisedRow",
  //     item: () => {
  //       window.api.send("ondragstart", "C:\\Users\\Stefan Lee\\Downloads");
  //       dispatch(setIsDragging(true));
  //       return { columnIndex, rowIndex, isSelected };
  //     },
  //     options: { dropEffect: "move" },
  //     end: (item, monitor) => {
  //       dispatch(setIsDragging(false));
  //     },
  //     canDrag: (monitor): boolean => {
  //       return columnIndex > 0;
  //     },
  //     collect: (monitor) => ({
  //       isDragging: monitor.isDragging()
  //     })
  //   }),
  //   [dispatch, columnIndex, rowIndex, isSelected]
  // );

  // function virtualisedRowRef_fn(refElement) {
  //   if (refElement === null) {
  //     return;
  //   }

  //   refElement.addEventListener("click", () => {
  //     dispatch(navigateTo(columnIndex, rowIndex));
  //   });

  //   // drag(refElement)
  // }

  // ==========================================================================

  // ==========================================================================

  // function dropHandler(ev) {
  //   console.log("File(s) dropped");

  //   // Prevent default behavior (Prevent file from being opened)
  //   ev.preventDefault();

  //   if (ev.dataTransfer.items) {
  //     // Use DataTransferItemList interface to access the file(s)
  //     [...ev.dataTransfer.items].forEach((item, i) => {
  //       // If dropped items aren't files, reject them
  //       if (item.kind === "file") {
  //         const file = item.getAsFile();
  //         console.log(`… file[${i}].name = ${file.name}`);
  //       }
  //     });
  //   } else {
  //     // Use DataTransfer interface to access the file(s)
  //     [...ev.dataTransfer.files].forEach((file, i) => {
  //       console.log(`… file[${i}].name = ${file.name}`);
  //     });
  //   }
  // }

  const handleClick = useCallback(() => {
    dispatch(navigateTo(columnIndex, rowIndex));
  }, [dispatch, columnIndex, rowIndex]);
  */

  return (
    <div
      draggable="true"
      // onDrop={dropHandler}
      onClick={handleClick}
      title={self.displayName}
      ref={virtualisedRowRef}
      style={{
        ...style,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: getBackgroundColour(isActive, isSelected)
      }}
    >
      <div
        style={{
          width: "calc(100% - 1.75rem)",
          display: "flex",
          alignItems: "center"
          // opacity: isDragging ? 0.4 : 1
        }}
      >
        <VirtualisedRowIcon type={self.type} fullPath={self.fullPath} />
        <VirtualisedRowDisplayName displayName={self.displayName} isActive={isActive} />
      </div>

      {self.type === "folder" && <FolderArrowRight />}
    </div>
  );
}

function getBackgroundColour(
  isActive: boolean,
  isActiveAncestor: boolean
): CSS.Property.BackgroundColor {
  if (isActive) {
    return "#0068d9";
  }

  if (isActiveAncestor) {
    return "#dcdcdc";
  } else {
    return "transparent";
  }
}
