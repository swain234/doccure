import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";


const FooterSection = () => {
  return (
    <>
      {/* Footer */}
      <footer className="footer-five">
        {/* Footer Top */}
        <div className="footer-top">
          <div className="container">
            <div className="row g-4">
              <div className="col-xl-3 col-lg-3 col-md-6">
                {/* Footer Widget */}
                <div className="footer-widget footer-about">
                  <div className="footer-logo">
                    <ImageWithBasePath
                      src="assets/img/logo-white-05.svg"
                      alt="logo"
                    />
                  </div>
                  <div className="footer-about-content">
                    <ul className="social-icon">
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-facebook" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-x-twitter" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-instagram" />
                        </Link>
                      </li>
                      <li>
                        <Link href="#">
                          <i className="fa-brands fa-linkedin" />
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
                {/* /Footer Widget */}
              </div>
              <div className="col-lg-2 col-md-6">
                {/* Footer Widget */}
                <div className="footer-widget divide-line">
                  <h5 className="footer-title">Company</h5>
                  <ul className="footer-menu">
                    <li>
                      <Link href={all_routes.aboutUs}>About</Link>
                    </li>
                    <li>
                      <Link href={all_routes.clinics}>Clinics</Link>
                    </li>
                    <li>
                      <Link href={all_routes.hospitals}>Hospitals</Link>
                    </li>
                    <li>
                      <Link href={all_routes.speciality}>Specialities</Link>
                    </li>
                    <li>
                      <Link href={all_routes.contactUs}>Contact Us</Link>
                    </li>
                  </ul>
                </div>
                {/* /Footer Widget */}
              </div>
              <div className="col-xl-3 col-lg-3 col-md-6">
                {/* Footer Widget */}
                <div className="footer-widget footer-contact divide-line">
                  <h5 className="footer-title">Contact</h5>
                  <div className="contact-info">
                    <span className="title">Call / E-mail</span>
                    <p className="mb-1">
                      <Link href="tel:5456564578">+1 54565 64578</Link>
                    </p>
                    <p>
                      <Link href="mailto:info@example.com">info@example.com</Link>
                    </p>
                  </div>
                  <div className="contact-info mb-0">
                    <span className="title">Our Address</span>
                    <p>8432 Mante Highway, Aminaport, USA</p>
                  </div>
                </div>
                {/* /Footer Widget */}
              </div>
              <div className="col-lg-4 col-md-6">
                {/* Footer Widget */}
                <div className="footer-widget">
                  <h5 className="footer-title">Subscribe Newsletter's</h5>
                  <div className="footer-subscribe">
                    <p>
                      Expert insights, health tips, and important updates to
                      help you breathe easier, hear clearly
                    </p>
                    <div className="subscribe-input">
                      <form action="#">
                        <input
                          type="email"
                          className="form-control"
                          placeholder="Enter Email Address"
                        />
                        <button
                          type="submit"
                          className="btn-icon btn btn-primary-gradient"
                        >
                          <i className="isax isax-arrow-right-1" />
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
                {/* /Footer Widget */}
              </div>
            </div>
          </div>
        </div>
        {/* /Footer Top */}
        {/* Services Section */}
        <div
          className="horizontal-slide slide-five d-flex"
          data-direction="left"
          data-speed="slow"
        >
          <div className="slide-list d-flex gap-4">
            <div className="services-slide">
              <h2>Modern ENT Center </h2>
            </div>
            <div className="services-slide">
              <h2>Better Everyday Health </h2>
            </div>
            <div className="services-slide">
              <h2>Advanced ENT Care </h2>
            </div>
            <div className="services-slide">
              <h2>Modern ENT Center</h2>
            </div>
            <div className="services-slide">
              <h2>Better Everyday Health</h2>
            </div>
            <div className="services-slide">
              <h2>Advanced ENT Care</h2>
            </div>
          </div>
        </div>
        {/* /Services Section */}
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="container">
            {/* Copyright */}
            <div className="copyright text-center">
              <div className="copyright-text">
                <p className="mb-0">
                  Copyright © 2025 Doccure. All Rights Reserved
                </p>
              </div>
            </div>
            {/* /Copyright */}
          </div>
        </div>
        {/* /Footer Bottom */}
        <ImageWithBasePath
          src="assets/img/icons/star-icon.png"
          alt="star-icon"
          className="img-fluid element-1 star-5"
        />
        <ImageWithBasePath
          src="assets/img/icons/star-icon.png"
          alt="star-icon"
          className="img-fluid element-2 star-5"
        />
      </footer>
      {/* /Footer */}
    </>
  );
};

export default FooterSection;
