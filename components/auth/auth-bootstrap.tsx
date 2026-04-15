"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useGetCurrentUserQuery } from "@/store/api/jobPortalApi";
import { clearAuthenticatedUser, setAuthenticatedUser } from "@/store/features/authSlice";

export function AuthBootstrap() {
  const dispatch = useAppDispatch();
  const hydrated = useAppSelector((state) => state.auth.hydrated);
  const { data, isSuccess, isError } = useGetCurrentUserQuery();

  useEffect(() => {
    if (isSuccess && data) {
      dispatch(setAuthenticatedUser({ user: data }));
    }
  }, [data, dispatch, isSuccess]);

  useEffect(() => {
    if (isError && !hydrated) {
      dispatch(clearAuthenticatedUser());
    }
  }, [dispatch, hydrated, isError]);

  return null;
}
