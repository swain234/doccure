import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const ProductAllComponents = () => {
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <div className="row align-items-center inner-banner">
            <div className="col-md-12 col-12 text-center">
              <nav aria-label="breadcrumb" className="page-breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.home}>
                      <i className="isax isax-home-15" />
                    </Link>
                  </li>
                  <li className="breadcrumb-item" aria-current="page">
                    Pharmacy
                  </li>
                  <li className="breadcrumb-item active">Pain Relief</li>
                </ol>
                <h2 className="breadcrumb-title">Pain Relief</h2>
              </nav>
            </div>
          </div>
        </div>
        <div className="breadcrumb-bg">
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-bg-01.png"
            alt="img"
            className="breadcrumb-bg-01"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-bg-02.png"
            alt="img"
            className="breadcrumb-bg-02"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-icon.png"
            alt="img"
            className="breadcrumb-bg-03"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-icon.png"
            alt="img"
            className="breadcrumb-bg-04"
          />
        </div>
      </div>
      {/* /Breadcrumb */}
      {/* Page Content */}
      <div className="content">
        <div className="container">
          <div className="row">
            <div className="col-md-5 col-lg-3 col-xl-3 theiaStickySidebar">
              {/* Search Filter */}
              <div className="card search-filter">
                <div className="card-header">
                  <h4 className="card-title mb-0">Filter</h4>
                </div>
                <div className="card-body">
                  {/* <div class="filter-widget">
									<div class="cal-icon">
										<input type="text" class="form-control datetimepicker" placeholder="Select Date">
									</div>			
								</div> */}
                  <div className="filter-widget">
                    <h4>Categories</h4>
                    <div>
                      <label className="custom_check">
                        <input
                          type="checkbox"
                          name="gender_type"
                          defaultChecked
                        />
                        <span className="checkmark" /> Family Care
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Skin Care
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Hair Care
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Lip Care
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Men's Care
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Women's Care
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Baby care
                      </label>
                    </div>
                  </div>
                  <div className="btn-search">
                    <button type="button" className="btn w-100">
                      Search
                    </button>
                  </div>
                </div>
              </div>
              {/* /Search Filter */}
            </div>
            <div className="col-md-7 col-lg-9 col-xl-9">
              <div className="row align-items-center pb-3">
                <div className="col-md-4 col-12 d-md-block d-none custom-short-by">
                  <h3 className="title pharmacy-title fs-24 mb-2">
                    Medlife Medical
                  </h3>
                  <p className="doc-location mb-2 text-ellipse pharmacy-location">
                    <i className="isax isax-location5 me-1" /> 96 Red Hawk Road
                    Cyrus, MN 56323{" "}
                  </p>
                  <span className="sort-title">Showing 6 of 98 products</span>
                </div>
                <div className="col-md-8 col-12 d-md-block d-none custom-short-by">
                  <div className="sort-by pb-3">
                    <span className="sort-title">Sort by</span>
                    <span className="sortby-fliter">
                      <select className="form-select">
                        <option>Select</option>
                        <option className="sorting">Rating</option>
                        <option className="sorting">Popular</option>
                        <option className="sorting">Latest</option>
                        <option className="sorting">Free</option>
                      </select>
                    </span>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Benzaxapine Croplex
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6 d-flex">
                          <span className="price me-2">$19.00</span>
                          <span className="price-strike">$45.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product13.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Rapalac Neuronium
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$16.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product1.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Ombinazol Bonibamol
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$22.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product2.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Dantotate Dantodazole
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6 d-flex">
                          <span className="price me-2">$10.00</span>
                          <span className="price-strike">$12.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product12.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Acetrace Amionel
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$7.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product11.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Ergorinex Caffeigestin
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$15.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product3.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Alispirox Aerorenone
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$26.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product10.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Lysofranil Dorzostin
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6 d-flex">
                          <span className="price me-2">$10.00</span>
                          <span className="price-strike">$12.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product4.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Nitrolozin Zithrotropin
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$12.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product14.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Cordacriptine Mardipine
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$9.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product5.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Iconevist Ampyplex
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$16.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product6.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Alcafsteride Omebide
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$7.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product15.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Neubide Aborase
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$30.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product7.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          ITONE eye drops 10ml
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6">
                          <span className="price">$50.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-lg-4 col-xl-4 product-custom d-flex">
                  <div className="profile-widget w-100">
                    <div className="doc-img">
                      <Link href={all_routes.productDescription} tabIndex={-1}>
                        <ImageWithBasePath
                          className="img-fluid"
                          alt="Product image"
                          src="assets/img/products/product8.jpg"
                        />
                      </Link>
                      <Link
                        href="javascript:void(0)"
                        className="fav-btn"
                        tabIndex={-1}
                      >
                        <i className="far fa-bookmark" />
                      </Link>
                    </div>
                    <div className="pro-content">
                      <h3 className="title">
                        <Link href={all_routes.productDescription} tabIndex={-1}>
                          Antatriene Drospiletra
                        </Link>
                      </h3>
                      <div className="row align-items-center">
                        <div className="col-lg-6 d-flex">
                          <span className="price me-2">$10.00</span>
                          <span className="price-strike">$20.00</span>
                        </div>
                        <div className="col-lg-6 text-end">
                          <Link href={all_routes.cart} className="cart-icon">
                            <i className="fas fa-shopping-cart" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-12 text-center">
                <Link href="#" className="btn book-btn1 mb-4">
                  Load More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductAllComponents;
