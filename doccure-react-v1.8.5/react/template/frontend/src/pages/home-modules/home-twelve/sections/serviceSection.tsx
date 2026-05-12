import { Link } from "react-router"
import ServicesTwelveSlider from "./serviceTwelveSlider"

const ServiceSection = () => {
    return (
        <>
            {/* Services Section Start */}
            <section className="services-section-twelve section pt-0">
                <div className="container">
                    {/* strat header*/}
                    <div
                        className="section-header section-header-twelve mb-0 wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <div>
                            <h2 className="section-title">
                                {" "}
                                Our <span className="text-primary">Lab Test </span>Services
                            </h2>
                            <p className="description">
                                We offer a wide range of reliable and accurate diagnostic tests to
                                support your health at every stage.
                            </p>
                        </div>
                        <Link to="#" className="btn btn-primary theme-11-btn">
                            <span className="icon one">
                                <i className="isax isax-arrow-right-1" />{" "}
                            </span>
                            <span className="content">All Services</span>
                            <span className="icon two">
                                <i className="isax isax-arrow-right-1" />{" "}
                            </span>
                        </Link>
                    </div>
                </div>

                <ServicesTwelveSlider />

                <div className="view-more">
                    Consult top doctors online for any health concern{" "}
                    <Link to="#" className="link">
                        Connect within 60secs
                    </Link>
                </div>
            </section>
            {/* Services Section Start */}
        </>

    )
}

export default ServiceSection