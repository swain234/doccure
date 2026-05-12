"use client";
import { configureStore } from '@reduxjs/toolkit';
import sidebarSlice from './sidebarSlice';
import themeReducer from './themeSlice';

// Create store function - pure function that creates a new store
const makeStore = () => {
  return configureStore({
    reducer: {
      sidebar: sidebarSlice,
      theme: themeReducer,
    },
    // Ensure middleware is properly configured for SSR
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          // Ignore these action types during SSR
          ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
        },
      }),
  });
};

// Store instance for client-side (singleton pattern)
let clientStore: ReturnType<typeof makeStore> | undefined;

// Initialize store - creates a new store for SSR, reuses singleton for client
export const initializeStore = (): ReturnType<typeof makeStore> => {
  // During SSR, always return a fresh store instance
  // This ensures each SSR render has its own store
  if (typeof window === 'undefined') {
    return makeStore();
  }
  
  // On client side, use singleton pattern to reuse the same store
  if (!clientStore) {
    clientStore = makeStore();
  }
  
  return clientStore;
};

// Get or create store (for use in Provider)
export const getOrCreateStore = (): ReturnType<typeof makeStore> => {
  return initializeStore();
};

// Types for RootState and AppDispatch
type Store = ReturnType<typeof makeStore>;
export type RootState = ReturnType<Store['getState']>;
export type AppDispatch = Store['dispatch'];

// Export the initialize function as default for backward compatibility
export default initializeStore;
