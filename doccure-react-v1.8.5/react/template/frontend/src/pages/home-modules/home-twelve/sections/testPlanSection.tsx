import ImageWithBasePath from "@/components/image-with-base-path"
import { Link } from "react-router"

const TestPlanSection = () => {
    return (
        <>
            {/* Plans Section Start */}
            <section className="plans-section-twelve section">
                <div className="container">
                    {/* strat header*/}
                    <div
                        className="section-header section-header-twelve text-center wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <h2 className="section-title">
                            {" "}
                            Popular <span className="text-primary">Test Plans</span> for Your
                            Needs{" "}
                        </h2>
                        <p className="description">
                            Discover our most trusted &amp; essential test packages to meet every
                            individual’s needs.
                        </p>
                    </div>
                    {/* start row */}
                    <div className="row g-4">
                        {/* Item 1 */}
                        <div className="col-lg-4">
                            <div className="plan-item-twelve wow fadeInUp" data-wow-duration="1s">
                                <div className="plan-content">
                                    <h3 className="custom-title">Reliable Reports</h3>
                                    <p className="description">
                                        Accurate Diagnostics at your hospital grade fingertips.
                                    </p>
                                    <div className="view-all">
                                        <Link to="#" className="btn btn-white">
                                            View All
                                            <i className="isax isax-arrow-right-1" />
                                        </Link>
                                    </div>
                                </div>
                                <ImageWithBasePath
                                    src="assets/img/icons/plan-icon-1.svg"
                                    alt="icon"
                                    className="img-fluid	icon-1"
                                />
                                <ImageWithBasePath
                                    src="assets/img/doctor-grid/plan-img-1.png"
                                    alt="icon"
                                    className="img-fluid plan-img-1"
                                />
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="col-lg-4">
                            <div
                                className="plan-item-twelve two wow fadeInUp"
                                data-wow-duration="2s"
                            >
                                <div className="plan-content">
                                    <h3 className="custom-title">Lab Packages</h3>
                                    <p className="description">
                                        Affordable packages carefully designed by experts.
                                    </p>
                                    <div className="view-all">
                                        <Link to="#" className="btn btn-white">
                                            View Packages
                                            <i className="isax isax-arrow-right-1" />
                                        </Link>
                                    </div>
                                </div>
                                <ImageWithBasePath
                                    src="assets/img/icons/plan-icon-2.svg"
                                    alt="icon"
                                    className="img-fluid	icon-1"
                                />
                                <ImageWithBasePath
                                    src="assets/img/doctor-grid/plan-img-2.png"
                                    alt="icon"
                                    className="img-fluid plan-img-1"
                                />
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="col-lg-4">
                            <div
                                className="plan-item-twelve three wow fadeInUp"
                                data-wow-duration="3s"
                            >
                                <div className="plan-content">
                                    <h3 className="custom-title">Expert Lab Services</h3>
                                    <p className="description">
                                        Advanced skilled technicians ensure precise outcomes.
                                    </p>
                                    <div className="view-all">
                                        <Link to="#" className="btn btn-white">
                                            View Services
                                            <i className="isax isax-arrow-right-1" />
                                        </Link>
                                    </div>
                                </div>
                                <ImageWithBasePath
                                    src="assets/img/icons/plan-icon-3.svg"
                                    alt="icon"
                                    className="img-fluid	icon-1"
                                />
                                <ImageWithBasePath
                                    src="assets/img/doctor-grid/plan-img-3.png"
                                    alt="icon"
                                    className="img-fluid plan-img-1"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="icon-2"> </div>
                <div className="icon-3"> </div>
            </section>
            {/* Plans Section End */}
        </>

    )
}

export default TestPlanSection