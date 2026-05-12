import ImageWithBasePath from "@/components/image-with-base-path"

const WorkSection = () => {
    return (
        <>
            {/* Works Section Start */}
            <section className="works-section-twelve section">
                <div className="container">
                    {/* strat header*/}
                    <div
                        className="section-header section-header-twelve text-center wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <h2 className="section-title">
                            {" "}
                            How <span className="text-primary">Booking Process</span> Works
                        </h2>
                        <p className="description">
                            Discover our most trusted &amp; essential test packages to meet every
                            individual’s needs.
                        </p>
                    </div>
                    {/* start row */}
                    <div className="row">
                        {/* Item 1 */}
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <div
                                className="works-item-twelve wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="booking-icon">
                                    <ImageWithBasePath
                                        src="assets/img/icons/work-icon-1.svg"
                                        alt="service"
                                        className="img-fluid img-1"
                                    />
                                </div>
                                <div className="services-content">
                                    <p className="badge-icon">Step 1</p>
                                    <h3 className="custom-title">Book Your Test</h3>
                                    <p className="description">
                                        Schedule your test online and choose from a wide range of
                                        reliable diagnostic services.
                                    </p>
                                </div>
                            </div>
                        </div>
                        {/* Item 1 */}
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <div
                                className="works-item-twelve wow fadeInUp"
                                data-wow-duration="2s"
                            >
                                <div className="booking-icon">
                                    <ImageWithBasePath
                                        src="assets/img/icons/work-icon-2.svg"
                                        alt="service"
                                        className="img-fluid img-1"
                                    />
                                </div>
                                <div className="services-content">
                                    <p className="badge-icon">Step 2</p>
                                    <h3 className="custom-title">Sample Collection</h3>
                                    <p className="description">
                                        Our phlebotomists collect your samples comfortably, following
                                        quality protocols..
                                    </p>
                                </div>
                            </div>
                        </div>
                        {/* Item 1 */}
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <div
                                className="works-item-twelve wow fadeInUp"
                                data-wow-duration="3s"
                            >
                                <div className="booking-icon">
                                    <ImageWithBasePath
                                        src="assets/img/icons/work-icon-3.svg"
                                        alt="service"
                                        className="img-fluid img-1"
                                    />
                                </div>
                                <div className="services-content">
                                    <p className="badge-icon">Step 3</p>
                                    <h3 className="custom-title">Laboratory Analysis</h3>
                                    <p className="description">
                                        Your samples are analyzed advanced systems &amp; by certified
                                        experts for accuracy.
                                    </p>
                                </div>
                            </div>
                        </div>
                        {/* Item 1 */}
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <div
                                className="works-item-twelve wow fadeInUp"
                                data-wow-duration="4s"
                            >
                                <div className="booking-icon">
                                    <ImageWithBasePath
                                        src="assets/img/icons/work-icon-4.svg"
                                        alt="service"
                                        className="img-fluid img-1"
                                    />
                                </div>
                                <div className="services-content">
                                    <p className="badge-icon">Step 4</p>
                                    <h3 className="custom-title">Receive Results</h3>
                                    <p className="description">
                                        Receive your reports via email, SMS, or our expert guidance
                                        available whenever you need
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="icon-2"> </div>
                <div className="icon-3"> </div>
                <ImageWithBasePath
                    src="assets/img/icons/works-img.png"
                    alt="service"
                    className="img-fluid works-img"
                />
            </section>
            {/* Works Section Start */}
        </>

    )
}

export default WorkSection