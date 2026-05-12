import ImageWithBasePath from "@/components/image-with-base-path"

const TechnologySection = () => {
    return (
        <>
            {/* Technoology Section Start */}
            <section className="technology-section-thirteen section">
                <div className="container">
                    {/* start row */}
                    <div className="row">
                        <div className="col-xl-5">
                            <div className="technology-img-thirteen">
                                <ImageWithBasePath
                                    src="assets/img/about/technology-img-1.png"
                                    alt="technology"
                                    className="img-fluid img-1"
                                />
                                <ImageWithBasePath
                                    src="assets/img/about/technology-img-2.png"
                                    alt="technology"
                                    className="img-fluid img-2"
                                />
                            </div>
                        </div>
                        <div className="col-xl-7">
                            <div
                                className="section-header section-header-thirteen wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h2 className="section-title">
                                    {" "}
                                    We are a digital pharmacy focused on healthcare gaps through
                                    technology.{" "}
                                </h2>
                                <p className="description">
                                    Our platform is built with a vision to transform healthcare
                                    through technology and trust. We partner with top pharmaceutical
                                    brands, licensed suppliers, and certified healthcare professionals
                                    to deliver original medicines and medical essentials.
                                </p>
                                <p className="description">
                                    With secure online ordering, digital prescriptions, and fast
                                    delivery, we empower customers to access advanced healthcare from
                                    the comfort of their homes.
                                </p>
                            </div>
                            <div className="technology-list-thirteen">
                                <div className="technology-item-thirteen">
                                    <h3 className="custom-title">
                                        10<span>+</span>{" "}
                                    </h3>
                                    <p>Years of Experience</p>
                                </div>
                                <div className="technology-item-thirteen">
                                    <h3 className="custom-title">
                                        100<span>%</span>{" "}
                                    </h3>
                                    <p>Satisfaction Rate</p>
                                </div>
                                <div className="technology-item-thirteen">
                                    <h3 className="custom-title">
                                        250K<span>+</span>{" "}
                                    </h3>
                                    <p>Verified Medecines</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* end row */}
                </div>
            </section>
            {/* Technoology Section end */}
        </>
    )
}

export default TechnologySection