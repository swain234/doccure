import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const FooterSection = () => {
  return (
<>
  {/* Footer */}
  <footer className="footer-six footer">
    {/* Footer Top */}
    <div className="footer-top">
      <div className="container">
        <div className="row g-4">
          <div className="col-xl-5 col-lg-4 col-md-4">
            {/* Footer Widget */}
            <div className="footer-widget footer-about">
              <div className="footer-logo">
                <ImageWithBasePath src="assets/img/logo-06.svg" alt="logo" />
              </div>
              <p className="description">
                We’re a trusted veterinary clinic dedicated to keeping
                <span className="d-block"> your pets healthy and happy.</span>{" "}
              </p>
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
          <div className="col-xl-2 col-lg-4 col-md-4">
            {/* Footer Widget */}
            <div className="footer-widget">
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
          <div className="col-xl-3 col-lg-4 col-md-4">
            {/* Footer Widget */}
            <div className="footer-widget">
              <h5 className="footer-title">Veterinary Services</h5>
              <ul className="footer-menu">
                <li>
                  <Link href={all_routes.aboutUs}>Pet Health Checkups</Link>
                </li>
                <li>
                  <Link href={all_routes.clinics}>Vaccinations &amp; Preventions</Link>
                </li>
                <li>
                  <Link href={all_routes.hospitals}>Surgery &amp; Orthopedics</Link>
                </li>
                <li>
                  <Link href={all_routes.speciality}>Dental Care for Pets</Link>
                </li>
                <li>
                  <Link href={all_routes.contactUs}>Emergency &amp; Critical Care</Link>
                </li>
              </ul>
            </div>
            {/* /Footer Widget */}
          </div>
        </div>
      </div>
      <ImageWithBasePath
        src="assets/img/bg/footer-img-1.png"
        alt="footer-img-1"
        className="img-fluid footer-img-1"
      />
      <ImageWithBasePath
        src="assets/img/icons/banner-icon-6.png"
        alt="banner-icon"
        className="img-fluid icon-one"
      />
      <ImageWithBasePath
        src="assets/img/icons/foot-prints-4.png"
        alt="banner-icon"
        className="img-fluid icon-two"
      />
    </div>
    {/* /Footer Top */}
    {/* Footer Bottom */}
    <div className="footer-bottom">
      <div className="container">
        {/* Copyright */}
        <div className="copyright">
          <div className="row justify-content-center g-4">
            <div className="col-lg-6">
              <div className="copyright-text">
                <p className="mb-0">
                  Copyright © 2025 Doccure. All Rights Reserved
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="footer-links">
                <Link href={all_routes.termsAndCondition}>Terms &amp; Conditions</Link>
                <span>/</span>
                <Link href={all_routes.privacyPolicy}>Privacy Policy</Link>
              </div>
            </div>
          </div>
        </div>
        {/* /Copyright */}
      </div>
    </div>
    {/* /Footer Bottom */}
  </footer>
  {/* /Footer */}
</>

  )
}

export default FooterSection