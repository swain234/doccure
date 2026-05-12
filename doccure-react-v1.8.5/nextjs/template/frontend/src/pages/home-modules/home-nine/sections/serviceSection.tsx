import ImageWithBasePath from "@/components/image-with-base-path"

const ServiceSection = () => {
    return (
        <>
            {/* Services Section Start */}
            <section className="services-section-nine section">
                <div className="container">
                    <div className="section-header section-header-nine text-center">
                        <div className="title">
                            <span className="dot" />
                            OUR SERVICES
                        </div>
                        <h2 className="section-title">
                            {" "}
                            Our Trusted{" "}
                            <span className="text-primary text-decoration-underline">
                                Homecare
                            </span>{" "}
                            Services{" "}
                        </h2>
                        <ImageWithBasePath
                            src="assets/img/bg/header-icon-nine.png"
                            alt="header-icon"
                            className="img-fluid img-one d-none"
                        />
                    </div>
                    <div className="services-content-nine d-flex gap-4">
                        {/* Item 1 */}
                        <div className="services-item-nine">
                            <h3 className="title">Skilled Nursing Care</h3>
                            <div className="services-info">
                                <div className="services-icon flex-shrink-0">
                                    <ImageWithBasePath
                                        src="assets/img/icons/services-icon-two.svg"
                                        alt="services-ico"
                                        className="img-fluid img-one"
                                    />
                                </div>
                                <div className="services-content">
                                    <h3 className="custom-title">Skilled Nursing Care</h3>
                                    <p className="description">
                                        Personalized diet plans meal{" "}
                                        <span className="d-block">
                                            preparation to promote balanced Diet
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="services-profile">
                                <ImageWithBasePath
                                    src="assets/img/service/services-img-one.jpg"
                                    alt="services-img"
                                    className="img-fluid img-one"
                                />
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="services-item-nine">
                            <h3 className="title">Personal Care Assistance</h3>
                            <div className="services-info">
                                <div className="services-icon flex-shrink-0">
                                    <ImageWithBasePath
                                        src="assets/img/icons/services-icon-three.svg"
                                        alt="services-ico"
                                        className="img-fluid img-one"
                                    />
                                </div>
                                <div className="services-content">
                                    <h3 className="custom-title">Personal Care Assistance</h3>
                                    <p className="description">
                                        Personalized diet plans meal{" "}
                                        <span className="d-block">
                                            preparation to promote balanced Diet
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="services-profile">
                                <ImageWithBasePath
                                    src="assets/img/service/services-img-two.jpg"
                                    alt="services-img"
                                    className="img-fluid img-one"
                                />
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="services-item-nine">
                            <h3 className="title">Health Monitoring</h3>
                            <div className="services-info">
                                <div className="services-icon flex-shrink-0">
                                    <ImageWithBasePath
                                        src="assets/img/icons/services-icon-four.svg"
                                        alt="services-ico"
                                        className="img-fluid img-one"
                                    />
                                </div>
                                <div className="services-content">
                                    <h3 className="custom-title">Health Monitoring</h3>
                                    <p className="description">
                                        Personalized diet plans meal{" "}
                                        <span className="d-block">
                                            preparation to promote balanced Diet
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="services-profile">
                                <ImageWithBasePath
                                    src="assets/img/service/services-img-three.jpg"
                                    alt="services-img"
                                    className="img-fluid img-one"
                                />
                            </div>
                        </div>
                        {/* Item 4 */}
                        <div className="services-item-nine">
                            <h3 className="title">Elderly Medical Care</h3>
                            <div className="services-info">
                                <div className="services-icon flex-shrink-0">
                                    <ImageWithBasePath
                                        src="assets/img/icons/services-icon-five.svg"
                                        alt="services-ico"
                                        className="img-fluid img-one"
                                    />
                                </div>
                                <div className="services-content">
                                    <h3 className="custom-title">Elderly Medical Care</h3>
                                    <p className="description">
                                        Personalized diet plans meal{" "}
                                        <span className="d-block">
                                            preparation to promote balanced Diet
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="services-profile">
                                <ImageWithBasePath
                                    src="assets/img/service/services-img-four.jpg"
                                    alt="services-img"
                                    className="img-fluid img-one"
                                />
                            </div>
                        </div>
                        {/* Item 5 */}
                        <div className="services-item-nine">
                            <h3 className="title">Nutrition &amp; Meal Planning</h3>
                            <div className="services-info">
                                <div className="services-icon flex-shrink-0">
                                    <ImageWithBasePath
                                        src="assets/img/icons/services-icon-one.svg"
                                        alt="services-ico"
                                        className="img-fluid img-one"
                                    />
                                </div>
                                <div className="services-content">
                                    <h3 className="custom-title">Nutrition &amp; Meal Planning</h3>
                                    <p className="description">
                                        Personalized diet plans meal{" "}
                                        <span className="d-block">
                                            preparation to promote balanced Diet
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div className="services-profile">
                                <ImageWithBasePath
                                    src="assets/img/service/services-img-five.jpg"
                                    alt="services-img"
                                    className="img-fluid img-one"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Services Section Start */}
        </>

    )
}

export default ServiceSection