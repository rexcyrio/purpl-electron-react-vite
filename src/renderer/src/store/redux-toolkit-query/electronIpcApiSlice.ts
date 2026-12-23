import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import createNewFolderQueryFn from "./createNewFolderQueryFn";
import getDirectoryContentsQueryFn from "./getDirectoryContentsQueryFn";
import getLargeIconQueryFn from "./getLargeIconQueryFn";
import getListOfDrivesQueryFn from "./getListOfDrivesQueryFn";
import getSmallIconQueryFn from "./getSmallIconQueryFn";
import getStartingDirectoryQueryFn from "./getStartingDirectoryQueryFn";
import openFileExplorerQueryFn from "./openFileExplorerQueryFn";
import quitAppQueryFn from "./quitAppQueryFn";

export const electronIpcApi = createApi({
  reducerPath: "electronIpcApi",
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    createNewFolder: builder.query({
      queryFn: createNewFolderQueryFn
    }),
    getDirectoryContents: builder.query({
      queryFn: getDirectoryContentsQueryFn
    }),
    getLargeIcon: builder.query({
      queryFn: getLargeIconQueryFn
    }),
    getListOfDrives: builder.query({
      queryFn: getListOfDrivesQueryFn
    }),
    getSmallIcon: builder.query({
      queryFn: getSmallIconQueryFn
    }),
    getStartingDirectory: builder.query({
      queryFn: getStartingDirectoryQueryFn
    }),
    openFileExplorer: builder.query({
      queryFn: openFileExplorerQueryFn
    }),
    quitApp: builder.query({
      queryFn: quitAppQueryFn
    })
  })
});

export const {
  useGetDirectoryContentsQuery,
  useLazyGetDirectoryContentsQuery,
  useGetLargeIconQuery,
  useGetListOfDrivesQuery,
  useGetSmallIconQuery,
  useGetStartingDirectoryQuery,
  useLazyCreateNewFolderQuery,
  useLazyOpenFileExplorerQuery
} = electronIpcApi;
