"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const FooterSection = () => {
    return (
        <>
            {/* Footer */}
            <footer className="footer-eight footer position-relative">
                {/* Slide Section */}
                <div
                    className="horizontal-slide slide-eight d-flex"
                    data-direction="left"
                    data-speed="slow"
                >
                    <div className="slide-list d-flex gap-4">
                        <div className="services-slide">
                            <h2>PERSONALIZED CARE PLANS</h2>
                        </div>
                        <div className="services-slide">
                            <i className="fa-solid fa-circle" />
                        </div>
                        <div className="services-slide">
                            <h2>EXPERIENCED SPECIALISTS</h2>
                        </div>
                        <div className="services-slide">
                            <i className="fa-solid fa-circle" />
                        </div>
                        <div className="services-slide">
                            <h2>PERSONALIZED CARE PLANS</h2>
                        </div>
                        <div className="services-slide">
                            <i className="fa-solid fa-circle" />
                        </div>
                        <div className="services-slide">
                            <h2>EXPERIENCED SPECIALISTS</h2>
                        </div>
                        <div className="services-slide">
                            <i className="fa-solid fa-circle" />
                        </div>
                    </div>
                </div>
                {/* /Slide Section */}
                {/* Footer Top */}
                <div className="footer-top">
                    <div className="container">
                        <div className="row g-md-5 g-4">
                            <div className="col-xl-5 col-lg-12 col-md-6">
                                {/* Footer Widget */}
                                <div className="footer-widget footer-about">
                                    <div className="footer-logo mb-4">
                                        <ImageWithBasePath src="assets/img/logo-08.svg" alt="logo" />
                                    </div>
                                    <div className="footer-about-content mb-3">
                                        <p className="description">
                                            We are a dedicated Eye Care and Vision Health Center committed
                                            to providing advanced, compassionate, and personalized
                                            treatment
                                        </p>
                                    </div>
                                    <div className="footer-available">
                                        <h4 className="title">We Are Available !!</h4>
                                        <p className="date">Monday - Friday : 8:30 AM to 6:30 PM</p>
                                    </div>
                                </div>
                                {/* Footer Widget End */}
                            </div>
                            <div className="col-xl-2 col-lg-4 col-md-6">
                                {/* Footer Widget */}
                                <div className="footer-widget">
                                    <h5 className="footer-title">Company</h5>
                                    <ul className="footer-menu">
                                        <li>
                                            <Link href={all_routes.aboutUs}>
                                                <i className="isax isax-arrow-right-3" />
                                                About
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.clinics}>
                                                <i className="isax isax-arrow-right-3" />
                                                Clinics
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.hospitals}>
                                                <i className="isax isax-arrow-right-3" />
                                                Hospitals
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.speciality}>
                                                <i className="isax isax-arrow-right-3" />
                                                Specialities
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href={all_routes.contactUs}>
                                                <i className="isax isax-arrow-right-3" />
                                                Contact Us
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                                {/* Footer Widget End */}
                            </div>
                            <div className="col-xl-2 col-lg-4 col-md-6">
                                {/* Footer Widget */}
                                <div className="footer-widget">
                                    <h5 className="footer-title">Our Services</h5>
                                    <ul className="footer-menu">
                                        <li>
                                            <Link href="#">
                                                <i className="isax isax-arrow-right-3" />
                                                Cataract Evaluation
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="isax isax-arrow-right-3" />
                                                Pediatric Eye Care
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="isax isax-arrow-right-3" />
                                                LASIK Surgery
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="isax isax-arrow-right-3" />
                                                Glaucoma Screening
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="#">
                                                <i className="isax isax-arrow-right-3" />
                                                Diabetic Eye Care
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                                {/* Footer Widget End */}
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6">
                                {/* Footer Widget */}
                                <div className="footer-widget">
                                    <h5 className="footer-title">Keep in touch with us</h5>
                                    <div className="footer-support">
                                        <div className="support-item mb-3">
                                            <div className="avatar avatar-lg bg-secondary rounded-circle flex-shrink-0">
                                                <i className="isax isax-location-tick4" />
                                            </div>
                                            <div>
                                                <p className="title">Visit Our Clinic</p>
                                                <h5 className="link">1250 Sunset Boulevard, USA</h5>
                                            </div>
                                        </div>
                                        <div className="support-item mb-3">
                                            <div className="avatar avatar-lg bg-secondary rounded-circle flex-shrink-0">
                                                <i className="isax isax-messages-3" />
                                            </div>
                                            <div>
                                                <p className="title">General Inquiries</p>
                                                <h5 className="link">
                                                    <Link href="mailto:info@example.com">info@example.com</Link>
                                                </h5>
                                            </div>
                                        </div>
                                        <div className="support-item mb-3">
                                            <div className="avatar avatar-lg bg-secondary rounded-circle flex-shrink-0">
                                                <i className="isax isax-call-calling" />
                                            </div>
                                            <div>
                                                <p className="title">Emergency Cases</p>
                                                <h5 className="link">+1 24565 89856</h5>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* Footer Widget End */}
                            </div>
                        </div>
                    </div>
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
                            <div className="social-icon">
                                <ul className="d-flex align-items-center gap-2 social-item">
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
                        </div>
                        {/* Copyright End */}
                    </div>
                    <ImageWithBasePath
                        src="assets/img/bg/footer-1.png"
                        alt="footer-bg"
                        className="img-fluid shadow-1"
                    />
                    <ImageWithBasePath
                        src="assets/img/bg/footer-2.png"
                        alt="footer-bg"
                        className="img-fluid shadow-2"
                    />
                </div>
                {/* Footer Bottom End */}
            </footer>
            {/* Footer End */}
        </>

    )
}

export default FooterSection