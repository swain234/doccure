"use client";

import { Provider } from "react-redux";
import { ReactNode, useMemo } from "react";
import { getOrCreateStore } from "./store";

export function ReduxProvider({ children }: { children: ReactNode }) {
  // Use useMemo to ensure store is created only once
  // This works correctly in both SSR and client-side rendering
  // During SSR, a new store is created each time (which is fine)
  // On client, the same store instance is reused
  const store = useMemo(() => {
    return getOrCreateStore();
  }, []);

  // Always provide a valid store to the Provider
  // This ensures Redux context is never null
  return <Provider store={store}>{children}</Provider>;
}
