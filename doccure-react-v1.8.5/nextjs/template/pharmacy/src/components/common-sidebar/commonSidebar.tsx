"use client";
import React, { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useReduxHooks";
import { setMobileSidebar, setExpandMenu } from "@/core/redux/sidebarSlice";
import { usePathname } from "next/navigation";
import { sidebarData } from "@/core/data/json/sidebarData";
import Link from "next/link";
import { useExpandMenu } from "@/hooks/useExpandMenu";
import { useSidebarClasses } from "@/hooks/useSidebarClasses";

const Sidebar: React.FC = () => {
  const location = usePathname();
  const currentPath = location;
  const dispatch = useAppDispatch();
  const { miniSidebar, expandMenu, mobileSidebar } = useAppSelector(
    (state) => state.sidebar
  );

  const isLayoutFullwidth = usePathname() === "/layout-fullwidth";

  const sidebarClasses = useSidebarClasses({
    miniSidebar,
    dataLayout: miniSidebar ? "mini" : "",
    dataSize: "",
    expandMenu,
    mobileSidebar,
    dir: "ltr",
    isLayoutFullwidth,
  });

  // Handle expand menu functionality
  useExpandMenu();

  // Track which submenus are open (store paths of parent items)
  const [openSubmenus, setOpenSubmenus] = useState<string[]>([]);

  const toggleSubmenu = (parentTitle: string) => {
    setOpenSubmenus((prev) =>
      prev.includes(parentTitle)
        ? prev.filter((t) => t !== parentTitle)
        : [...prev, parentTitle]
    );
  };

  // Optional: auto-open submenu if a child is active
  useEffect(() => {
    sidebarData.forEach((item) => {
      if (item.children) {
        const hasActiveChild = item.children.some(
          (child) => child.path === currentPath
        );
        if (hasActiveChild && !openSubmenus.includes(item.title)) {
          setOpenSubmenus((prev) => [...prev, item.title]);
        }
      }
    });
  }, [currentPath]);

  const renderMenuItem = (item: any, depth = 0) => {
    if (item.isTitle) {
      return (
        <li key={item.title} className="menu-title">
          <span>{item.title}</span>
        </li>
      );
    }

    const hasChildren = !!item.children?.length;
    const isActive = item.path === currentPath;
    const isSubmenuOpen = openSubmenus.includes(item.title);

    if (hasChildren) {
      return (
        <li key={item.title} className="submenu">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              toggleSubmenu(item.title);
            }}
            className={isSubmenuOpen ? "subdrop" : ""}
          >
            {item.icon && <i className={item.icon}></i>}
            <span>{item.title}</span>
            <span className="menu-arrow"></span>
          </a>
          <ul style={{ display: isSubmenuOpen ? "block" : "none" }}>
            {item.children.map((child: any) =>
              renderMenuItem(child, depth + 1)
            )}
          </ul>
        </li>
      );
    }

    return (
      <li key={item.title} className={isActive ? "active" : ""}>
        <Link
          href={item.path || "#"}
          onClick={() => {
            // close mobile sidebar and any expanded menu on navigation
            dispatch(setMobileSidebar(false));
            dispatch(setExpandMenu(false));
          }}
        >
          {item.icon && <i className={item.icon}></i>}
          <span>{item.title}</span>
        </Link>
      </li>
    );
  };

  return (
    <div
      className={`sidebar ${
        miniSidebar ? "mini-sidebar" : ""
      } ${sidebarClasses}`}
      id="sidebar"
      onMouseEnter={() => {
        if (miniSidebar) {
          dispatch(setExpandMenu(true));
        }
      }}
      onMouseLeave={() => {
        if (miniSidebar) {
          dispatch(setExpandMenu(false));
        }
      }}
    >
      <div className="sidebar-inner slimscroll">
        <div id="sidebar-menu" className="sidebar-menu">
          <ul>{sidebarData.map((item) => renderMenuItem(item))}</ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
