"use client";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import { all_routes } from "../../../../routes/all_routes";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/useReduxHooks";
import type { RootState } from "../../../../core/redux/store";
import { setMobileSidebar } from "../../../../core/redux/sidebarSlice";
import HeaderOffcanvas from "./offcanvas/offcanvas";
import HeaderNav from "@/components/header/headerNav";
import Link from "next/link";

const HeaderSection = () => {

  const [isScrolled, setIsScrolled] = useState(false);
  const dispatch = useAppDispatch();

  const menuOpened = useAppSelector((state: RootState) => {
    const s = state.sidebar as any;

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
      <header className={`header header-thirteen home-menu ${isScrolled ? "fixed" : ""}`}>
        <div className="container-fluid">
          <nav className="navbar navbar-expand-lg header-nav">
            <div className="navbar-header">
              <Link id="mobile_btn" href="#" onClick={onMobileBtn}>
                <i className="fa-solid fa-bars" />
              </Link>
              <Link href={all_routes.home13} className="navbar-brand logo">
                <ImageWithBasePath
                  src="assets/img/logo-13.svg"
                  className="img-fluid normal-logo"
                  alt="Logo"
                />
              </Link>
              <div className="location-dropdown">
                <p>
                  <i className="isax isax-location me-1" />
                  Select Location
                </p>
                <select>
                  <option>New York</option>
                  <option>Chicago</option>
                  <option>San Diego</option>
                  <option>Dallas</option>
                  <option>Miami</option>
                </select>
              </div>
            </div>
            <div className="main-menu-wrapper">
              <div className="menu-header">
                <Link href={all_routes.home13} className="menu-logo">
                  <ImageWithBasePath
                    src="assets/img/logo-13.svg"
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
              <div className="search-item">
                <div className="home-icon">
                  <Link href={all_routes.home}>
                    <i className="isax isax-home-2" />
                  </Link>
                </div>
                <div className="header-search">
                  <select>
                    <option>All Catgeories</option>
                    <option>Liver Care</option>
                    <option>Dental Care</option>
                    <option>Orthopedic</option>
                    <option>Kidney Care</option>
                    <option>Cardiac Care</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Search Medecine, Phramacy"
                    className="form-control"
                  />
                  <button className="search-icon btn btn-primary">
                    <i className="isax isax-search-normal-1" />
                  </button>
                </div>
              </div>
            </div>
            <ul className="nav header-navbar-rht">
              <li>
                <Link href={all_routes.cart} className="header-icon">
                  <i className="isax isax-shopping-cart" />
                  <span className="badge" />
                </Link>
              </li>
              <li>
                <Link href="#" className="header-icon">
                  <i className="isax isax-heart" />
                  <span className="badge" />
                </Link>
              </li>
              <li>
                <Link href={all_routes.pharmacyRegister} className="header-icon">
                  <i className="isax isax-user" />
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#pharmacy_menu"
                  className="btn-primary menu-toggle"
                >
                  <i className="isax isax-menu-1" />
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      {/* /Header */}
      <HeaderOffcanvas />
    </>
  );
};

export default HeaderSection;
