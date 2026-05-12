import ImageWithBasePath from "@/components/image-with-base-path"
import { Link } from "react-router"

const TestimonialSection = () => {
    return (
        <>
            {/* Testimonial Section Start */}
            <section className="testimonial-section-nine section">
                <div className="container">
                    <div className="section-header section-header-nine text-center">
                        <div className="title">
                            <span className="dot" />
                            CLIENT REVIEWS
                        </div>
                        <h2 className="section-title">
                            {" "}
                            What people say{" "}
                            <span className="text-primary text-decoration-underline">
                                {" "}
                                about us worldwide
                            </span>
                        </h2>
                    </div>
                    <div className="row g-4">
                        {/* Item 1 */}
                        <div className="col-sm-6 d-flex">
                            <div
                                className="testimonial-item-nine flex-fill wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="testimonial-content">
                                    <p className="description">
                                        {" "}
                                        Exceptional cardiology care with precise diagnosis, advanced
                                        treatment options, and compassionate support throughout the
                                        journey. The team ensures timely monitoring, clear communication{" "}
                                    </p>
                                    <div className="review">
                                        <div className="review-star">
                                            <i className="fa-solid fa-star" />
                                            <i className="fa-solid fa-star" />
                                            <i className="fa-solid fa-star" />
                                            <i className="fa-solid fa-star" />
                                            <i className="fa-solid fa-star" />
                                        </div>
                                        <div className="testimonial-date">
                                            <i className="isax isax-calendar" />
                                            <span>5 days ago</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial-author">
                                    <ImageWithBasePath
                                        src="assets/img/partners/testimonial-img-one.jpg"
                                        alt="testimonial-img"
                                        className="img-fluid img-one"
                                    />
                                </div>
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="col-sm-6 d-flex">
                            <div
                                className="testimonial-item-nine flex-fill wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="testimonial-content">
                                    <p className="description">
                                        {" "}
                                        Exceptional cardiology care with precise diagnosis, advanced
                                        treatment options, and compassionate support throughout the
                                        journey. The team ensures timely monitoring, clear communication{" "}
                                    </p>
                                    <div className="review">
                                        <div className="review-star">
                                            <i className="fa-solid fa-star" />
                                            <i className="fa-solid fa-star" />
                                            <i className="fa-solid fa-star" />
                                            <i className="fa-solid fa-star" />
                                            <i className="fa-solid fa-star" />
                                        </div>
                                        <div className="testimonial-date">
                                            <i className="isax isax-calendar" />
                                            <span>2 days ago</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="testimonial-author">
                                    <ImageWithBasePath
                                        src="assets/img/partners/testimonial-img-two.jpg"
                                        alt="testimonial-img"
                                        className="img-fluid img-one"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="view-all text-center">
                        <Link
                            to="#"
                            className="btn btn-primary-gradient d-inline-flex align-items-center"
                        >
                            {" "}
                            <i className="isax isax-arrow-right-1 me-2" /> View All Testimonials
                        </Link>
                    </div>
                </div>
                <ImageWithBasePath
                    src="assets/img/icons/about-element-1.png"
                    alt="element"
                    className="img-fluid element-one"
                />
                <ImageWithBasePath
                    src="assets/img/icons/testimonial-icon.svg"
                    alt="testimonial"
                    className="img-fluid testimonial-icon"
                />
            </section>
            {/* Testimonial Section End*/}
        </>

    )
}

export default TestimonialSection