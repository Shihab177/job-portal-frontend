"use client";

import { configureStore } from "@reduxjs/toolkit";
import { jobPortalApi } from "@/store/api/jobPortalApi";
import { authReducer } from "@/store/features/authSlice";
import { uiReducer } from "@/store/features/uiSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      [jobPortalApi.reducerPath]: jobPortalApi.reducer,
      auth: authReducer,
      ui: uiReducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(jobPortalApi.middleware)
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
