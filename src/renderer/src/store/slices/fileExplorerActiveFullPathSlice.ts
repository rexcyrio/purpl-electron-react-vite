import { PayloadAction, createSlice } from "@reduxjs/toolkit";

const initialState = "";

export const fileExplorerActiveFullPathSlice = createSlice({
  name: "fileExplorerActiveFullPath",
  initialState,
  reducers: {
    setFileExplorerActiveFullPath: (state, action: PayloadAction<string>) => action.payload
  }
});

export const { setFileExplorerActiveFullPath } = fileExplorerActiveFullPathSlice.actions;

export default fileExplorerActiveFullPathSlice.reducer;
