"use client";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import { all_routes } from "../../../../routes/all_routes";
import HeaderNav from "../../../../components/header/headerNav";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useReduxHooks";
import type { RootState } from "../../../../core/redux/store";
import { setMobileSidebar } from "../../../../core/redux/sidebarSlice";
import HeaderOffcanvas from "./offcanvas/offcanvas";
import { isDarkMode as themeIsDarkMode, toggleTheme as themeToggle, onThemeChange } from "@/utils/theme";
import Link from "next/link";

const HeaderSection = () => {

  const [isScrolled, setIsScrolled] = useState(false);
  const dispatch = useAppDispatch();
  const [isDarkMode, setIsDarkMode] = useState(() => themeIsDarkMode());

  useEffect(() => {
    const unsub = onThemeChange((isDark) => setIsDarkMode(isDark));
    return unsub;
  }, []);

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
      <header className={`header header-nine top-0 ${isScrolled ? "fixed" : ""}`}>
        <div className="container">
          <nav className="navbar navbar-expand-lg header-nav">
            <div className="navbar-header">
              <Link id="mobile_btn" href="#" onClick={onMobileBtn}>
                <i className="fas fa-bars" />
              </Link>
              <Link href={all_routes.home9} className="navbar-brand logo">
                <ImageWithBasePath
                  src="assets/img/logo-dark-09.svg"
                  className="img-fluid"
                  alt="Logo"
                />
              </Link>
              <Link href={all_routes.home9} className="navbar-brand dark-logo">
                <ImageWithBasePath
                  src="assets/img/logo-dark-09.svg"
                  className="img-fluid"
                  alt="Logo"
                />
              </Link>
            </div>
            <div className="main-menu-wrapper">
              <div className="menu-header">
                <Link href={all_routes.home9} className="menu-logo">
                  <ImageWithBasePath
                    src="assets/img/logo-09.svg"
                    className="img-fluid"
                    alt="Logo"
                  />
                </Link>
                <Link href={all_routes.home9} className="navbar-brand dark-logo">
                  <ImageWithBasePath
                    src="assets/img/logo-dark-09.svg"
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
              <div className="header-items">
                {/* Item 1 */}
                <div className="about-popup-item border-0 pb-0">
                  <h3 className="title">Contact Information</h3>
                  <div className="support-item mb-3">
                    <div className="avatar avatar-lg bg-primary rounded-circle">
                      <i className="isax isax-messages-3" />
                    </div>
                    <div>
                      <p className="title">General Inquiries</p>
                      <h5 className="link">info@example.com</h5>
                    </div>
                  </div>
                  <div className="support-item">
                    <div className="avatar avatar-lg bg-primary rounded-circle">
                      <i className="isax isax-call-calling" />
                    </div>
                    <div>
                      <p className="title">Emergency Cases</p>
                      <h5 className="link">+1 24565 89856</h5>
                    </div>
                  </div>
                </div>
                {/* Item 2 */}
                <div className="about-popup-item border-0 pb-0">
                  <h3 className="title">Follow Us</h3>
                  <ul className="d-flex align-items-center gap-2 social-iyem">
                    <li>
                      <Link href="#" className="social-icon">
                        <i className="fa-brands fa-facebook" />
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="social-icon">
                        <i className="fa-brands fa-x-twitter" />
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="social-icon">
                        <i className="fa-brands fa-instagram" />
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="social-icon">
                        <i className="fa-brands fa-linkedin" />
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="header-items-button">
                  <Link href={all_routes.login} className="btn btn-primary-gradient">
                    <i className="isax isax-lock-1 me-2" />
                    Sign In
                  </Link>
                  <Link href={all_routes.register} className="btn btn-dark">
                    <i className="isax isax-user-tick4 me-2" />
                    Sign Up
                  </Link>
                </div>
              </div>
            </div>
            <ul className="nav header-navbar-rht">
            <li className="header-theme">
                  <Link
                    href="#"
                    id="dark-mode-toggle"
                    className={`theme-toggle ${!isDarkMode ? 'activate' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      themeToggle();
                    }}
                  >
                  <i className="isax isax-sun-1" />
                </Link>
                  <Link
                    href="#"
                    id="light-mode-toggle"
                    className={`theme-toggle ${isDarkMode ? 'activate' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      themeToggle();
                    }}
                  >
                  <i className="isax isax-moon" />
                </Link>
              </li>
              <li>
                <Link href={all_routes.register} className="btn btn-primary-gradient">
                  <i className="isax isax-calendar-tick5 me-2" />
                  <span>Book Appointment</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="details-btn"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#support_item"
                >
                  <i className="isax isax-menu-1" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      {/* Header End */}
      <HeaderOffcanvas />
    </>

  );
};

export default HeaderSection;
