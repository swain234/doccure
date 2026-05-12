"use client";
import { AppDispatch, RootState } from '@/core/redux/store';
import { useDispatch, useSelector, ReactReduxContext } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import { useContext } from 'react';

// Helper to get default state for SSR fallback
const getDefaultState = (): RootState => {
  return {
    sidebar: {
      mobileSidebar: false,
      miniSidebar: false,
      expandMenu: false,
      hiddenLayout: false,
    },
    theme: {
      themeSettings: {
        "data-bs-theme": "light",
        "data-sidebar": "light",
        "data-color": "primary",
        "data-topbar": "white",
        "data-layout": "default",
        "data-size": "default",
        "data-width": "fluid",
        "data-sidebarbg": "none",
        dir: "ltr",
      },
    },
  } as RootState;
};

// Helper to check if Redux context is available
const useReduxContextSafe = () => {
  try {
    return useContext(ReactReduxContext);
  } catch {
    return null;
  }
};

// SSR-safe wrapper for useDispatch
export const useAppDispatch = (): AppDispatch => {
  // Check if context is available first
  const context = useReduxContextSafe();
  
  // Always call useDispatch - React hooks must be called unconditionally
  // But we'll handle the error if context is null
  try {
    const dispatch = useDispatch<AppDispatch>();
    return dispatch;
  } catch (error) {
    // If context is null (during SSR), return a no-op dispatch
    if (!context || typeof window === 'undefined') {
      return ((() => {}) as unknown) as AppDispatch;
    }
    throw error;
  }
};

// SSR-safe wrapper for useSelector
// This matches the TypedUseSelectorHook signature
export const useAppSelector: TypedUseSelectorHook<RootState> = <TSelected>(
  selector: (state: RootState) => TSelected
): TSelected => {
  // Check if context is available first
  const context = useReduxContextSafe();
  
  // Always call useSelector - React hooks must be called unconditionally
  try {
    return useSelector(selector);
  } catch (error) {
    // If context is null (during SSR), return default state
    if (!context || typeof window === 'undefined') {
      return selector(getDefaultState());
    }
    // On client side, re-throw the error
    throw error;
  }
};
