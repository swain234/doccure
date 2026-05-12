import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";

import { Link } from "react-router";

const FooterSection = () => {

   const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Footer */}
      <footer className="footer-four">
        {/* Footer Top */}
        <div className="footer-top">
          <div className="container">
            <div className="row g-4">
              <div className="col-xl-4 col-lg-3 col-md-6">
                <div className="footer-widget footer-about">
                  <div className="footer-logo">
                    <Link to={all_routes.home4}>
                      <ImageWithBasePath
                        src="assets/img/logo-04.svg"
                        alt="logo"
                        className="img-fluid"
                      />
                    </Link>
                  </div>
                  <p>
                    Supporting you to keep your child healthy with easy access to
                    high-quality paediatric care.{" "}
                  </p>
                  <div className="social-icon">
                    <ul>
                      <li>
                        <Link to="#">
                          <i className="fa-brands fa-facebook" />
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <i className="fa-brands fa-x-twitter" />
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <i className="fa-brands fa-instagram" />
                        </Link>
                      </li>
                      <li>
                        <Link to="#">
                          <i className="fa-brands fa-linkedin" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-2 col-md-6">
                <div className="footer-widget">
                  <h4 className="footer-title">Company</h4>
                  <ul className="footer-menu">
                    <li>
                      <Link to={all_routes.aboutUs}>About</Link>
                    </li>
                    <li>
                      <Link to={all_routes.contactUs}>Contact Us</Link>
                    </li>
                    <li>
                      <Link to={all_routes.hospitals}>Hospitals</Link>
                    </li>
                    <li>
                      <Link to={all_routes.speciality}>Specialities</Link>
                    </li>
                    <li>
                      <Link to={all_routes.clinics}>Clinics</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-xl-2 col-lg-3 col-md-6">
                <div className="footer-widget">
                  <h4 className="footer-title">Services</h4>
                  <ul className="footer-menu">
                    <li>
                      <Link to={all_routes.search1}>Newborn &amp; Infant Care</Link>
                    </li>
                    <li>
                      <Link to={all_routes.search1}>Growth &amp; Development</Link>
                    </li>
                    <li>
                      <Link to={all_routes.search1}>Immunizations</Link>
                    </li>
                    <li>
                      <Link to={all_routes.search1}>Common Illness</Link>
                    </li>
                    <li>
                      <Link to={all_routes.search1}>Adolescent Health</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-4 col-md-6">
                <div className="footer-widget">
                  <h4 className="footer-title">Subscribe</h4>
                  <div className="footer-subscribe">
                    <p>Our conversation is just getting started</p>
                    <div className="subscribe-input">
                      <form action="#">
                        <input
                          type="email"
                          className="form-control"
                          placeholder="Enter Email Address"
                        />
                        <button
                          type="submit"
                          className="btn-icon btn btn-secondary"
                        >
                          <i className="isax isax-arrow-right-1" />
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ImageWithBasePath
            src="assets/img/bg/footer-bg-09.png"
            alt="bg"
            className="footer-bg-02"
          />
          <ImageWithBasePath
            src="assets/img/bg/footer-bg-10.png"
            alt="bg"
            className="footer-bg-03"
          />
          <ImageWithBasePath
            src="assets/img/bg/footer-bg-11.png"
            alt="bg"
            className="footer-bg-04"
          />
        </div>
        {/* Footer Top End */}
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="container">
            <div className="copyright">
              <div className="copyright-text">
                <p className="mb-0">
                  Copyright © 2025 Doccure. All Rights Reserved
                </p>
              </div>
              <div className="copyright-menu">
                <ul className="policy-menu">
                  <li>
                    <Link to={all_routes.privacyPolicy}>Privacy Policy</Link>
                  </li>
                  <li>
                    <Link to={all_routes.termsAndCondition}>Terms and Conditions</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* Footer Bottom End */}
        <ImageWithBasePath
          src="assets/img/bg/footer-bg-08.png"
          alt="bg"
          className="footer-bg-01"
        />
        {/* ScrollToTop */}
       <div
          className="progress-wrap active-progress progress-four"
          onClick={scrollToTop}
          style={{ cursor: "pointer" }}
        >
          <svg
            className="progress-circle svg-content"
            width="100%"
            height="100%"
            viewBox="-1 -1 102 102"
          >
            <path
              d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
            />
          </svg>
        </div>
        {/* ScrollToTop End */}
      </footer>
      {/* Footer End */}
    </>

  );
};

export default FooterSection;
