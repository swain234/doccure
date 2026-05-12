"use client";
import type { LightboxSlide } from "@/components/common-lightbox/Lightbox";
import HeaderNav from "@/components/header/headerNav";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import { useEffect, useRef, useState } from "react";
import Lightbox from "../../../../components/common-lightbox/Lightbox";
import { useAppDispatch, useAppSelector } from "@/hooks/useReduxHooks";
import type { RootState } from "@/core/redux/store";
import { setMobileSidebar } from "@/core/redux/sidebarSlice";
import {
  isDarkMode as themeIsDarkMode,
  onThemeChange,
  toggleTheme,
} from "@/utils/theme";
import CountUp from "react-countup";
import Link from "next/link";
const HeaderSection = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(() => themeIsDarkMode());
  const [isScrolled, setIsScrolled] = useState(false);
  const dispatch = useAppDispatch();
  const menuOpened = useAppSelector((state: RootState) => {
    const s = state.sidebar as any;
    // try known/possible property names, fallback to false
    return (s.menuOpened ?? s.mobileSidebar ?? s.isOpen ?? false) as boolean;
  });

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Slides can be images or videos
  const slides: LightboxSlide[] = [
    {
      type: "video",
      src: "https://www.youtube.com/MyQxnFgPgQU?si=Z9y2WdynImbFnqL2",
      alt: "About Video",
    },
  ];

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
  useEffect(() => {
    const unsub = onThemeChange((isDark) => setIsDarkMode(isDark));
    return unsub;
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // run once
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Banner Section Start */}
      <section className="hero-section-eleven">
        {/* Header */}
        <header className={`header header-eleven ${isScrolled ? "fixed" : ""}`}>
          <div className="container-fluid">
            <nav className="navbar navbar-expand-lg header-nav">
              <div className="navbar-left-header">
                <div className="navbar-header">
                  <Link id="mobile_btn" href="#" onClick={onMobileBtn}>
                    <i className="fa-solid fa-bars" />
                  </Link>
                  <Link href={all_routes.home11} className="navbar-brand logo">
                    <ImageWithBasePath
                      src="assets/img/logo-11.svg"
                      className="img-fluid"
                      alt="Logo"
                    />
                  </Link>
                </div>
                <div className="main-menu-wrapper">
                  <div className="menu-header">
                    <Link href={all_routes.home11} className="menu-logo">
                      <ImageWithBasePath
                        src="assets/img/logo-11.svg"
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
                      <Link href={all_routes.login} className="btn btn-primary">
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
              </div>
              <ul className="nav header-navbar-rht">
                <li className="header-theme">
                  <Link
                    href="#"
                    id="dark-mode-toggle"
                    className={`theme-toggle ${isDarkMode ? "activate" : ""}`}
                    onClick={(e) => {
                      e.preventDefault();
                      toggleTheme();
                    }}
                  >
                    <i className="isax isax-sun-1" />
                  </Link>
                  <Link
                    href="#"
                    id="light-mode-toggle"
                    className={`theme-toggle ${!isDarkMode ? "activate" : ""}`}
                    onClick={(e) => {
                      e.preventDefault();
                      toggleTheme();
                    }}
                  >
                    <i className="isax isax-moon" />
                  </Link>
                </li>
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
                  <Link href={all_routes.register} className="btn btn-secondary">
                    <span className="text"> Book Appointment</span>{" "}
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
                    <i className="isax isax-menu-14" />
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>
        {/* Header End */}
        <div className="container-fluid">
          {/* Banner Section Start */}
          <div className="banner-section-eleven" ref={sectionRef}>
            <div className="banner-left wow fadeInUp" data-wow-duration="1s">
              <div className="section-header">
                <h1 className="section-title">
                  WE PROVIDE ADVANCED <br />
                  <span className="text-stroke">COSMETIC </span> SURGERY <br />
                  SOLUTIONS
                  <ImageWithBasePath
                    src="assets/img/banner/banner-img-11.png"
                    alt="banner-img"
                    className="img-fluid img-1"
                  />
                </h1>
              </div>
              <div className="banner-btn-eleven">
                <Link href="#" className="btn btn-primary">
                  Search Specialist{" "}
                  <span>
                    <i className="isax isax-arrow-right-3" />
                  </span>
                </Link>
              </div>
              {/* Banner count */}
              <div className="banner-count-eleven">
                <Link
                  href="#"
                  className="banner-video"
                  data-fancybox=""
                  onClick={() => {
                    setCurrentIndex(0); // start with the video
                    setLightboxOpen(true);
                  }}
                >
                  <ImageWithBasePath
                    src="assets/img/banner/banner-img-eleven.jpg"
                    alt=""
                    className="img-fluid img-1"
                  />
                  <span className="vid-btn">
                    {" "}
                    <i className="isax isax-play5" />{" "}
                  </span>
                </Link>
                <div className="banner-count-item">
                  <div className="banner-count-number one">
                    <h2 className="number">
                      {isVisible && (
                        <CountUp className="number" end={45} duration={2} />
                      )}
                      k+
                    </h2>
                    <span>Successful Procedures</span>
                  </div>
                  <div className="banner-count-number two">
                    <h2 className="number">
                      {isVisible && (
                        <CountUp className="number" end={12} duration={2} />
                      )}
                      k+
                    </h2>
                    <span>Certified Surgeons</span>
                  </div>
                  <div className="banner-count-number three">
                    <h2 className="number">
                      {isVisible && (
                        <CountUp className="number" end={15} duration={2} />
                      )}
                      k+
                    </h2>
                    <span>Transformed Patients</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="banner-right wow fadeInUp" data-wow-duration="1s">
              <div className="banner-content">
                <h4>Natural Beauty Through Expertise</h4>
                <p>
                  Cosmetic surgery is a specialized practice focused on
                  enhancing natural beauty through safe and advanced treatments.
                </p>
              </div>
              <div className="banner-percent">
                <div className="percent-item">
                  <h5 className="percent">40%</h5>
                  <div className="percent-img">
                    <ImageWithBasePath
                      src="assets/img/banner/banner-percent-1.jpg"
                      alt="percent"
                      className="img-fluid img-1"
                    />
                  </div>
                  <h6 className="title">Body</h6>
                </div>
                <div className="percent-item">
                  <h5 className="percent">80%</h5>
                  <div className="percent-img">
                    <ImageWithBasePath
                      src="assets/img/banner/banner-percent-2.jpg"
                      alt="percent"
                      className="img-fluid img-1"
                    />
                  </div>
                  <h6 className="title">Face</h6>
                </div>
              </div>
              <div className="banner-avatar">
                <p>
                  “Our cosmetic surgery center enhances beauty with advanced
                  treatments and expert care.”
                </p>
                <div className="avatar-list-stacked avatar-group-lg">
                  <span className="avatar avatar-rounded">
                    <ImageWithBasePath
                      src="assets/img/doctors/doctor-thumb-22.jpg"
                      alt="img"
                    />
                  </span>
                  <span className="avatar avatar-rounded">
                    <ImageWithBasePath
                      src="assets/img/doctors/doctor-thumb-23.jpg"
                      alt="img"
                    />
                  </span>
                  <span className="avatar avatar-rounded">
                    <ImageWithBasePath
                      src="assets/img/doctors/doctor-thumb-24.jpg"
                      alt="img"
                    />
                  </span>
                  <span className="avatar avatar-rounded">
                    <ImageWithBasePath
                      src="assets/img/doctors/doctor-thumb-11.jpg"
                      alt="img"
                    />
                  </span>
                </div>
              </div>
              <ImageWithBasePath
                src="assets/img/banner/banner-eleven-2.png"
                alt=""
                className="img-fluid banner-eleven-2"
              />
              <ImageWithBasePath
                src="assets/img/banner/banner-eleven-3.png"
                alt=""
                className="img-fluid banner-eleven-3"
              />
            </div>
          </div>
          {/* Banner Section End */}
        </div>
        <ImageWithBasePath
          src="assets/img/banner/banner-eleven-1.png"
          alt="banner-img"
          className="img-fluid banner-eleven"
        />
      </section>
      {/* Banner Section Start */}
      {/* Lightbox */}
      <Lightbox
        images={slides}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(index) => setCurrentIndex(index)}
      />
    </>
  );
};

export default HeaderSection;
