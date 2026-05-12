"use client";

import ImageWithBasePath from "@/components/image-with-base-path";
import ScrollProgressCircle from "@/components/scroll-to-top/ScrollToTop";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const FooterSection = () => {
  return (
    <>
      <footer className="footer-four">
        {/* Footer Top */}
        <div className="footer-top">
          <div className="container">
            <div className="row g-4">
              <div className="col-xl-4 col-lg-3 col-md-6">
                <div className="footer-widget footer-about">
                  <div className="footer-logo">
                    <Link href={all_routes.home4}>
                      <ImageWithBasePath
                        src="assets/img/logo-04.svg"
                        alt="logo"
                        className="img-fluid"
                      />
                    </Link>
                  </div>
                  <p>
                    Supporting you to keep your child healthy with easy access to
                    high-quality paediatric care.
                  </p>
                </div>
              </div>

              <div className="col-lg-2 col-md-6">
                <h4 className="footer-title">Company</h4>
                <ul className="footer-menu">
                  <li><Link href={all_routes.aboutUs}>About</Link></li>
                  <li><Link href={all_routes.contactUs}>Contact Us</Link></li>
                  <li><Link href={all_routes.hospitals}>Hospitals</Link></li>
                  <li><Link href={all_routes.speciality}>Specialities</Link></li>
                  <li><Link href={all_routes.clinics}>Clinics</Link></li>
                </ul>
              </div>

              <div className="col-lg-4 col-md-6">
                <h4 className="footer-title">Subscribe</h4>
                <form className="subscribe-input">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter Email Address"
                  />
                  <button className="btn btn-secondary">
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p className="mb-0">
            © 2025 Doccure. All Rights Reserved
          </p>
        </div>

        {/* Scroll Progress Circle */}
        <ScrollProgressCircle className="progress-four" />
      </footer>
    </>
  );
};

export default FooterSection;
