import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const FooterSection = () => {
  return (
    <>
      {/* Footer */}
      <footer className="footer-seven">
        <div className="footer-top">
          <div className="container">
            <div className="row g-4">
              <div className="col-xl-3 col-lg-3 col-md-6">
                <div className="footer-widget footer-about">
                  <div className="footer-logo">
                    <Link href={all_routes.home7}>
                      <ImageWithBasePath
                        src="assets/img/logo-07.svg"
                        alt="logo"
                        className="img-fluid"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-lg-3 col-md-6">
                <div className="footer-widget footer-contact">
                  <h5 className="footer-title">Doccure - USA</h5>
                  <p>1250 Sunset Boulevard, Los Angeles, CA 90026, USA</p>
                </div>
              </div>
              <div className="col-xl-3 col-lg-3 col-md-6">
                <div className="footer-widget footer-contact">
                  <h5 className="footer-title">Doccure - Canada</h5>
                  <p>123 King Street West, Toronto, ON M5H 1A1, Canada</p>
                </div>
              </div>
              <div className="col-xl-3 col-lg-3 col-md-6">
                <div className="footer-widget footer-contact">
                  <h5 className="footer-title">Contact Info</h5>
                  <p>+1 89320 43454, +1 32365 54157</p>
                  <p>info@example.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-middle">
          <div className="container">
            <div className="footer-links">
              <ul className="footer-menu">
                <li>
                  <Link href={all_routes.home7}>Home</Link>
                </li>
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
              <div className="social-icon">
                <ul>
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
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <div className="copyright">
              <div className="copyright-text">© 2025 Doccure</div>
            </div>
          </div>
        </div>
      </footer>
      {/* Footer End */}
    </>
  );
};

export default FooterSection;
