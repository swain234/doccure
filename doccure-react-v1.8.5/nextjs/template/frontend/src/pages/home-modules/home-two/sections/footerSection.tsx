
import Link from "next/link"
import ImageWithBasePath from "../../../../components/image-with-base-path"
import { all_routes } from "../../../../routes/all_routes"


const FooterSection = () => {
  return (
   <>
  {/* Footer */}
  <footer className="footer-two">
    {/* Footer Top */}
    <div className="footer-top">
      <div className="container">
        <div className="row g-4">
          <div className="col-xl-4 col-lg-3 col-md-6">
            {/* Footer Widget */}
            <div className="footer-widget footer-about">
              <div className="footer-logo">
                <ImageWithBasePath src="assets/img/logo-02.svg" alt="logo" />
              </div>
              <div className="footer-about-content">
                <p>
                  We are a dedicated Eye Care and Vision Health Center committed
                  to providing advanced, Diagnostic Treatments.
                </p>
                <div className="social-icon">
                  <ul>
                    <li>
                      <Link href="#">FB</Link>
                    </li>
                    <li>
                      <Link href="#">TW</Link>
                    </li>
                    <li>
                      <Link href="#">LN</Link>
                    </li>
                    <li>
                      <Link href="#">YT</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Footer Widget End */}
          </div>
          <div className="col-lg-2 col-md-6">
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
            {/* Footer Widget End */}
          </div>
          <div className="col-xl-2 col-lg-3 col-md-6">
            {/* Footer Widget */}
            <div className="footer-widget footer-contact">
              <h5 className="footer-title">Need help?</h5>
              <div className="contact-info">
                <span>Visit Our Clinic</span>
                <p>1250 Sunset Boulevard</p>
              </div>
              <div className="contact-info">
                <span>General Inquiries</span>
                <p>
                  <Link href="mailto:info@example.com">info@example.com</Link>
                </p>
              </div>
              <div className="contact-info">
                <span>Call us on</span>
                <p>
                  <Link href="tel:5456564578">+1 54565 64578</Link>
                </p>
              </div>
            </div>
            {/* Footer Widget End */}
          </div>
          <div className="col-lg-4 col-md-6">
            {/* Footer Widget */}
            <div className="footer-widget">
              <h5 className="footer-title">Keep in touch with us</h5>
              <div className="footer-subscribe">
                <p>
                  Subscribe our newsletter to get the latest news and updates
                  From Doccure !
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
            {/* Footer Widget End */}
          </div>
        </div>
      </div>
      <ImageWithBasePath
        src="assets/img/bg/footer-bg-06.png"
        alt="bg"
        className="footer-bg-01"
      />
      <ImageWithBasePath
        src="assets/img/bg/footer-bg-07.png"
        alt="bg"
        className="footer-bg-02"
      />
    </div>
    {/* /Footer Top */}
    {/* Footer Bottom */}
    <div className="footer-bottom">
      <div className="container">
        {/* Copyright */}
        <div className="copyright">
          <div className="copyright-text">
            <p className="mb-0">
              Copyright © 2025 Doccure. All Rights Reserved
            </p>
          </div>
          <div className="copyright-menu">
            <ul>
              <li>
                <Link href="#">Legal Notice</Link>
              </li>
              <li>
                <Link href={all_routes.privacyPolicy}>Privacy Policy</Link>
              </li>
              <li>
                <Link href="#">Refund Policy</Link>
              </li>
            </ul>
          </div>
        </div>
        {/* Copyright End */}
      </div>
    </div>
    {/* Footer Bottom End */}
  </footer>
  {/* Footer End */}
</>

  )
}

export default FooterSection