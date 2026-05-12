"use client";
import HeaderNav from "@/components/header/headerNav";
import ImageWithBasePath from "@/components/image-with-base-path";
import { setMobileSidebar } from "@/core/redux/sidebarSlice";
import type { RootState } from "@/core/redux/store";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useReduxHooks";


const HeaderSection = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const dispatch = useAppDispatch();
  const menuOpened = useAppSelector((state: RootState) => {
    const s = state.sidebar as any;
    // try known/possible property names, fallback to false
    return (s.menuOpened ?? s.mobileSidebar ?? s.isOpen ?? false) as boolean;
  });
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (menuOpened) document.body.classList.add("menu-opned");
    else document.body.classList.remove("menu-opned");
  }, [menuOpened]);

  const onMobileBtn = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(setMobileSidebar(!menuOpened));
  };

  const onMenuClose = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(setMobileSidebar(false));
  };
  // ...existing code...
  return (
    <>
      {/* Header */}
      <header
        className={`header header-ten home-menu-11 ${
          isScrolled ? "fixed pharmacy-header" : ""
        }`}
      >
        <div className="container">
          <nav className="navbar navbar-expand-lg header-nav">
            <div className="navbar-header">
              <Link id="mobile_btn" href="#" onClick={onMobileBtn}>
                <i className="fa-solid fa-bars" />
              </Link>
              <Link href={all_routes.home10} className="navbar-brand logo">
                <ImageWithBasePath
                  src="assets/img/logo-white-02.svg"
                  className="img-fluid white-logo"
                  alt="Logo"
                />
                <ImageWithBasePath
                  src="assets/img/logo-10.svg"
                  className="img-fluid normal-logo"
                  alt="Logo"
                />
              </Link>
            </div>
            <div className="main-menu-wrapper">
              <div className="menu-header">
                <Link href={all_routes.home10} className="menu-logo">
                  <ImageWithBasePath
                    src="assets/img/logo-10.svg"
                    className="img-fluid"
                    alt="Logo"
                  />
                </Link>
                <Link
                  id="menu_close"
                  className="menu-close"
                  href="#"
                  onClick={onMenuClose}
                >
                  <i className="fas fa-times" />
                </Link>
              </div>
              <HeaderNav />
            </div>
            <ul className="nav header-navbar-rht">
              <li>
                <Link href={all_routes.booking} className="btn btn-secondary">
                  <i className="isax isax-calendar-edit" />
                  <span>Book Consultaion</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      {/* /Header */}
    </>
  );
};

export default HeaderSection;
