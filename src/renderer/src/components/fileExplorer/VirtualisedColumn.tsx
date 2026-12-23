import { useLazyGetDirectoryContentsQuery } from "@renderer/store/redux-toolkit-query/electronIpcApiSlice";
import { openErrorSnackbarWithAlertText } from "@renderer/store/slices/errorSnackbarSlice";
import { setFileExplorerActiveFullPath } from "@renderer/store/slices/fileExplorerActiveFullPathSlice";
import { AssertionError } from "@renderer/utilities/assertion";
import React, { useCallback, useEffect, useMemo } from "react";
import { List } from "react-window";
import { Purpl } from "src/preload/types";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import VirtualisedRow from "./VirtualisedRow";
import {
  getActiveItemInColumn,
  getNewActiveFullPathAfterArrowDown,
  getNewActiveFullPathAfterArrowLeft,
  getNewActiveFullPathAfterArrowRight,
  getNewActiveFullPathAfterArrowUp,
  isActiveColumn
} from "./service/FileExplorerService";

const rem = 16;
const VIRTUALISED_ROW_PADDING = 5;

const emptyResult = {};
const MemoisedReactWindowList = React.memo(List);

interface VirtualisedColumnProps {
  files: Purpl.File[];
  columnIndex: number;
}

export default function VirtualisedColumn({ files, columnIndex }: VirtualisedColumnProps) {
  const dispatch = useAppDispatch();
  const fileExplorerActiveFullPath = useAppSelector((state) => state.fileExplorerActiveFullPath);

  const [trigger] = useLazyGetDirectoryContentsQuery({
    selectFromResult: () => emptyResult
  });

  const mappingFilenameToZeroBasedIndex = useMemo(() => {
    const mapping: Record<string, number> = {};

    for (const [index, file] of files.entries()) {
      mapping[file.longName] = index;
    }

    return mapping;
  }, [files]);

  const isActiveColumnValue = useMemo(
    () => isActiveColumn(fileExplorerActiveFullPath, columnIndex),
    [columnIndex, fileExplorerActiveFullPath]
  );

  const handleArrowUp = useCallback(() => {
    const newActiveFullPath = getNewActiveFullPathAfterArrowUp(
      files,
      fileExplorerActiveFullPath,
      mappingFilenameToZeroBasedIndex
    );
    dispatch(setFileExplorerActiveFullPath(newActiveFullPath));
  }, [dispatch, fileExplorerActiveFullPath, files, mappingFilenameToZeroBasedIndex]);

  const handleArrowDown = useCallback(() => {
    const newActiveFullPath = getNewActiveFullPathAfterArrowDown(
      files,
      fileExplorerActiveFullPath,
      mappingFilenameToZeroBasedIndex
    );
    dispatch(setFileExplorerActiveFullPath(newActiveFullPath));
  }, [dispatch, fileExplorerActiveFullPath, files, mappingFilenameToZeroBasedIndex]);

  const handleArrowLeft = useCallback(() => {
    const newActiveFullPath = getNewActiveFullPathAfterArrowLeft(fileExplorerActiveFullPath);
    dispatch(setFileExplorerActiveFullPath(newActiveFullPath));
  }, [dispatch, fileExplorerActiveFullPath]);

  const handleArrowRight = useCallback(async () => {
    const item = getActiveItemInColumn(
      files,
      fileExplorerActiveFullPath,
      mappingFilenameToZeroBasedIndex
    );

    if (!item.isDirectory) {
      // do nothing
      return;
    }

    try {
      const previewColumn = await trigger(
        {
          folderPath: fileExplorerActiveFullPath,
          isSortByFoldersFirst: true
        },
        true // preferCacheValue: true
      ).unwrap();

      if (previewColumn === undefined) {
        throw new AssertionError();
      }

      const newActiveFullPath = getNewActiveFullPathAfterArrowRight(
        fileExplorerActiveFullPath,
        previewColumn
      );
      dispatch(setFileExplorerActiveFullPath(newActiveFullPath));
    } catch (error) {
      console.error(error);
      dispatch(openErrorSnackbarWithAlertText(String(error)));
    }
  }, [dispatch, fileExplorerActiveFullPath, files, mappingFilenameToZeroBasedIndex, trigger]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowUp":
          event.preventDefault();
          handleArrowUp();
          break;

        case "ArrowDown":
          event.preventDefault();
          handleArrowDown();
          break;

        case "ArrowLeft":
          event.preventDefault();
          handleArrowLeft();
          break;

        case "ArrowRight":
          event.preventDefault();
          handleArrowRight();
          break;

        default:
          break;
      }
    },
    [handleArrowDown, handleArrowLeft, handleArrowRight, handleArrowUp]
  );

  useEffect(() => {
    if (isActiveColumnValue) {
      // only 1 active column handles the arrow key navigation

      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }

    // empty function to suppress typescript warnings
    return () => {};
  }, [handleKeyDown, isActiveColumnValue]);

  const rowProps = useMemo(
    () => ({
      files,
      columnIndex,
      isActiveColumn: isActiveColumnValue
    }),
    [columnIndex, files, isActiveColumnValue]
  );

  return (
    <MemoisedReactWindowList
      rowComponent={VirtualisedRow}
      rowCount={files.length}
      rowHeight={25}
      rowProps={rowProps}
    />
  );

  /*
  const fixedSizeListRef = useRef<FixedSizeList | null>(null);

  const column = useAppSelector((state) => selectColumn(state, columnIndex));

  const activeColumnIndex = useAppSelector(selectActiveColumnIndex);

  const selectedRowIndex = useAppSelector((state) =>
    selectRowIndexElseNegativeOne(state, columnIndex)
  );

  const scrollSelectedItemIntoView = useCallback(() => {
    if (fixedSizeListRef.current === null) {
      return;
    }

    if (selectedRowIndex > -1) {
      fixedSizeListRef.current.scrollToItem(selectedRowIndex);
    }
  }, [selectedRowIndex]);

  // scroll selected items into view on first load only
  useEffect(() => {
    setTimeout(scrollSelectedItemIntoView, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // [1] when the user navigates up to the parent folder (i.e., active column
  // changes), the parent folder should be scrolled into view
  // [2] when the user presses up / down (i.e., active row changes), the newly
  // active item should be scrolled into view
  useEffect(() => {
    if (activeColumnIndex === columnIndex) {
      scrollSelectedItemIntoView();
    }
  }, [scrollSelectedItemIntoView, activeColumnIndex, columnIndex]);

  if (column.length === 0) {
    return <ColumnEmptyFolder columnIndex={columnIndex} />;
  } else if (
    isFirstFileExplorerItemInColumnEqualTo(column, SPECIAL_FILE_EXPLORER_ITEM_FILE_DETAILS)
  ) {
    return <ColumnFileInfo />;
  } else if (isFirstFileExplorerItemInColumnEqualTo(column, SPECIAL_FILE_EXPLORER_ITEM_BLANK)) {
    return <ColumnBlank columnIndex={columnIndex} />;
  } else if (isFirstFileExplorerItemInColumnEqualTo(column, SPECIAL_FILE_EXPLORER_ITEM_LOADING)) {
    return <ColumnLoading />;
  } else {
    return (
      <AutoSizer>
        {(props): JSX.Element => (
          <FixedSizeList
            ref={fixedSizeListRef}
            style={{
              overflowY: "scroll"
            }}
            // eslint-disable-next-line react/prop-types
            height={props.height as number}
            // eslint-disable-next-line react/prop-types
            width={props.width as number}
            itemCount={column.length}
            itemData={columnIndex}
            itemSize={rem + 2 * VIRTUALISED_ROW_PADDING}
            itemKey={(index_rowIndex, data_columnIndex): React.Key => {
              const fileExplorerItem = column[index_rowIndex];
              return fileExplorerItem.displayName;
            }}
          >
            {VirtualisedRow}
          </FixedSizeList>
        )}
      </AutoSizer>
    );
  }
  */
}
