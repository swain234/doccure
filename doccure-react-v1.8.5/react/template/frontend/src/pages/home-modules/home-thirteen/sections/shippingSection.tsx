import ImageWithBasePath from "@/components/image-with-base-path"

const ShippingSection = () => {
    return (
        <>
            {/* Shipping Section Start */}
            <section className="shipping-section-thirteen section">
                <div className="container">
                    {/* start row */}
                    <div className="row g-5">
                        {/* Item 1 */}
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <div
                                className="shipping-item-thirteen wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="shipping-icon">
                                    <i className="isax isax-truck-tick" />
                                </div>
                                <div className="content">
                                    <h4 className="title"> Free Shipping</h4>
                                    <p>Get free shipping on all orders for a hassle free.</p>
                                </div>
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <div
                                className="shipping-item-thirteen wow fadeInUp"
                                data-wow-duration="2s"
                            >
                                <div className="shipping-icon">
                                    <i className="isax isax-dollar-circle" />
                                </div>
                                <div className="content">
                                    <h4 className="title"> Money Guarantee </h4>
                                    <p>Experience secure payments with Security.</p>
                                </div>
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="col-xl-3 col-lg-6 col-md-6">
                            <div
                                className="shipping-item-thirteen wow fadeInUp"
                                data-wow-duration="3s"
                            >
                                <div className="shipping-icon">
                                    <i className="isax isax-user-tick" />
                                </div>
                                <div className="content">
                                    <h4 className="title"> Online Support </h4>
                                    <p>Get help anytime with our online support 24/7</p>
                                </div>
                            </div>
                        </div>
                        {/* Item 4 */}
                        <div
                            className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
                            data-wow-duration="4s"
                        >
                            <div className="shipping-item-thirteen">
                                <div className="shipping-icon">
                                    <i className="isax isax-back-square" />
                                </div>
                                <div className="content">
                                    <h4 className="title"> Return Policy </h4>
                                    <p>Shop with hassle-free policy returns 30 days!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* end row */}
                </div>
                <ImageWithBasePath
                    src="assets/img/icons/shipping-icon-1.svg"
                    alt="shipping"
                    className="img-fluid element-1 d-none d-lg-block"
                />
                <ImageWithBasePath
                    src="assets/img/icons/shipping-icon-2.svg"
                    alt="shipping"
                    className="img-fluid element-2"
                />
            </section>
            {/* Shipping Section Start */}
        </>

    )
}

export default ShippingSection