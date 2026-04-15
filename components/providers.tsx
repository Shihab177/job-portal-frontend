"use client";

import { ReactNode, useRef } from "react";
import { Provider } from "react-redux";
import { AuthBootstrap } from "@/components/auth/auth-bootstrap";
import { ProfileModal } from "@/components/auth/profile-modal";
import { ToastViewport } from "@/components/ui/toast-viewport";
import { AppStore, makeStore } from "@/store";

export function Providers({ children }: { children: ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return (
    <Provider store={storeRef.current}>
      <AuthBootstrap />
      {children}
      <ToastViewport />
      <ProfileModal />
    </Provider>
  );
}
