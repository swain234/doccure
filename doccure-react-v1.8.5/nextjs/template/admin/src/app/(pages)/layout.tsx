"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useReduxHooks";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { useBootstrapTooltips } from "@/hooks/useBootstrapTooltips";
import { useMobileSidebarOverlay } from "@/hooks/useMobileSidebarOverlay";
import {
  resetMobileSidebar,
  setMobileSidebar,
  setExpandMenu,
} from "@/core/redux/sidebarSlice";
import { RootState } from "@/core/redux/store";
import CommonHeader from "@/components/common-header/commonHeader";
import Sidebar from "@/components/common-sidebar/commonSidebar";


const CustomLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname() ?? "";
  const dispatch = useAppDispatch();
  const mainWrapperRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  /** ---------------- Sidebar ---------------- */
  const { mobileSidebar } = useAppSelector((state: RootState) => state.sidebar as { mobileSidebar: boolean });

  const isLayoutFullwidth = pathname === "/layout-fullwidth";

  useMobileSidebarOverlay({
    mobileSidebar,
    isLayoutFullwidth,
    isMobile,
    containerRef: mainWrapperRef,
    onClose: () => {
      dispatch(setMobileSidebar(false));
      dispatch(setExpandMenu(false));
    },
  });

  useEffect(() => {
    dispatch(resetMobileSidebar());
    dispatch(setExpandMenu(false));
  }, [pathname, dispatch]);

  /** ---------------- Tooltips ---------------- */
  useBootstrapTooltips([pathname]);

  return (
    <>
      <div className="main-wrapper">
        <CommonHeader />
        <Sidebar />
        {children}
      </div>

      <div className={`sidebar-overlay${mobileSidebar ? " opened" : ""}`} />

      {/* Custom Cursor */}
      <div className="mouse-cursor cursor-outer" />
      <div className="mouse-cursor cursor-inner" />
    </>
  );
};

export default CustomLayout;
