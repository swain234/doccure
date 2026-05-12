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
            {/* Footer */}
            <footer className="footer-nine footer">
                <ImageWithBasePath
                    src="assets/img/bg/footer-img-one.png"
                    alt="footer-bg"
                    className="img-fluid footer-img-one"
                />
                {/* Footer Top */}
                <div className="footer-top">
                    <div className="container">
                        <div className="row g-md-5 g-4">
                            <div className="col-xl-6 col-lg-12 col-md-12">
                                {/* Footer Widget */}
                                <div className="footer-widget footer-about">
                                    <h2 className="title-main">
                                        Ready Discover More? Contact Us Today!
                                    </h2>
                                    <div className="about-popup-item border-0 mb-0 pb-0">
                                        <div className="support-item">
                                            <div className="avatar avatar-lg bg-primary rounded-circle">
                                                <i className="isax isax-messages-3" />
                                            </div>
                                            <div>
                                                <span className="title">General Inquiries</span>
                                                <p className="link">
                                                    <Link href="mailto:info@example.com">info@example.com</Link>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="support-item">
                                            <div className="avatar avatar-lg bg-primary rounded-circle">
                                                <i className="isax isax-call-calling" />
                                            </div>
                                            <div>
                                                <span className="title">Emergency Cases</span>
                                                <p className="link">
                                                    <Link href="tel:+12456589856">+1 24565 89856</Link>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Footer Widget End */}
                            </div>
                            <div className="col-xl-3 col-lg-3 col-sm-6">
                                {/* Footer Widget */}
                                <div className="footer-widget">
                                    <h3 className="footer-title">Our Services</h3>
                                    <ul className="footer-menu">
                                        <li>
                                            <Link href="#">Cataract Evaluation</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Pediatric Eye Care</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Lasik Surgery</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Glaucoma Screening</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Diabetic Eye Care</Link>
                                        </li>
                                    </ul>
                                </div>
                                {/* Footer Widget End */}
                            </div>
                            <div className="col-xl-3 col-lg-3 col-sm-6">
                                {/* Footer Widget */}
                                <div className="footer-widget">
                                    <h3 className="footer-title">Quick Links</h3>
                                    <ul className="footer-menu">
                                        <li>
                                            <Link href={all_routes.home9}>Home</Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.aboutUs}>About Us</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Services &amp; Plans</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Nurses &amp; Caretakers</Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.contactUs}>Contact Us</Link>
                                        </li>
                                    </ul>
                                </div>
                                {/* Footer Widget End */}
                            </div>
                        </div>
                    </div>
                    <ImageWithBasePath
                        src="assets/img/bg/footer-bg-one.png"
                        alt="footer-bg"
                        className="img-fluid footer-bg-one"
                    />
                    <ImageWithBasePath
                        src="assets/img/bg/footer-img-2.png"
                        alt="footer-bg"
                        className="img-fluid footer-bg-two"
                    />
                    <ImageWithBasePath
                        src="assets/img/bg/footer-bg-13.png"
                        alt="footer-bg"
                        className="img-fluid footer-bg-three"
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
                            <ul className="d-flex align-items-center gap-2 social-icon-list">
                                <li>
                                    <Link href="#" className="social-icon">
                                        <i className="fa-brands fa-facebook" />
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="social-icon">
                                        <i className="fa-brands fa-x-twitter" />
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="social-icon">
                                        <i className="fa-brands fa-instagram" />
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="social-icon">
                                        <i className="fa-brands fa-linkedin" />
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        {/* Copyright End */}
                        <Link href="#" className="back-to-top" onClick={scrollToTop}>
                            <i className="isax isax-arrow-up-25" />{" "}
                        </Link>
                    </div>
                </div>
                {/* Footer Bottom End */}
            </footer>
            {/* Footer End */}
        </>

    )
}

export default FooterSection