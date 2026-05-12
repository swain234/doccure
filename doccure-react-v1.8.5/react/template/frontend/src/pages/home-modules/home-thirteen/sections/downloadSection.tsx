import ImageWithBasePath from "@/components/image-with-base-path"

const DownloadSection = () => {
    return (
        <>
            {/* App Download Section Start */}
            <section className="app-section-thirteen section pt-0">
                <div className="container">
                    <div className="app-thirteen">
                        {/* start row */}
                        <div className="row align-items-center">
                            <div className="col-lg-6">
                                <div
                                    className="section-header section-header-thirteen wow fadeInUp"
                                    data-wow-duration="1s"
                                >
                                    <h2 className="section-title">
                                        Download the App &amp; Save More on Offers &amp; Discount
                                    </h2>
                                    <p>
                                        Get exclusive discounts, wallet cashback, personalized
                                        reminders, and fast re-order options only on our mobile app.
                                        Health meets convenience.
                                    </p>
                                </div>
                                <div className="app-img d-flex align-items-center gap-3">
                                    <ImageWithBasePath
                                        src="assets/img/icons/app-icon-1.svg"
                                        alt="app"
                                        className="img-fluid img-1"
                                    />
                                    <ImageWithBasePath
                                        src="assets/img/icons/app-icon-2.svg"
                                        alt="app"
                                        className="img-fluid img-1"
                                    />
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="app-img-thirteen">
                                    <ImageWithBasePath
                                        src="assets/img/about/app-img-1.png"
                                        alt="app"
                                        className="img-fluid img-1"
                                    />
                                </div>
                            </div>
                        </div>
                        {/* end row */}
                        <ImageWithBasePath
                            src="assets/img/icons/app-img-1.png"
                            alt="app"
                            className="img-fluid element-1"
                        />
                    </div>
                </div>
            </section>
            {/* App Download Section End */}
        </>

    )
}

export default DownloadSection