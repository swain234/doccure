import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";


const FooterSection = () => {
  return (
    <>
      {/* Footer */}
      <footer className="footer-three">
        {/* Footer Top */}
        <div className="footer-top">
          <div className="container">
            {/* start row */}
            <div className="row">
              <div className="col-md-6">
                <div className="footer-title">
                  <h2 className="section-title">
                    Looking for Professional <br /> Dentist for{" "}
                    <span>Consultation</span>
                  </h2>
                  <div className="more-btn">
                    <Link href="#" className="btn btn-primary theme-2-btn">
                      <span>
                        Get Started
                        <span className="icon">
                          <i className="isax isax-arrow-up-34" />
                        </span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                {/* start row */}
                <div className="row footer-row-top">
                  {/* Menu 1 */}
                  <div className="col-lg-6 col-sm-6">
                    <div className="footer-widget footer-menu">
                      <h3 className="footer-title">
                        <i className="fa-solid fa-circle" />
                        Company
                      </h3>
                      <ul>
                        <li>
                          <Link href={all_routes.aboutUs}>About</Link>
                        </li>
                        <li>
                          <Link href={all_routes.contactUs}>Contact Us</Link>
                        </li>
                        <li>
                          <Link href={all_routes.hospitals}>Hospitals</Link>
                        </li>
                        <li>
                          <Link href={all_routes.speciality}>Specialities</Link>
                        </li>
                        <li>
                          <Link href={all_routes.clinics}>Clinics</Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                  {/* Menu 2 */}
                  <div className="col-lg-6 col-sm-6">
                    <div className="footer-widget footer-menu">
                      <h3 className="footer-title">
                        <i className="fa-solid fa-circle" />
                        For Patients
                      </h3>
                      <ul>
                        <li>
                          <Link href="#">Braces &amp; Aligners</Link>
                        </li>
                        <li>
                          <Link href="#">Cosmetic Dentistry</Link>
                        </li>
                        <li>
                          <Link href="#">Root Canal Specialist</Link>
                        </li>
                        <li>
                          <Link href="#">Teeth Cleaning &amp; Care</Link>
                        </li>
                        <li>
                          <Link href="#">General Dentistry</Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                {/* end row */}
              </div>
            </div>
            {/* end row */}
          </div>
        </div>
        {/* /Footer Top */}
        {/* Services Section */}
        <section
          className="slider-section slider-section-three position-relative aos"
          data-aos="fade-up"
        >
          <div
            className="horizontal-slide slide-three d-flex"
            data-direction="left"
            data-speed="slow"
          >
            <div className="slide-list d-flex gap-4">
              <div className="services-slide">
                <h2>
                  Dental Clinic{" "}
                  <ImageWithBasePath
                    src="assets/img/icons/footer-icon-1.svg"
                    alt=""
                    className="img-fluid img-1"
                  />{" "}
                </h2>
              </div>
              <div className="services-slide">
                <h2>
                  Dental Clinic{" "}
                  <ImageWithBasePath
                    src="assets/img/icons/footer-icon-2.svg"
                    alt=""
                    className="img-fluid img-1"
                  />{" "}
                </h2>
              </div>
              <div className="services-slide">
                <h2>
                  Dental Clinic{" "}
                  <ImageWithBasePath
                    src="assets/img/icons/footer-icon-1.svg"
                    alt=""
                    className="img-fluid img-1"
                  />
                </h2>
              </div>
              <div className="services-slide">
                <h2>
                  Dental Clinic{" "}
                  <ImageWithBasePath
                    src="assets/img/icons/footer-icon-2.svg"
                    alt=""
                    className="img-fluid img-1"
                  />
                </h2>
              </div>
              <div className="services-slide">
                <h2>
                  Dental Clinic{" "}
                  <ImageWithBasePath
                    src="assets/img/icons/footer-icon-1.svg"
                    alt=""
                    className="img-fluid img-1"
                  />
                </h2>
              </div>
              <div className="services-slide">
                <h2>
                  Dental Clinic{" "}
                  <ImageWithBasePath
                    src="assets/img/icons/footer-icon-2.svg"
                    alt=""
                    className="img-fluid img-1"
                  />
                </h2>
              </div>
            </div>
          </div>
        </section>
        {/* /Services Section */}
        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="container">
            {/* Copyright */}
            <div className="copyright">
              <div className="row justify-content-center">
                <div className="col-sm-6 col-lg-6">
                  <div className="copyright-text">
                    <p className="mb-0">© 2025 Doccure. All rights reserved.</p>
                  </div>
                </div>
                <div className="col-sm-6 col-lg-6">
                  <div className="social-icon">
                    <Link href="#">
                      <i className="fa-brands fa-facebook" />
                    </Link>
                    <Link href="#">
                      <i className="fa-brands fa-x-twitter" />
                    </Link>
                    <Link href="#">
                      <i className="fa-brands fa-instagram" />
                    </Link>
                    <Link href="#">
                      <i className="fa-brands fa-linkedin" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {/* /Copyright */}
          </div>
        </div>
        {/* /Footer Bottom */}
        <ImageWithBasePath
          src="assets/img/bg/footer-element-1.png"
          alt="element"
          className="img-fluid img-1"
        />
        <ImageWithBasePath
          src="assets/img/bg/footer-bg-1.png"
          alt="element"
          className="img-fluid img-2"
        />
      </footer>
      {/* /Footer */}
    </>
  );
};

export default FooterSection;
