import { configureStore } from "@reduxjs/toolkit";
import { electronIpcApi } from "./redux-toolkit-query/electronIpcApiSlice";
import errorSnackbarReducer from "./slices/errorSnackbarSlice";
import fileExplorerItemsReducer from "./slices/fileExplorerItemsSlice";
import isDraggingReducer from "./slices/isDraggingSlice";
import isReadyReducer from "./slices/isReadySlice";
import quickLookReducer from "./slices/quickLookSlice";
import fileExplorerActiveFullPathReducer from "./slices/fileExplorerActiveFullPathSlice";

export const store = configureStore({
  reducer: {
    // isReady: isReadyReducer,
    // isDragging: isDraggingReducer,
    // quickLook: quickLookReducer,
    errorSnackbar: errorSnackbarReducer,
    // fileExplorerItems: fileExplorerItemsReducer,
    fileExplorerActiveFullPath: fileExplorerActiveFullPathReducer,
    [electronIpcApi.reducerPath]: electronIpcApi.reducer
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(electronIpcApi.middleware)
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;

// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
