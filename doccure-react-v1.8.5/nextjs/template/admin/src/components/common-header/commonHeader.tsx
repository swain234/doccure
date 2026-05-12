"use client";
import ImageWithBasePath from "../image-with-base-path";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/core/redux/store";
import { setMobileSidebar, setMiniSidebar, setExpandMenu } from "@/core/redux/sidebarSlice";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const CommonHeader = () => {

  const dispatch = useDispatch();
  // sidebar states
  const mobileSidebar = useSelector((state: RootState) => state.sidebar.mobileSidebar);
  const miniSidebar = useSelector((state: RootState) => state.sidebar.miniSidebar);

  // Ensure the legacy body class is never added; remove if present
  useEffect(() => {
    try {
      document.body.classList.remove("menu-opned");
    } catch (err) {
      // noop in non-browser environments
    }
  }, []);

  // Keep `.main-wrapper`'s `slide-nav` in sync with the redux state.
  useEffect(() => {
    try {
      const mainWrap = document.querySelector(".main-wrapper");
      if (!mainWrap) return;
      if (mobileSidebar) mainWrap.classList.add("slide-nav");
      else mainWrap.classList.remove("slide-nav");
    } catch (err) {
      // noop in non-browser environments
    }
  }, [mobileSidebar]);

  // Keep `mini-sidebar` on the body in sync with redux miniSidebar
  useEffect(() => {
    try {
      if (miniSidebar) document.body.classList.add("mini-sidebar");
      else document.body.classList.remove("mini-sidebar");
    } catch (err) {
      // noop
    }
  }, [miniSidebar]);

  const onMobileBtn = (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      document.body.classList.remove("menu-opned");
    } catch (err) {
      // noop
    }
    dispatch(setMobileSidebar(!mobileSidebar));
  };

  // Toggle mini sidebar (adds/removes `mini-sidebar` on the body)
  const onToggleMini = (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      // toggle via redux; keep body class in sync via effect
      dispatch(setMiniSidebar(!miniSidebar));
      if (miniSidebar) {
        // closing mini sidebar should also collapse expanded menu
        dispatch(setExpandMenu(false));
      }
    } catch (err) {
      // noop
    }
  };

 
  // ...existing code...
  return (
    <>
      {/* Header */}
      <div className="header">
        {/* Logo */}
        <div className="header-left">
          <Link href={all_routes.adminDashboard} className="logo">
            <ImageWithBasePath src="assets/img/logo.png" alt="Logo" />
          </Link>
          <Link href={all_routes.adminDashboard} className="logo logo-small">
            <ImageWithBasePath
              src="assets/img/logo-small.png"
              alt="Logo"
              width={30}
              height={30}
            />
          </Link>
        </div>
        {/* /Logo */}
        <Link href="javascript:void(0);" id="toggle_btn" onClick={onToggleMini}>
          <i className="fe fe-text-align-left" />
        </Link>
        <div className="top-nav-search">
          <form>
            <input
              type="text"
              className="form-control"
              placeholder="Search here"
            />
            <button className="btn" type="submit">
              <i className="fa fa-search" />
            </button>
          </form>
        </div>
        {/* Mobile Menu Toggle */}
        <Link href="#" className="mobile_btn" id="mobile_btn" onClick={onMobileBtn}>
          <i className="fa fa-bars" />
        </Link>
        {/* /Mobile Menu Toggle */}
        {/* Header Right Menu */}
        <ul className="nav user-menu">
          {/* Notifications */}
          <li className="nav-item dropdown noti-dropdown">
            <Link
              href="#"
              className="dropdown-toggle nav-link"
              data-bs-toggle="dropdown"
            >
              <i className="fe fe-bell" />{" "}
              <span className="badge rounded-pill">3</span>
            </Link>
            <div className="dropdown-menu notifications">
              <div className="topnav-dropdown-header">
                <span className="notification-title">Notifications</span>
                <Link href="javascript:void(0)" className="clear-noti">
                  {" "}
                  Clear All{" "}
                </Link>
              </div>
              <div className="noti-content">
                <ul className="notification-list">
                  <li className="notification-message">
                    <Link href="#">
                      <div className="notify-block d-flex">
                        <span className="avatar avatar-sm flex-shrink-0">
                          <ImageWithBasePath
                            className="avatar-img rounded-circle"
                            alt="User Image"
                            src="assets/img/doctors/doctor-thumb-01.jpg"
                          />
                        </span>
                        <div className="media-body flex-grow-1">
                          <p className="noti-details">
                            <span className="noti-title">Dr. Ruby Perrin</span>{" "}
                            Schedule{" "}
                            <span className="noti-title">her appointment</span>
                          </p>
                          <p className="noti-time">
                            <span className="notification-time">
                              4 mins ago
                            </span>
                          </p>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li className="notification-message">
                    <Link href="#">
                      <div className="notify-block d-flex">
                        <span className="avatar avatar-sm flex-shrink-0">
                          <ImageWithBasePath
                            className="avatar-img rounded-circle"
                            alt="User Image"
                            src="assets/img/patients/patient1.jpg"
                          />
                        </span>
                        <div className="media-body flex-grow-1">
                          <p className="noti-details">
                            <span className="noti-title">Charlene Reed</span>{" "}
                            has booked her appointment to{" "}
                            <span className="noti-title">Dr. Ruby Perrin</span>
                          </p>
                          <p className="noti-time">
                            <span className="notification-time">
                              6 mins ago
                            </span>
                          </p>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li className="notification-message">
                    <Link href="#">
                      <div className="notify-block d-flex">
                        <span className="avatar avatar-sm flex-shrink-0">
                          <ImageWithBasePath
                            className="avatar-img rounded-circle"
                            alt="User Image"
                            src="assets/img/patients/patient2.jpg"
                          />
                        </span>
                        <div className="media-body flex-grow-1">
                          <p className="noti-details">
                            <span className="noti-title">Travis Trimble</span>{" "}
                            sent a amount of $210 for his{" "}
                            <span className="noti-title">appointment</span>
                          </p>
                          <p className="noti-time">
                            <span className="notification-time">
                              8 mins ago
                            </span>
                          </p>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li className="notification-message">
                    <Link href="#">
                      <div className="notify-block d-flex">
                        <span className="avatar avatar-sm flex-shrink-0">
                          <ImageWithBasePath
                            className="avatar-img rounded-circle"
                            alt="User Image"
                            src="assets/img/patients/patient3.jpg"
                          />
                        </span>
                        <div className="media-body flex-grow-1">
                          <p className="noti-details">
                            <span className="noti-title">Carl Kelly</span> send
                            a message{" "}
                            <span className="noti-title"> to his doctor</span>
                          </p>
                          <p className="noti-time">
                            <span className="notification-time">
                              12 mins ago
                            </span>
                          </p>
                        </div>
                      </div>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="topnav-dropdown-footer">
                <Link href="#">View all Notifications</Link>
              </div>
            </div>
          </li>
          {/* /Notifications */}
          {/* User Menu */}
          <li className="nav-item dropdown has-arrow">
            <Link
              href="#"
              className="dropdown-toggle nav-link"
              data-bs-toggle="dropdown"
            >
              <span className="user-img">
                <ImageWithBasePath
                  className="rounded-circle"
                  src="assets/img/profiles/avatar-01.jpg"
                  width={31}
                  alt="Ryan Taylor"
                />
              </span>
            </Link>
            <div className="dropdown-menu">
              <div className="user-header">
                <div className="avatar avatar-sm">
                  <ImageWithBasePath
                    src="assets/img/profiles/avatar-01.jpg"
                    alt="User Image"
                    className="avatar-img rounded-circle"
                  />
                </div>
                <div className="user-text">
                  <h6>Ryan Taylor</h6>
                  <p className="text-muted mb-0">Administrator</p>
                </div>
              </div>
              <Link className="dropdown-item" href={all_routes.adminProfile}>
                My Profile
              </Link>
              <Link className="dropdown-item" href={all_routes.adminSettings}>
                Settings
              </Link>
              <Link className="dropdown-item" href={all_routes.adminLogin}>
                Logout
              </Link>
            </div>
          </li>
          {/* /User Menu */}
        </ul>
        {/* /Header Right Menu */}
      </div>
      {/* /Header */}
    </>
  );
};

export default CommonHeader;
