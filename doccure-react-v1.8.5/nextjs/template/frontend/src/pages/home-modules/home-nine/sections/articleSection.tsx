import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link"

const ArticleSection = () => {
    return (
        <>
            {/* Article Section Start */}
            <section className="article-section-nine section">
                <div className="container">
                    <div
                        className="section-header section-header-nine text-center wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <div className="title">
                            <span className="dot" />
                            ARTICLES &amp; TIPS
                        </div>
                        <h2 className="section-title">
                            {" "}
                            Latest{" "}
                            <span className="text-primary text-decoration-underline">
                                Articles
                            </span>{" "}
                            from Doccure Homecare
                        </h2>
                    </div>
                    {/* start row */}
                    <div className="row g-3">
                        {/* Item 1 */}
                        <div className="col-lg-4 col-md-6">
                            <div
                                className="article-item-nine wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="article-overlay">
                                    <ImageWithBasePath
                                        src="assets/img/about/article-img-1.jpg"
                                        alt="team"
                                        className="img-fluid img-one w-100"
                                    />
                                    <div className="article-content">
                                        <div className="article-info">
                                            <span className="badge">Elder Care</span>
                                            <p className="article-date">5 Min to Read</p>
                                        </div>
                                        <h3 className="custom-title">
                                            <Link href="#">
                                                How to Choose the Right Elder Caregiver for Your Parents
                                            </Link>
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="col-lg-4 col-md-6">
                            <div
                                className="article-item-nine wow fadeInUp"
                                data-wow-duration="2s"
                            >
                                <div className="article-overlay">
                                    <ImageWithBasePath
                                        src="assets/img/about/article-img-2.jpg"
                                        alt="team"
                                        className="img-fluid img-one w-100"
                                    />
                                    <div className="article-content">
                                        <div className="article-info">
                                            <span className="badge">Rehabilitation</span>
                                            <p className="article-date">10 Min to Read</p>
                                        </div>
                                        <h3 className="custom-title">
                                            <Link href="#">
                                                Expert rehabilitation services to help you recover faster
                                            </Link>
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="col-lg-4 col-md-6">
                            <div
                                className="article-item-nine wow fadeInUp"
                                data-wow-duration="3s"
                            >
                                <div className="article-overlay">
                                    <ImageWithBasePath
                                        src="assets/img/about/article-img-3.jpg"
                                        alt="team"
                                        className="img-fluid img-one w-100"
                                    />
                                    <div className="article-content">
                                        <div className="article-info">
                                            <span className="badge">Home Care Tips</span>
                                            <p className="article-date">15 Min to Read</p>
                                        </div>
                                        <h3 className="custom-title">
                                            <Link href="#">
                                                How to Create a Safe Home Environment for Patients
                                            </Link>
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* end row */}
                    <div className="view-all text-center">
                        <Link
                            href="#"
                            className="btn btn-primary-gradient d-inline-flex align-items-center"
                        >
                            {" "}
                            <i className="isax isax-arrow-right-3 me-2" /> View All Articles
                        </Link>
                    </div>
                </div>
                <ImageWithBasePath
                    src="assets/img/icons/testimonial-icon.svg"
                    alt="testimonial"
                    className="img-fluid element-one"
                />
                <ImageWithBasePath
                    src="assets/img/icons/team-icon-1.svg"
                    alt="icon"
                    className="img-fluid icon-one"
                />
            </section>
            {/* Article Section End */}
        </>

    )
}

export default ArticleSection