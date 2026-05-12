import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const FooterSection = () => {
    return (
        <>
            {/* footer section start */}
            <footer className="footer footer-thirteen">
                <div className="footer-top">
                    <div className="container">
                        {/* start row */}
                        <div className="row g-sm-5 g-4">
                            {/*  Menu 1 */}
                            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-4">
                                <div className="footer-widget mt-0">
                                    <h4 className="footer-title">About Us</h4>
                                    <ul className="footer-menu">
                                        <li>
                                            <Link href="#">Home</Link>
                                        </li>
                                        <li>
                                            <Link href="#">About</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Shop</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Order Tracking</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Offers</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            {/*  Menu 2 */}
                            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-4">
                                <div className="footer-widget">
                                    <h4 className="footer-title">Top Categories</h4>
                                    <ul className="footer-menu">
                                        <li>
                                            <Link href="#">Pain Relief</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Antibiotics</Link>
                                        </li>
                                        <li>
                                            <Link href="#">IUI Procedures</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Heart Care</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Genetic Testing</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            {/*  Menu 3 */}
                            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-4">
                                <div className="footer-widget">
                                    <h4 className="footer-title">Best Sellers</h4>
                                    <ul className="footer-menu">
                                        <li>
                                            <Link href="#">Supplements</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Baby Care</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Ayurveda</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Surgical &amp; Devices</Link>
                                        </li>
                                        <li>
                                            <Link href="#"> BP Medicines</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            {/*  Menu 4 */}
                            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-4">
                                <div className="footer-widget">
                                    <h4 className="footer-title">Support</h4>
                                    <ul className="footer-menu">
                                        <li>
                                            <Link href={all_routes.contactUs}>Contact Us</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Returns</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Prescription Upload</Link>
                                        </li>
                                        <li>
                                            <Link href="#">My Account</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Customer Support</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            {/*  Menu 5 */}
                            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-4">
                                <div className="footer-widget">
                                    <h4 className="footer-title">Policies</h4>
                                    <ul className="footer-menu">
                                        <li>
                                            <Link href="#">Terms</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Privacy</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Shipping</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Payment</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Refund</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            {/*  Menu 6 */}
                            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-4">
                                <div className="footer-widget">
                                    <h4 className="footer-title">Others</h4>
                                    <ul className="footer-menu">
                                        <li>
                                            <Link href="#">Download App</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Order Status</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Contact Support</Link>
                                        </li>
                                        <li>
                                            <Link href="#">WhatsApp Chat</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Pharmacy Locator</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        {/* end row */}
                    </div>
                    <ImageWithBasePath
                        src="assets/img/icons/footer-thirteen-img.svg"
                        alt="footer"
                        className="img-fluid element-1"
                    />
                    <div className="animated-text">PHARMACY</div>
                </div>
                <div className="footer-bottom">
                    <div className="container">
                        {/* start row */}
                        <div className="row g-4 align-items-center">
                            <div className="col-xl-4 col-lg-12 col-md-12">
                                <p>© 2025 Doccure — Your Health, Our Priority.</p>
                            </div>
                            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
                                <div className="pay-img">
                                    <ImageWithBasePath
                                        src="assets/img/icons/pay-1.svg"
                                        alt="pay"
                                        className="img-fluid img-1"
                                    />
                                    <ImageWithBasePath
                                        src="assets/img/icons/pay-2.svg"
                                        alt="pay"
                                        className="img-fluid img-1"
                                    />
                                    <ImageWithBasePath
                                        src="assets/img/icons/pay-3.svg"
                                        alt="pay"
                                        className="img-fluid img-1"
                                    />
                                    <ImageWithBasePath
                                        src="assets/img/icons/pay-4.svg"
                                        alt="pay"
                                        className="img-fluid img-1"
                                    />
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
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
                        {/* end row */}
                    </div>
                </div>
            </footer>
            {/* footer section end */}
        </>

    )
}

export default FooterSection