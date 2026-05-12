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
    <div className="main-header">
      <div className="header-topbar header-topbar-seven">
        <div className="container">
          <div className="topbar-info">
            <div className="header-info">
              <p>
                <i className="isax isax-clock me-1" />
                Monday - Friday : 8:30 AM to 6:30 PM
              </p>
              <p>
                <i className="isax isax-call me-1" />
                +1 80001 54569
              </p>
            </div>
            <ul>
              <li className="drop-header">
                <div className="dropdown dropdown-country">
                  <Link href="#" data-bs-toggle="dropdown" aria-expanded="false">
                    ENG
                  </Link>
                  <ul className="dropdown-menu p-2 mt-2">
                    <li>
                      <Link
                        className="dropdown-item rounded d-flex align-items-center"
                        href="#"
                      >
                        <ImageWithBasePath
                          src="assets/img/flags/us-flag.svg"
                          className="me-2"
                          alt="flag"
                        />
                        ENG
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item rounded d-flex align-items-center"
                        href="#"
                      >
                        <ImageWithBasePath
                          src="assets/img/flags/arab-flag.svg"
                          className="me-2"
                          alt="flag"
                        />
                        ARA
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item rounded d-flex align-items-center"
                        href="#"
                      >
                        <ImageWithBasePath
                          src="assets/img/flags/france-flag.svg"
                          className="me-2"
                          alt="flag"
                        />
                        FRA
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {/* Header */}
      <header className={`header header-seven home-menu-seven ${isScrolled ? "fixed" : ""}`}>
        <div className="container">
          <nav className="navbar navbar-expand-lg header-nav">
            <div className="navbar-header">
              <Link id="mobile_btn" href="#" onClick={onMobileBtn}>
                <i className="fa-solid fa-bars" />
              </Link>
              <Link href={all_routes.home7} className="navbar-brand logo">
                <ImageWithBasePath
                  src="assets/img/logo-white-02.svg"
                  className="img-fluid white-logo"
                  alt="Logo"
                />
                <ImageWithBasePath
                  src="assets/img/logo-07.svg"
                  className="img-fluid normal-logo"
                  alt="Logo"
                />
              </Link>
            </div>
            <div className="main-menu-wrapper">
              <div className="menu-header">
                <Link href={all_routes.home7} className="menu-logo">
                  <ImageWithBasePath
                    src="assets/img/logo-07.svg"
                    className="img-fluid"
                    alt="Logo"
                  />
                </Link>
                <Link id="menu_close" className="menu-close" href="#" onClick={onMenuClose}>
                  <i className="fas fa-times" />
                </Link>
              </div>
              <HeaderNav />
            </div>
            <ul className="nav header-navbar-rht">
              <li>
                <Link
                  href="#"
                  className="search-btn"
                  tabIndex={-1}
                  data-bs-toggle="offcanvas"
                  data-bs-target="#search_popup"
                  aria-controls="search_popup"
                >
                  <i className="isax isax-search-normal-1" />
                </Link>
              </li>
              <li>
                <Link href={all_routes.booking} className="btn btn-primary theme-7-btn">
                  <span>Book Appointment</span>
                  <span className="icon">
                    <i className="isax isax-arrow-right-3" />
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="details-btn"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#support_item"
                >
                  <i className="isax isax-menu" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      {/* Header End */}
    </div>
  );
};

export default HeaderSection;
