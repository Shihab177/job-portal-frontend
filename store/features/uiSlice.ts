"use client";

import { createSlice } from "@reduxjs/toolkit";

type UIState = {
  mobileMenuOpen: boolean;
  toasts: {
    id: string;
    title: string;
    tone: "success" | "error" | "info";
  }[];
};

const initialState: UIState = {
  mobileMenuOpen: false,
  toasts: []
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setMobileMenuOpen(state, action: { payload: boolean }) {
      state.mobileMenuOpen = action.payload;
    },
    addToast(
      state,
      action: {
        payload: {
          id: string;
          title: string;
          tone: "success" | "error" | "info";
        };
      }
    ) {
      state.toasts.push(action.payload);
    },
    removeToast(state, action: { payload: string }) {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload);
    }
  }
});

export const { setMobileMenuOpen, addToast, removeToast } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
