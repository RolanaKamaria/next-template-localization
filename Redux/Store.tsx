import { configureStore } from "@reduxjs/toolkit";
import loaderReducer from "./Slices/loaderSlice";
import usersReducer from "./Slices/usersSlice";

export const store = configureStore({
  reducer: {
    usersSlice: usersReducer,
    loaderSlice: loaderReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
