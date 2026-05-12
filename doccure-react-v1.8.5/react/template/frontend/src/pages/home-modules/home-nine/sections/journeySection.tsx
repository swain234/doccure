import ImageWithBasePath from "@/components/image-with-base-path"
import { Link } from "react-router"

const JourneySection = () => {
    return (
        <>
            {/* Journey Section Start */}
            <section className="journey-section-nine section pt-0">
                <div className="container">
                    {/* start row */}
                    <div className="row g-3 justify-content-center">
                        {/* Item 1 */}
                        <div className="col-lg-4 col-md-6">
                            <div
                                className="journey-item-nine one wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h4 className="journey-title mb-0">Our Commitment to Excellence</h4>
                                <Link to="#" className="journey-btn">
                                    {" "}
                                    <i className="isax isax-arrow-right-1" />{" "}
                                </Link>
                                <ImageWithBasePath
                                    src="assets/img/about/commit-bg-1.png"
                                    alt="commit-bg"
                                    className="img-fluid bg-one"
                                />
                                <ImageWithBasePath
                                    src="assets/img/about/commit-img-1.png"
                                    alt="commit-bg"
                                    className="img-fluid img-one"
                                />
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="col-lg-4 col-md-6">
                            <div
                                className="journey-item-nine two wow fadeInUp"
                                data-wow-duration="2s"
                            >
                                <h4 className="journey-title mb-0">
                                    Tailored Home Care Plans for all Services
                                </h4>
                                <Link to="#" className="journey-btn">
                                    {" "}
                                    <i className="isax isax-arrow-right-1" />{" "}
                                </Link>
                                <ImageWithBasePath
                                    src="assets/img/about/commit-bg-2.png"
                                    alt="commit-bg"
                                    className="img-fluid bg-one"
                                />
                                <ImageWithBasePath
                                    src="assets/img/about/commit-img-2.png"
                                    alt="commit-bg"
                                    className="img-fluid img-one"
                                />
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="col-lg-4 col-md-6">
                            <div
                                className="journey-item-nine three wow fadeInUp"
                                data-wow-duration="3s"
                            >
                                <h4 className="journey-title mb-0">
                                    Program to Maintain Independence
                                </h4>
                                <Link to="#" className="journey-btn">
                                    {" "}
                                    <i className="isax isax-arrow-right-1" />{" "}
                                </Link>
                                <ImageWithBasePath
                                    src="assets/img/about/commit-bg-3.png"
                                    alt="commit-bg"
                                    className="img-fluid bg-one"
                                />
                                <ImageWithBasePath
                                    src="assets/img/about/commit-img-3.png"
                                    alt="commit-bg"
                                    className="img-fluid img-one"
                                />
                            </div>
                        </div>
                    </div>
                    {/* end row */}
                </div>
            </section>
            {/* Journey Section End*/}
        </>

    )
}

export default JourneySection