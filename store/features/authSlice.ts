"use client";

import { createSlice } from "@reduxjs/toolkit";
import { AuthUser } from "@/lib/types";

type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  hydrated: boolean;
  profileModalOpen: boolean;
};

const initialState: AuthState = {
  user: null,
  accessToken: null,
  hydrated: false,
  profileModalOpen: false
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthenticatedUser(state, action: { payload: { user: AuthUser | null; accessToken?: string | null } }) {
      state.user = action.payload.user;
      if (action.payload.accessToken !== undefined) {
        state.accessToken = action.payload.accessToken;
      }
      state.hydrated = true;
    },
    clearAuthenticatedUser(state) {
      state.user = null;
      state.accessToken = null;
      state.hydrated = true;
      state.profileModalOpen = false;
    },
    setProfileModalOpen(state, action: { payload: boolean }) {
      state.profileModalOpen = action.payload;
    }
  }
});

export const { setAuthenticatedUser, clearAuthenticatedUser, setProfileModalOpen } = authSlice.actions;
export const authReducer = authSlice.reducer;
