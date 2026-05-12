import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import { Link } from "react-router"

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
                                            <Link to="#">Home</Link>
                                        </li>
                                        <li>
                                            <Link to="#">About</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Shop</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Order Tracking</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Offers</Link>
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
                                            <Link to="#">Pain Relief</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Antibiotics</Link>
                                        </li>
                                        <li>
                                            <Link to="#">IUI Procedures</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Heart Care</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Genetic Testing</Link>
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
                                            <Link to="#">Supplements</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Baby Care</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Ayurveda</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Surgical &amp; Devices</Link>
                                        </li>
                                        <li>
                                            <Link to="#"> BP Medicines</Link>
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
                                            <Link to={all_routes.contactUs}>Contact Us</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Returns</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Prescription Upload</Link>
                                        </li>
                                        <li>
                                            <Link to="#">My Account</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Customer Support</Link>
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
                                            <Link to="#">Terms</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Privacy</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Shipping</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Payment</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Refund</Link>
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
                                            <Link to="#">Download App</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Order Status</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Contact Support</Link>
                                        </li>
                                        <li>
                                            <Link to="#">WhatsApp Chat</Link>
                                        </li>
                                        <li>
                                            <Link to="#">Pharmacy Locator</Link>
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
                                        <Link to="#">
                                            <i className="fa-brands fa-facebook" />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <i className="fa-brands fa-x-twitter" />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
                                            <i className="fa-brands fa-instagram" />
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to="#">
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