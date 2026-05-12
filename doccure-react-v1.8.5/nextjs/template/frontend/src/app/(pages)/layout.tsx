"use client";

// Prevent static generation for this layout
export const dynamic = 'force-dynamic';

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useReduxHooks";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { useBootstrapTooltips } from "@/hooks/useBootstrapTooltips";
import { useMobileSidebarOverlay } from "@/hooks/useMobileSidebarOverlay";
import ScrollToTop from "@/components/scroll-to-top/ScrollToTop";
import ThemeToggle from "@/components/theme-toggle/themeToggle";
import {
  isDarkMode as themeIsDarkMode,
  toggleTheme as themeToggle,
  onThemeChange,
} from "@/utils/theme";
import useCustomCursor from "@/components/custom-cursor/useCustomCursor";
import { all_routes } from "@/routes/all_routes";
import { resetMobileSidebar, setMobileSidebar } from "@/core/redux/sidebarSlice";
import { RootState } from "@/core/redux/store";


const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname()??'';
  const dispatch = useAppDispatch();
  const mainWrapperRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  /** ---------------- Theme State ---------------- */
  const [isDarkMode, setIsDarkMode] = useState(() => themeIsDarkMode());

  useEffect(() => {
    const unsub = onThemeChange(setIsDarkMode);
    return unsub;
  }, []);

  const toggleTheme = () => themeToggle();

  /** ---------------- Sidebar ---------------- */
  const { mobileSidebar } = useAppSelector(
    (state: RootState) => state.sidebar
  );

  const isLayoutFullwidth = pathname === "/layout-fullwidth";

  useMobileSidebarOverlay({
    mobileSidebar,
    isLayoutFullwidth,
    isMobile,
    containerRef: mainWrapperRef,
    onClose: () => dispatch(setMobileSidebar(false)),
  });

  useEffect(() => {
    dispatch(resetMobileSidebar());
  }, [pathname, dispatch]);

  /** ---------------- Tooltips ---------------- */
  useBootstrapTooltips([pathname]);

  /** ---------------- Custom Cursor ---------------- */
  useCustomCursor();

  /** ---------------- Route-based Theme Classes ---------------- */
  useEffect(() => {
    const body = document.body;

    // Remove old theme-* classes
    body.classList.forEach((cls) => {
      if (/^theme-\d+$/.test(cls)) body.classList.remove(cls);
    });

    const themeMap: Record<string, string> = {
      [all_routes.home2]: "theme-1",
      [all_routes.home3]: "theme-2",
      [all_routes.home4]: "theme-3",
      [all_routes.home5]: "theme-4",
      [all_routes.home6]: "theme-5",
      [all_routes.home7]: "theme-6",
      [all_routes.home8]: "theme-7",
      [all_routes.home9]: "theme-8",
      [all_routes.home10]: "theme-9",
      [all_routes.home11]: "theme-10",
      [all_routes.home12]: "theme-11",
      [all_routes.home13]: "theme-12",
    };

    if (themeMap[pathname]) {
      body.classList.add(themeMap[pathname]);
    }
  }, [pathname]);

  /** ---------------- UI Conditions ---------------- */
  const hideThemeToggleRoutes = [
    all_routes.home3,
    all_routes.home4,
    all_routes.home9,
    all_routes.home11,
  ];

  const hideScrollToTopRoutes = [
    all_routes.home4,
    all_routes.home9,
    all_routes.home12,
  ];

  const hideThemeToggle = hideThemeToggleRoutes.includes(pathname);

  /** ---------------- Wrapper Classes ---------------- */
  const wrapperClass =
    pathname === all_routes.home3
      ? "home-three"
      : pathname === all_routes.home8
      ? "home-eight"
      : pathname === all_routes.home9
      ? "home-nine"
      : pathname === all_routes.home12
      ? "home-twelve"
      : pathname === all_routes.home13
      ? "home-thirteen"
      : "";

  return (
    <>
      <div
        ref={mainWrapperRef}
        className={`main-wrapper ${wrapperClass}`}
      >
        {!hideThemeToggle && (
          <div className="header-theme header-theme-two">
            <ThemeToggle isDarkMode={isDarkMode} onToggle={toggleTheme} />
          </div>
        )}

        {children}
      </div>

      <div className={`sidebar-overlay${mobileSidebar ? " opened" : ""}`} />

      {!hideScrollToTopRoutes.includes(pathname) && <ScrollToTop />}

      {/* Custom Cursor */}
      <div className="mouse-cursor cursor-outer" />
      <div className="mouse-cursor cursor-inner" />
    </>
  );
};

export default MainLayout;
