import { createSlice, PayloadAction, createSelector } from "@reduxjs/toolkit";
import type { AppDispatch, RootState } from "../Store";
import { makeRequest } from "@/lib/request";

// --- Types ---

// Define the shape of a single user (adjust based on your actual API response)
export interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
  [key: string]: any;
}

interface UsersState {
  list: User[];
  companylist: User[]; // Assuming company list has same shape, or create Company interface
  error: string;
  statusCode: number | string;
  page: number;
  companypage: number;
  count: number;
  companycount: number;
  loading: boolean;
}

// --- Slice ---

const sliceName = "usersSlice";

const initialState: UsersState = {
  list: [],
  companylist: [],
  error: "",
  statusCode: "",
  page: 1,
  companypage: 1,
  count: 1,
  companycount: 1,
  loading: false,
};

export const usersSlice = createSlice({
  name: sliceName,
  initialState,
  reducers: {
    requestStart: (state) => {
      state.loading = true;
    },

    requestEndError: (
      state,
      action: PayloadAction<{ error: string; statusCode?: number }>,
    ) => {
      state.error = action.payload.error;
      state.statusCode = action.payload.statusCode || "";
      state.loading = false;
    },

    requestEnd: (
      state,
      action: PayloadAction<{ list: User[]; count: number }>,
    ) => {
      state.list = action.payload.list;
      state.count = action.payload.count;
      state.loading = false;
    },

    companyrequestEnd: (
      state,
      action: PayloadAction<{ list: User[]; count: number }>,
    ) => {
      state.companylist = action.payload.list;
      state.companycount = action.payload.count;
      state.loading = false;
    },

    changeUsersPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },

    changeCompanyUsersPage: (state, action: PayloadAction<number>) => {
      state.companypage = action.payload;
    },
  },
});

// RootState needs to be imported from the Store file for this to work fully
export const usersState = createSelector(
  [(state: RootState) => state.usersSlice],
  (slice) => ({
    list: slice.list,
    error: slice.error,
    page: slice.page,
    count: slice.count,
    loading: slice.loading,
    statusCode: slice.statusCode,
  }),
);

export default usersSlice.reducer;

export const fetchList =
  (
    session: any, // Replace 'any' with your Session type
    page: number = 1,
    search: string = "",
  ) =>
  async (dispatch: AppDispatch) => {
    dispatch(usersSlice.actions.requestStart());

    const { data, error, status } = await makeRequest<{
      users: User[];
      total_pages: number;
    }>(
      `/apiUrl?page=${page}${search ? "&search=" + search : ""}`,
      null,
      { next: { tags: ["users"] } },
      true,
      session?.token,
    );

    if (error) {
      dispatch(
        usersSlice.actions.requestEndError({
          error: error,
          statusCode: status,
        }),
      );
    } else {
      dispatch(
        usersSlice.actions.requestEnd({
          list: data?.users || [],
          count: data?.total_pages || 1,
        }),
      );
    }
  };

export const changePage = (page: number) => async (dispatch: AppDispatch) => {
  dispatch(usersSlice.actions.changeUsersPage(page));
};
