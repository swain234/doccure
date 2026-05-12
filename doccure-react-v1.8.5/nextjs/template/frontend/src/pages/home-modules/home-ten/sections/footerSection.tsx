import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const FooterSection = () => {
  return (
   <>
  {/* Footer */}
  <footer className="footer-ten">
    <div className="container">
      <div className="footer-top">
        <div className="row g-4">
          <div className="col-xl-6 col-md-6 d-flex">
            <div className="footer-widget footer-about flex-fill">
              <div>
                <div className="footer-logo">
                  <Link href={all_routes.home10}>
                    <ImageWithBasePath
                      src="assets/img/logo-10.svg"
                      alt="logo"
                      className="img-fluid"
                    />
                  </Link>
                </div>
                <p>
                  Begin your parenthood journey with compassionate experts and
                  advanced fertility care tailored just for you.
                </p>
              </div>
              <div>
                <Link href={all_routes.booking} className="btn btn-secondary">
                  <i className="isax isax-calendar-edit me-2" />
                  Book Consultaion
                </Link>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-3 col-md-3 col-sm-6 d-flex">
            {/* Footer Widget */}
            <div className="footer-widget">
              <h5 className="footer-title">Company</h5>
              <ul className="footer-menu">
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
                  <Link href={all_routes.blogGrid}>Blogs</Link>
                </li>
              </ul>
            </div>
            {/* Footer Widget End */}
          </div>
          <div className="col-xl-3 col-lg-3 col-md-3 col-sm-6">
            {/* Footer Widget */}
            <div className="footer-widget">
              <h5 className="footer-title">Our Services</h5>
              <ul className="footer-menu">
                <li>
                  <Link href={all_routes.speciality}>Fertility Consultation</Link>
                </li>
                <li>
                  <Link href={all_routes.speciality}>IVF &amp; ICSI Treatments</Link>
                </li>
                <li>
                  <Link href={all_routes.speciality}>IUI Procedures</Link>
                </li>
                <li>
                  <Link href={all_routes.speciality}>Egg Freezing</Link>
                </li>
                <li>
                  <Link href={all_routes.speciality}>Genetic Testing</Link>
                </li>
              </ul>
            </div>
            {/* Footer Widget End */}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="copyright">
          <p className="copyright-text">
            Copyright © 2025 Doccure. All Rights Reserved
          </p>
        </div>
      </div>
    </div>
    <ImageWithBasePath src="assets/img/bg/plus-bg.png" alt="icon" className="footer-bg-01" />
    <ImageWithBasePath
      src="assets/img/bg/footer-bg-14.png"
      alt="icon"
      className="footer-bg-02"
    />
  </footer>
  {/* Footer End */}
</>

  )
}

export default FooterSection