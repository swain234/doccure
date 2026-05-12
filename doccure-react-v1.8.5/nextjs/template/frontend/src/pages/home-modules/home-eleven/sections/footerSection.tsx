import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link"


const FooterSection = () => {
  return (
    <>
  {/* Footer Section Start */}
  <footer className="footer-eleven footer">
    {/* Footer Top */}
    <div className="footer-top">
      <div className="container">
        {/* start row*/}
        <div className="row g-md-5 g-4">
          <div className="col-xl-6 col-lg-6 col-md-12">
            {/* Footer Widget */}
            <div className="footer-widget footer-about">
              <h2 className="title-main">
                ENHANCE BEAUTY, BOOST CONFIDENCE, START TODAY!
              </h2>
              <div className="subscribe-input">
                <form action="#">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter Email Address"
                  />
                  <button type="submit" className="btn-icon btn btn-secondary">
                    <i className="isax isax-arrow-right-1" />
                  </button>
                </form>
              </div>
            </div>
            {/* Footer Widget End */}
          </div>
          <div className="col-xl-3 col-lg-3 col-sm-6">
            {/* Footer Widget */}
            <div className="footer-widget">
              <h3 className="footer-title">Company</h3>
              <ul className="footer-menu">
                <li>
                  <Link href="#">About</Link>
                </li>
                <li>
                  <Link href="#">Contact Us</Link>
                </li>
                <li>
                  <Link href="#">Hospitals</Link>
                </li>
                <li>
                  <Link href="#">Specialities</Link>
                </li>
                <li>
                  <Link href="#">Clinics</Link>
                </li>
              </ul>
            </div>
            {/* Footer Widget End */}
          </div>
          <div className="col-xl-3 col-lg-3 col-sm-6">
            {/* Footer Widget */}
            <div className="footer-widget">
              <h3 className="footer-title">Contact</h3>
              <div className="footer-support">
                <h4 className="support-title">Call / Email</h4>
                <Link href="tel:+12456589856">+1 24579 54581</Link>
                <Link href="mailto:contact@example.com">Info@example.com</Link>
              </div>
              <div className="footer-support">
                <h4 className="support-title">Our Address</h4>
                <p>8432 Mante Highway, Aminaport, USA</p>
              </div>
            </div>
            {/* Footer Widget End */}
          </div>
        </div>
        {/* end row*/}
      </div>
      {/* <ImageWithBasePath src="assets/img/bg/footer-bg-one.png" alt="footer-bg" class="img-fluid footer-bg-one">
					<ImageWithBasePath src="assets/img/bg/footer-img-2.png" alt="footer-bg" class="img-fluid footer-bg-two">
					<ImageWithBasePath src="assets/img/bg/footer-bg-13.png" alt="footer-bg" class="img-fluid footer-bg-three"> */}
    </div>
    {/* /Footer Top */}
    <div className="footer-bottom">
      <div className="container">
        {/* start row*/}
        <div className="row g-4">
          <div className="col-lg-5">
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
            <div className="copy-right">
              Copyright © 2025 Doccure. All Rights Reserved
            </div>
          </div>
          <div className="col-lg-7">
            <div className="animate-refelect-text">
              <div className="animate-text" data-text="Doccure">
                Doccure
              </div>
            </div>
          </div>
        </div>
        {/* start row*/}
      </div>
    </div>
    <ImageWithBasePath
      src="assets/img/bg/footer-bg-3.png"
      alt="footer"
      className="img-fluid shadow-1"
    />
    <ImageWithBasePath
      src="assets/img/bg/footer-bg-4.png"
      alt="footer"
      className="img-fluid shadow-2"
    />
    <ImageWithBasePath
      src="assets/img/bg/footer-bg-5.png"
      alt="footer"
      className="img-fluid shadow-3"
    />
  </footer>
  {/* Footer Section End */}
</>

  )
}

export default FooterSection