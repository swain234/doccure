import ImageWithBasePath from "@/components/image-with-base-path"
import { Link } from "react-router"

const HealthSection = () => {
    return (
        <>
            {/* Health Section Start */}
            <section className="health-section-thirteen section">
                <div className="container">
                    <div
                        className="section-header section-header-thirteen wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <h2 className="section-title"> Shop by Health Concerns </h2>
                        <Link to="#" className="btn theme-12-btn">
                            View All
                            <i className="isax isax-arrow-right-1 ms-2" />{" "}
                        </Link>
                    </div>
                    {/* start row */}
                    <div className="row g-4">
                        {/* Item 1 */}
                        <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                            <div
                                className="health-item-thirteen wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="health-overlay">
                                    <div className="health-icon">
                                        <ImageWithBasePath
                                            src="assets/img/icons/health-icon-1.svg"
                                            alt="health"
                                            className="img-fluid icon-1"
                                        />
                                    </div>
                                    <div className="shadow-1" />
                                    <div className="shadow-2" />
                                </div>
                                <div className="health-content">
                                    <h3 className="custom-title">
                                        <Link to="#">Liver Care</Link>
                                    </h3>
                                </div>
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                            <div
                                className="health-item-thirteen two wow fadeInUp"
                                data-wow-duration="2s"
                            >
                                <div className="health-overlay">
                                    <div className="health-icon">
                                        <ImageWithBasePath
                                            src="assets/img/icons/health-icon-2.svg"
                                            alt="health"
                                            className="img-fluid icon-1"
                                        />
                                    </div>
                                    <div className="shadow-1" />
                                    <div className="shadow-2" />
                                </div>
                                <div className="health-content">
                                    <h3 className="custom-title">
                                        <Link to="#">Dental Care</Link>
                                    </h3>
                                </div>
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                            <div
                                className="health-item-thirteen three wow fadeInUp"
                                data-wow-duration="3s"
                            >
                                <div className="health-overlay">
                                    <div className="health-icon">
                                        <ImageWithBasePath
                                            src="assets/img/icons/health-icon-3.svg"
                                            alt="health"
                                            className="img-fluid icon-1"
                                        />
                                    </div>
                                    <div className="shadow-1" />
                                    <div className="shadow-2" />
                                </div>
                                <div className="health-content">
                                    <h3 className="custom-title">
                                        <Link to="#">Heart Care</Link>
                                    </h3>
                                </div>
                            </div>
                        </div>
                        {/* Item 4 */}
                        <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                            <div
                                className="health-item-thirteen four wow fadeInUp"
                                data-wow-duration="4s"
                            >
                                <div className="health-overlay">
                                    <div className="health-icon">
                                        <ImageWithBasePath
                                            src="assets/img/icons/health-icon-4.svg"
                                            alt="health"
                                            className="img-fluid icon-1"
                                        />
                                    </div>
                                    <div className="shadow-1" />
                                    <div className="shadow-2" />
                                </div>
                                <div className="health-content">
                                    <h3 className="custom-title">
                                        <Link to="#">Orthopedic</Link>
                                    </h3>
                                </div>
                            </div>
                        </div>
                        {/* Item 5 */}
                        <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                            <div
                                className="health-item-thirteen five wow fadeInUp"
                                data-wow-duration="5s"
                            >
                                <div className="health-overlay">
                                    <div className="health-icon">
                                        <ImageWithBasePath
                                            src="assets/img/icons/health-icon-5.svg"
                                            alt="health"
                                            className="img-fluid icon-1"
                                        />
                                    </div>
                                    <div className="shadow-1" />
                                    <div className="shadow-2" />
                                </div>
                                <div className="health-content">
                                    <h3 className="custom-title">
                                        <Link to="#">Kidney Care</Link>
                                    </h3>
                                </div>
                            </div>
                        </div>
                        {/* Item 6 */}
                        <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                            <div
                                className="health-item-thirteen six wow fadeInUp"
                                data-wow-duration="6s"
                            >
                                <div className="health-overlay">
                                    <div className="health-icon">
                                        <ImageWithBasePath
                                            src="assets/img/icons/health-icon-6.svg"
                                            alt="health"
                                            className="img-fluid icon-1"
                                        />
                                    </div>
                                    <div className="shadow-1" />
                                    <div className="shadow-2" />
                                </div>
                                <div className="health-content">
                                    <h3 className="custom-title">
                                        <Link to="#">Respiratory Care</Link>
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Services Section End */}
        </>

    )
}

export default HealthSection