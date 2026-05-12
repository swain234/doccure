import ImageWithBasePath from "@/components/image-with-base-path"
import { Link } from "react-router"

const TestSection = () => {
    return (
        <>
            {/* Test Section Start */}
            <section className="test-section-twelve section bg-primary">
                <div className="container">
                    <div
                        className="section-header section-header-twelve text-center wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <h2 className="section-title text-white">
                            Have Questions About Your Test?{" "}
                        </h2>
                        <p className="description text-white">
                            Get to know the skilled professionals who bring experience,
                            dedication, and compassionate care.
                        </p>
                    </div>
                    <div className="support-container">
                        <div className="support-item-list">
                            <div className="support-item-icon">
                                <i className="isax isax-call" />
                            </div>
                            <div className="support-item-content">
                                <Link to="callto:" className="link">
                                    +1 24565 89856
                                </Link>
                            </div>
                        </div>
                        <Link to="#" className="btn btn-primary theme-11-btn">
                            <span className="icon one">
                                <i className="isax isax-arrow-right-1" />{" "}
                            </span>
                            <span className="content">Book Test Now</span>
                            <span className="icon two">
                                <i className="isax isax-arrow-right-1" />{" "}
                            </span>
                        </Link>
                    </div>
                </div>
                <ImageWithBasePath
                    src="assets/img/bg/test-img-shape.png"
                    alt="shape"
                    className="img-fluid test-shape-img"
                />
                <ImageWithBasePath
                    src="assets/img/bg/test-img-shape.png"
                    alt="shape"
                    className="img-fluid test-shape-img-2"
                />
            </section>
            {/* Test Section Start */}
        </>

    )
}

export default TestSection