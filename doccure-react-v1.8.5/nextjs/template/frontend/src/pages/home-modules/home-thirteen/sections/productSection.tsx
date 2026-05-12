import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link"

const ProductSection = () => {
    return (
        <>
            {/* Products Section Start */}
            <section className="products-section-thirteen section">
                <div className="container">
                    <div
                        className="section-header section-header-thirteen wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <h2 className="section-title">Trending Products of the Week </h2>
                        <Link href="#" className="btn theme-12-btn">
                            View All
                            <i className="isax isax-arrow-right-1 ms-2" />{" "}
                        </Link>
                    </div>
                    {/* start tabs */}
                    <div className="products-tab-thirteen">
                        <ul className="nav nav-tabs border-0" id="productsTab" role="tablist">
                            <li className="nav-item" role="presentation">
                                <button
                                    className="nav-link active"
                                    id="all-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#all"
                                    type="button"
                                    role="tab"
                                    aria-controls="all"
                                    aria-selected="true"
                                >
                                    All Categories
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className="nav-link"
                                    id="pain-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#pain"
                                    type="button"
                                    role="tab"
                                    aria-controls="pain"
                                    aria-selected="false"
                                >
                                    Pain &amp; Fever Relief
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className="nav-link"
                                    id="antibiotic-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#antibiotic"
                                    type="button"
                                    role="tab"
                                    aria-controls="antibiotic"
                                    aria-selected="false"
                                >
                                    Antibiotics
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className="nav-link"
                                    id="cold-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#cold"
                                    type="button"
                                    role="tab"
                                    aria-controls="cold"
                                    aria-selected="false"
                                >
                                    Cold, Cough &amp; Allergy
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className="nav-link"
                                    id="diabetes-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#diabetes"
                                    type="button"
                                    role="tab"
                                    aria-controls="diabetes"
                                    aria-selected="false"
                                >
                                    Diabetes Care
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className="nav-link"
                                    id="heart-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#heart"
                                    type="button"
                                    role="tab"
                                    aria-controls="heart"
                                    aria-selected="false"
                                >
                                    Heart &amp; BP
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className="nav-link"
                                    id="nutrition-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#nutrition"
                                    type="button"
                                    role="tab"
                                    aria-controls="nutrition"
                                    aria-selected="false"
                                >
                                    Nutrition
                                </button>
                            </li>
                            <li className="nav-item" role="presentation">
                                <button
                                    className="nav-link"
                                    id="devices-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#devices"
                                    type="button"
                                    role="tab"
                                    aria-controls="devices"
                                    aria-selected="false"
                                >
                                    Devices
                                </button>
                            </li>
                        </ul>
                        <div className="tab-content" id="myTabContent">
                            <div
                                className="tab-pane fade show active wow fadeInUp"
                                data-wow-duration="1s"
                                id="all"
                                role="tabpanel"
                                aria-labelledby="all-tab"
                            >
                                {/* start row */}
                                <div className="row g-4 justify-content-center">
                                    {/* Item 1*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-1.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Aspirin Tablets</Link>
                                                    </h3>
                                                    <p className="description">Pain &amp; Fever Relief</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$30</h4>
                                                    <span className="count">24 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 2*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-2.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Vitamin D Capsules</Link>
                                                    </h3>
                                                    <p className="description">Diabetes Care</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$30</h4>
                                                    <span className="count">14 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 3*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-3.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Probiotic Gummies</Link>
                                                    </h3>
                                                    <p className="description">Pain &amp; Fever Relief</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$50</h4>
                                                    <span className="count">26 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 4*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-4.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Melatonin Tablets</Link>
                                                    </h3>
                                                    <p className="description">Antibiotics</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">
                                                        $15<span>$36</span>
                                                    </h4>
                                                    <span className="count">16 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 5*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-5.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Calcium Tablets</Link>
                                                    </h3>
                                                    <p className="description">Heart &amp; BP</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$30</h4>
                                                    <span className="count">17 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 6*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-6.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Iron Supplement</Link>
                                                    </h3>
                                                    <p className="description">Cold, Cough &amp; Allergy</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$31</h4>
                                                    <span className="count">20 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 7 */}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-7.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Magnesium Capsules</Link>
                                                    </h3>
                                                    <p className="description">Nutrition</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$15</h4>
                                                    <span className="count">24 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 8 */}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-8.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Zinc Tablets</Link>
                                                    </h3>
                                                    <p className="description">Diabetes Care</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$18</h4>
                                                    <span className="count">20 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* end row */}
                            </div>
                            {/* 2 nd tab */}
                            <div
                                className="tab-pane fade"
                                id="pain"
                                role="tabpanel"
                                aria-labelledby="pain-tab"
                            >
                                {/* start row */}
                                <div className="row g-4">
                                    {/* Item 1*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-1.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Aspirin Tablets</Link>
                                                    </h3>
                                                    <p className="description">Pain &amp; Fever Relief</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$30</h4>
                                                    <span className="count">24 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 3*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-3.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Probiotic Gummies</Link>
                                                    </h3>
                                                    <p className="description">Pain &amp; Fever Relief</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$50</h4>
                                                    <span className="count">26 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* end row */}
                            </div>
                            {/* 3 rd tab */}
                            <div
                                className="tab-pane fade"
                                id="antibiotic"
                                role="tabpanel"
                                aria-labelledby="antibiotic-tab"
                            >
                                {/* start row */}
                                <div className="row">
                                    {/* Item 4*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-4.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Melatonin Tablets</Link>
                                                    </h3>
                                                    <p className="description">Antibiotics</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">
                                                        $15<span>$36</span>
                                                    </h4>
                                                    <span className="count">16 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* end row */}
                            </div>
                            {/* 4 rd tab */}
                            <div
                                className="tab-pane fade"
                                id="cold"
                                role="tabpanel"
                                aria-labelledby="cold-tab"
                            >
                                {/* start row */}
                                <div className="row">
                                    {/* Item 6*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-6.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Iron Supplement</Link>
                                                    </h3>
                                                    <p className="description">Cold, Cough &amp; Allergy</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$31</h4>
                                                    <span className="count">20 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* 5 rd tab */}
                            <div
                                className="tab-pane fade"
                                id="diabetes"
                                role="tabpanel"
                                aria-labelledby="diabetes-tab"
                            >
                                {/* start row */}
                                <div className="row g-4">
                                    {/* Item 2*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-2.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Vitamin D Capsules</Link>
                                                    </h3>
                                                    <p className="description">Diabetes Care</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$30</h4>
                                                    <span className="count">14 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 8 */}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-8.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Zinc Tablets</Link>
                                                    </h3>
                                                    <p className="description">Diabetes Care</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$18</h4>
                                                    <span className="count">20 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* 6 rd tab */}
                            <div
                                className="tab-pane fade"
                                id="heart"
                                role="tabpanel"
                                aria-labelledby="heart-tab"
                            >
                                {/* start row */}
                                <div className="row">
                                    {/* Item 5*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-5.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Calcium Tablets</Link>
                                                    </h3>
                                                    <p className="description">Heart &amp; BP</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$30</h4>
                                                    <span className="count">17 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* 7 rd tab */}
                            <div
                                className="tab-pane fade"
                                id="nutrition"
                                role="tabpanel"
                                aria-labelledby="nutrition-tab"
                            >
                                {/* start row */}
                                <div className="row">
                                    {/* Item 7 */}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-7.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Magnesium Capsules</Link>
                                                    </h3>
                                                    <p className="description">Nutrition</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$15</h4>
                                                    <span className="count">24 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* 8 rd tab */}
                            <div
                                className="tab-pane fade"
                                id="devices"
                                role="tabpanel"
                                aria-labelledby="devices-tab"
                            >
                                {/* start row */}
                                <div className="row g-4">
                                    {/* Item 6*/}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-6.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Iron Supplement</Link>
                                                    </h3>
                                                    <p className="description">Cold, Cough &amp; Allergy</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$31</h4>
                                                    <span className="count">20 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 7 */}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-7.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Magnesium Capsules</Link>
                                                    </h3>
                                                    <p className="description">Nutrition</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$15</h4>
                                                    <span className="count">24 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Item 8 */}
                                    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                        <div className="deals-item-thirteen">
                                            <div className="delas-overlay">
                                                <ImageWithBasePath
                                                    src="assets/img/doctors/products-img-8.png"
                                                    alt="deals"
                                                    className="img-fluid img-1"
                                                />
                                                <div className="delas-badge justify-content-end">
                                                    <button className="favorite">
                                                        <i className="isax isax-heart" />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="deals-content">
                                                <div className="title">
                                                    <h3 className="custom-title">
                                                        <Link href="#">Zinc Tablets</Link>
                                                    </h3>
                                                    <p className="description">Diabetes Care</p>
                                                </div>
                                                <div className="price-item">
                                                    <h4 className="count-price">$18</h4>
                                                    <span className="count">20 Pieces</span>
                                                </div>
                                            </div>
                                            <div className="deals-footer">
                                                <Link href="#" className="btn theme-12-btn">
                                                    <i className="isax isax-shopping-cart ms-2" />
                                                    Add to Cart
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* end tabs */}
                </div>
            </section>
            {/* Products Section Start */}
        </>

    )
}

export default ProductSection