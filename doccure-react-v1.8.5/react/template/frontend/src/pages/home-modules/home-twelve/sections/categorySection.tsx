import ImageWithBasePath from "@/components/image-with-base-path"
import { Link } from "react-router"

const CategorySection = () => {
    return (
        <>
            {/* Categories Section Start */}
            <section className="categories-section-twelve section">
                <div className="container">
                    {/* strat header*/}
                    <div className="section-header section-header-twelve text-center">
                        <h2 className="section-title">
                            {" "}
                            How <span className="text-primary">Popular Test </span>Categories
                        </h2>
                        <p className="description">
                            A curated list of essential lab tests that provide quick insights into
                            your overall health and wellness.
                        </p>
                    </div>
                    {/* start row */}
                    <div className="row g-4">
                        {/* Item 1 */}
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div
                                className="categories-item-twelve wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h3 className="custom-title">Blood Tests</h3>
                                <Link to="#" className="text-primary text-decoration-underline">
                                    Book Now
                                </Link>
                                <ImageWithBasePath
                                    src="assets/img/icons/category-one.svg"
                                    alt="category"
                                    className="img-fluid category-img-1"
                                />
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div
                                className="categories-item-twelve two wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h3 className="custom-title">Thyroid Profile</h3>
                                <p className="mb-0">TSH, T3, T4</p>
                                <ImageWithBasePath
                                    src="assets/img/icons/category-one.svg"
                                    alt="category"
                                    className="img-fluid category-img-1"
                                />
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div
                                className="categories-item-twelve three wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h3 className="custom-title">Lipid Profile</h3>
                                <p className="mb-0">Heart health indicators</p>
                                <ImageWithBasePath
                                    src="assets/img/icons/category-one.svg"
                                    alt="category"
                                    className="img-fluid category-img-1"
                                />
                            </div>
                        </div>
                        {/* Item 4 */}
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div
                                className="categories-item-twelve four wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h3 className="custom-title">Diabetes Panel</h3>
                                <p className="mb-0">HbA1c, Fasting Blood Sugar</p>
                                <ImageWithBasePath
                                    src="assets/img/icons/category-one.svg"
                                    alt="category"
                                    className="img-fluid category-img-1"
                                />
                            </div>
                        </div>
                        {/* Item 5 */}
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div
                                className="categories-item-twelve five wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h3 className="custom-title">Kidney Test</h3>
                                <p className="mb-0">Urea, Creatinine</p>
                                <ImageWithBasePath
                                    src="assets/img/icons/category-one.svg"
                                    alt="category"
                                    className="img-fluid category-img-1"
                                />
                            </div>
                        </div>
                        {/* Item 6 */}
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div
                                className="categories-item-twelve six wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h3 className="custom-title">Liver Test</h3>
                                <p className="mb-0">SGPT, SGOT, Bilirubin</p>
                                <ImageWithBasePath
                                    src="assets/img/icons/category-one.svg"
                                    alt="category"
                                    className="img-fluid category-img-1"
                                />
                            </div>
                        </div>
                        {/* Item 7 */}
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div
                                className="categories-item-twelve seven wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h3 className="custom-title">Vitamin Tests</h3>
                                <p className="mb-0">Vitamin D, B12</p>
                                <ImageWithBasePath
                                    src="assets/img/icons/category-one.svg"
                                    alt="category"
                                    className="img-fluid category-img-1"
                                />
                            </div>
                        </div>
                        {/* Item 8 */}
                        <div className="col-xl-3 col-lg-4 col-sm-6">
                            <div
                                className="categories-item-twelve eight wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <h3 className="custom-title">Infection Tests</h3>
                                <p className="mb-0">Dengue, Malaria, Typhoid</p>
                                <ImageWithBasePath
                                    src="assets/img/icons/category-one.svg"
                                    alt="category"
                                    className="img-fluid category-img-1"
                                />
                            </div>
                        </div>
                    </div>
                    {/* end row */}
                </div>
                <div className="icon-3"> </div>
            </section>
            {/* Categories Section End */}
        </>

    )
}

export default CategorySection