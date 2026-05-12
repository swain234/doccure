import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link";

const FooterSection = () => {
    const scrollToTop = () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      };
    return (
        <>
            {/* Footer Section Start */}
            <footer className="footer-twelve">
                {/* Footer Top */}
                <div className="footer-top">
                    <div className="container">
                        {/* Start row */}
                        <div className="row g-4">
                            <div className="col-xl-5 col-lg-4 col-md-12">
                                <div className="footer-widget footer-about">
                                    <p className="paragraph">
                                        Supporting you to keep your child healthy with easy access to
                                        high-quality paediatric care.{" "}
                                    </p>
                                    <div className="footer-logo">
                                        <h2 className="text-gradient">Doccure</h2>
                                    </div>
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
                            <div className="col-xl-3 col-lg-4 col-md-6">
                                <div className="footer-support">
                                    <h4 className="footer-title">Services</h4>
                                    <div className="support-item">
                                        <div className="suppor-icon">
                                            <i className="isax isax-call" />
                                        </div>
                                        <Link href="callto:">+1 24565 89856</Link>
                                    </div>
                                    <div className="support-item">
                                        <div className="suppor-icon">
                                            <i className="isax isax-sms" />
                                        </div>
                                        <Link href="mailto:">contact@example.com</Link>
                                    </div>
                                    <div className="support-item mb-0">
                                        <div className="suppor-icon">
                                            <i className="isax isax-location" />
                                        </div>
                                        <p className="text-truncate">
                                            183 Marina Avenue, Miami, Florida State, USA
                                        </p>
                                    </div>
                                    <ImageWithBasePath
                                        src="assets/img/bg/footer-shape-img.png"
                                        alt="shape"
                                        className="img-fluid footer-shape-img"
                                    />
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-4 col-md-6">
                                <div className="footer-support">
                                    <h4 className="footer-title">Subscribe to get new updates</h4>
                                    <div className="footer-subscribe">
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
                                    <h5 className="sub-title">Join our Community</h5>
                                    <p>
                                        Get the latest news, offers, and insights delivered straight to
                                        your inbox.
                                    </p>
                                    <ImageWithBasePath
                                        src="assets/img/bg/footer-shape-img.png"
                                        alt="shape"
                                        className="img-fluid footer-shape-img-1"
                                    />
                                </div>
                            </div>
                        </div>
                        {/* End row */}
                        <div className="footer-menus footer-about">
                            <ul className="footer-social-menu">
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
                            <ul className="footer-social-menu">
                                <li>
                                    <Link href={all_routes.privacyPolicy}>Privacy Policy</Link>
                                </li>
                                <li>
                                    <Link href={all_routes.termsAndCondition}>Terms &amp; Conditions</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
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
                                <div className="copy-img">
                                    <Link href="#">
                                        <ImageWithBasePath
                                            src="assets/img/icons/pay-1.svg"
                                            alt="icon"
                                            className="img-fluid pay-1"
                                        />
                                    </Link>
                                    <Link href="#">
                                        <ImageWithBasePath
                                            src="assets/img/icons/pay-2.svg"
                                            alt="icon"
                                            className="img-fluid pay-1"
                                        />
                                    </Link>
                                    <Link href="#">
                                        <ImageWithBasePath
                                            src="assets/img/icons/pay-3.svg"
                                            alt="icon"
                                            className="img-fluid pay-1"
                                        />
                                    </Link>
                                    <Link href="#">
                                        <ImageWithBasePath
                                            src="assets/img/icons/pay-4.svg"
                                            alt="icon"
                                            className="img-fluid pay-1"
                                        />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Link href="#" className="back-to-top" onClick={scrollToTop}>
                        <i className="isax isax-arrow-up-2" />{" "}
                    </Link>
                </div>
                {/* Footer Bottom End */}
                <ImageWithBasePath
                    src="assets/img/bg/footer-lab-shadow.png"
                    alt="footer"
                    className="img-fluid footer-shadow-img"
                />
                <ImageWithBasePath
                    src="assets/img/bg/footer-lab-img.png"
                    alt="footer"
                    className="img-fluid footer-lab-img"
                />
            </footer>
            {/* Footer Section End */}
        </>

    )
}

export default FooterSection