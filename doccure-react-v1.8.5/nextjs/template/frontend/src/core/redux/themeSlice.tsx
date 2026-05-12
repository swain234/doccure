"use client";
import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const THEME_COOKIE_KEY = "themeSettings";

export const defaultThemeSettings = {
  "data-bs-theme": "light",
  "data-sidebar": "light",
  "data-color": "primary",
  "data-topbar": "white",
  "data-layout": "default",
  "data-size": "default",
  "data-width": "fluid",
  "data-sidebarbg": "none",
  dir: "ltr",
};

// SSR-safe cookie read
const getInitialThemeSettings = () => {
  if (typeof window === "undefined") return defaultThemeSettings;

  try {
    const stored = Cookies.get(THEME_COOKIE_KEY);
    return stored ? JSON.parse(stored) : defaultThemeSettings;
  } catch {
    return defaultThemeSettings;
  }
};

const initialState = {
  themeSettings: getInitialThemeSettings(),
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    updateTheme: (state, { payload }) => {
      if (payload === "dark" || payload === "light") {
        state.themeSettings = {
          ...state.themeSettings,
          "data-bs-theme": payload,
        };
      } else if (typeof payload === "object") {
        if (payload.dir === "rtl") {
          state.themeSettings = { ...defaultThemeSettings, dir: "rtl" };
        } else {
          state.themeSettings = { ...state.themeSettings, ...payload };
        }
      }

      if (typeof window !== "undefined") {
        Cookies.set(
          THEME_COOKIE_KEY,
          JSON.stringify(state.themeSettings),
          { expires: 365 }
        );
      }
    },

    resetTheme: (state) => {
      state.themeSettings = defaultThemeSettings;

      if (typeof window !== "undefined") {
        Cookies.remove(THEME_COOKIE_KEY);
      }
    },
  },
});

export const { updateTheme, resetTheme } = themeSlice.actions;
export default themeSlice.reducer;
