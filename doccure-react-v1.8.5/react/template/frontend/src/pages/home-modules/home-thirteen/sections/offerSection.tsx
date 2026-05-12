import ImageWithBasePath from "@/components/image-with-base-path"

const OfferSection = () => {
    return (
        <>
            {/* Offers Section Start */}
            <section className="offers-section-thirteen section pt-0">
                <div className="container">
                    {/* start row */}
                    <div className="row g-4 justify-content-center">
                        {/* Item 1 */}
                        <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
                            <div
                                className="offers-item-thirteen wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h3 className="custom-title">
                                    Flat 25% OFF on All Medicines &amp; Supplements
                                </h3>
                                <p>Save instantly on prescription &amp; medicines.</p>
                                <ImageWithBasePath
                                    src="assets/img/deals/offer-img-1.png"
                                    alt="offer"
                                    className="img-fluid img-1"
                                />
                                <ImageWithBasePath
                                    src="assets/img/deals/shadow-img-1.png"
                                    alt="offer"
                                    className="img-fluid shadow-1"
                                />
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
                            <div
                                className="offers-item-thirteen two wow fadeInUp"
                                data-wow-duration="2s"
                            >
                                <h3 className="custom-title">
                                    Save 30% on Diabetes Care &amp; Medecines
                                </h3>
                                <p>Glucometers, strips, insulin pens &amp; tablets.</p>
                                <ImageWithBasePath
                                    src="assets/img/deals/offer-img-2.png"
                                    alt="offer"
                                    className="img-fluid img-1"
                                />
                                <ImageWithBasePath
                                    src="assets/img/deals/shadow-img-2.png"
                                    alt="offer"
                                    className="img-fluid shadow-1"
                                />
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="col-xl-4 col-lg-6 col-md-6 col-sm-6">
                            <div
                                className="offers-item-thirteen three wow fadeInUp"
                                data-wow-duration="3s"
                            >
                                <h3 className="custom-title">Upto 50% on BabyCare Products</h3>
                                <p>Discounts on soaps, diapers, creams &amp; syrups.</p>
                                <ImageWithBasePath
                                    src="assets/img/deals/offer-img-3.png"
                                    alt="offer"
                                    className="img-fluid img-1"
                                />
                                <ImageWithBasePath
                                    src="assets/img/deals/shadow-img-3.png"
                                    alt="offer"
                                    className="img-fluid shadow-1"
                                />
                            </div>
                        </div>
                    </div>
                    {/* enc row */}
                </div>
            </section>
            {/* Offers Section End */}
        </>

    )
}

export default OfferSection