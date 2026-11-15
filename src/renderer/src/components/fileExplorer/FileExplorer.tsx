import { useRef } from "react";
import ScrollableColumnDivWrapper from "./ScrollableColumnDivWrapper";
import SideScroller from "./SideScroller";
import { generateIncrementalFullPathsWithListOfDrivesSentinel } from "./service/FileExplorerService";

interface FileExplorerProps {
  startingDirectory: string;
}

export default function FileExplorer({ startingDirectory }: FileExplorerProps) {
  const fileExplorerRef = useRef<HTMLDivElement | null>(null);

  const incrementalFullPathsWithListOfDrivesSentinel =
    generateIncrementalFullPathsWithListOfDrivesSentinel(startingDirectory);

  /*
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowUp":
          event.preventDefault();
          dispatch(upArrow());
          break;

        case "ArrowDown":
          event.preventDefault();
          dispatch(downArrow());
          break;

        case "ArrowLeft":
          event.preventDefault();
          dispatch(leftArrow());
          break;

        case "ArrowRight":
          event.preventDefault();
          dispatch(rightArrow());
          break;

        default:
          break;
      }
    },
    [dispatch]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);
 */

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
        {incrementalFullPathsWithListOfDrivesSentinel.map((each) => (
          <ScrollableColumnDivWrapper
            key={each}
            incrementalFullPathWithListOfDrivesSentinel={each}
          />
        ))}
      </div>

      <SideScroller fileExplorerRef={fileExplorerRef} side="left" />
      <SideScroller fileExplorerRef={fileExplorerRef} side="right" />
    </div>
  );
}
