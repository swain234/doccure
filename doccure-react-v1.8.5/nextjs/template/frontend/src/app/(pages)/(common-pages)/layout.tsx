"use client";

// Prevent static generation for this layout
export const dynamic = 'force-dynamic';

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useReduxHooks";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { useBootstrapTooltips } from "@/hooks/useBootstrapTooltips";
import { useMobileSidebarOverlay } from "@/hooks/useMobileSidebarOverlay";
import ThemeToggle from "@/components/theme-toggle/themeToggle";
import {
  isDarkMode as themeIsDarkMode,
  toggleTheme as themeToggle,
  onThemeChange,
} from "@/utils/theme";
import useCustomCursor from "@/components/custom-cursor/useCustomCursor";
import {
  resetMobileSidebar,
  setMobileSidebar,
} from "@/core/redux/sidebarSlice";
import CustomFooter from "@/components/custom-footer/customFooter";
import CustomOffcanvas from "@/components/custom-offcanvas/customOffcanvas";
import CommonHeader from "@/components/common-header/commonHeader";
import { RootState } from "@/core/redux/store";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname() ?? "";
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
  const { mobileSidebar } = useAppSelector((state: RootState) => state.sidebar);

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




  
  return (
    <>
      <div className="main-wrapper">
        <CommonHeader />
        {children}
        <CustomFooter />
        <CustomOffcanvas />
        <ThemeToggle isDarkMode={isDarkMode} onToggle={toggleTheme} />
      </div>

      <div className={`sidebar-overlay${mobileSidebar ? " opened" : ""}`} />

      {/* Custom Cursor */}
      <div className="mouse-cursor cursor-outer" />
      <div className="mouse-cursor cursor-inner" />
    </>
  );
};

export default CommonLayout;
