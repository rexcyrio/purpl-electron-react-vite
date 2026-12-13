import { useAppDispatch, useAppSelector } from "@renderer/store/hooks";
import { setFileExplorerActiveFullPath } from "@renderer/store/slices/fileExplorerActiveFullPathSlice";
import { useEffect, useMemo, useRef } from "react";
import ScrollableColumnDivWrapper from "./ScrollableColumnDivWrapper";
import SideScroller from "./SideScroller";
import { generateIncrementalFullPathsWithListOfDrivesSentinel } from "./service/FileExplorerService";

interface FileExplorerProps {
  startingDirectory: string;
}

export default function FileExplorer({ startingDirectory }: FileExplorerProps) {
  const dispatch = useAppDispatch();
  const fileExplorerRef = useRef<HTMLDivElement | null>(null);
  const fileExplorerActiveFullPath = useAppSelector((state) => state.fileExplorerActiveFullPath);

  const incrementalFullPathsWithListOfDrivesSentinel = useMemo(
    () => generateIncrementalFullPathsWithListOfDrivesSentinel(fileExplorerActiveFullPath),
    [fileExplorerActiveFullPath]
  );

  useEffect(() => {
    dispatch(setFileExplorerActiveFullPath(startingDirectory));
  }, [dispatch, startingDirectory]);

  return (
    <div
      className="file-explorer"
      style={{
        position: "relative"
      }}
    >
      <div
        ref={fileExplorerRef}
        style={{
          overflowX: "scroll",
          overflowY: "hidden",
          display: "flex",
          height: "100%"
        }}
      >
        {incrementalFullPathsWithListOfDrivesSentinel.map((each, columnIndex) => (
          <ScrollableColumnDivWrapper
            key={each}
            incrementalFullPathWithListOfDrivesSentinel={each}
            columnIndex={columnIndex}
          />
        ))}
      </div>

      <SideScroller fileExplorerRef={fileExplorerRef} side="left" />
      <SideScroller fileExplorerRef={fileExplorerRef} side="right" />
    </div>
  );
}
