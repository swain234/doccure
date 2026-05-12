import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const PharmacySearchComponents = () => {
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
                  <li className="breadcrumb-item active">Pharmacy Search</li>
                </ol>
                <h2 className="breadcrumb-title">Pharmacy Search</h2>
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
            <div className="col-md-12 col-lg-4 col-xl-3 theiaStickySidebar">
              {/* Search Filter */}
              <div className="card search-filter">
                <div className="card-header">
                  <h4 className="card-title mb-0">Search Filter</h4>
                </div>
                <div className="card-body">
                  <div className="filter-widget">
                    <label className="mb-2">Location</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Select Location"
                    />
                  </div>
                  <div className="filter-widget">
                    <h4>Categories</h4>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Popular
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Latest
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Ratings
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Availability
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input
                          type="checkbox"
                          name="gender_type"
                          defaultChecked
                        />
                        <span className="checkmark" /> Open 24 Hrs
                      </label>
                    </div>
                    <div>
                      <label className="custom_check">
                        <input type="checkbox" name="gender_type" />
                        <span className="checkmark" /> Home Delivery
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
            <div className="col-md-12 col-lg-8 col-xl-9">
              {/* Doctor Widget */}
              <div className="card">
                <div className="card-body">
                  <div className="doctor-widget">
                    <div className="doc-info-left">
                      <div className="doctor-img1">
                        <Link href={all_routes.pharmacyDetails}>
                          <ImageWithBasePath
                            src="assets/img/medical-img1.jpg"
                            className="img-fluid"
                            alt="User Image"
                          />
                        </Link>
                      </div>
                      <div className="doc-info-cont">
                        <h4 className="doc-name mb-2">
                          <Link href={all_routes.pharmacyDetails}>
                            Medlife Medical
                          </Link>
                        </h4>
                        <div className="rating mb-2">
                          <span className="badge badge-primary">4.0</span>
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star" />
                          <span className="d-inline-block average-rating">
                            (17)
                          </span>
                        </div>
                        <div className="clinic-details">
                          <div className="clini-infos pt-3">
                            <p className="doc-location mb-2">
                              <i className="isax isax-call-calling5 me-1" />{" "}
                              320-795-8815
                            </p>
                            <p className="doc-location mb-2 text-ellipse">
                              <i className="isax isax-location5 me-1" /> 96 Red
                              Hawk Road Cyrus, MN 56323{" "}
                            </p>
                            <p className="doc-location mb-2">
                              <i className="isax isax-arrow-right-3 me-1" />{" "}
                              Chemists, Surgical Equipment Dealer
                            </p>
                            <p className="doc-location mb-2">
                              <i className="isax isax-arrow-right-3 me-1" />{" "}
                              Opens at 08.00 AM
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="doc-info-right">
                      <div className="clinic-booking">
                        <Link
                          className="btn btn-outline-primary"
                          href={all_routes.pharmacyDetails}
                        >
                          View Details
                        </Link>
                        <Link className="btn btn-primary" href={all_routes.productAll}>
                          Browse Products
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* /Doctor Widget */}
              {/* Doctor Widget */}
              <div className="card">
                <div className="card-body">
                  <div className="doctor-widget">
                    <div className="doc-info-left">
                      <div className="doctor-img1">
                        <Link href={all_routes.pharmacyDetails}>
                          <ImageWithBasePath
                            src="assets/img/medical-img2.jpg"
                            className="img-fluid"
                            alt="User Image"
                          />
                        </Link>
                      </div>
                      <div className="doc-info-cont">
                        <h4 className="doc-name mb-2">
                          <Link href={all_routes.pharmacyDetails}>
                            PharmaMed Medical
                          </Link>
                        </h4>
                        <div className="rating mb-2">
                          <span className="badge badge-primary">4.0</span>
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star" />
                          <span className="d-inline-block average-rating">
                            (17)
                          </span>
                        </div>
                        <div className="clinic-details">
                          <div className="clini-infos pt-3">
                            <p className="doc-location mb-2">
                              <i className="isax isax-call-calling5 me-1" />{" "}
                              913-631-2538
                            </p>
                            <p className="doc-location mb-2 text-ellipse">
                              <i className="isax isax-location5 me-1" /> 3830
                              Poe Lane Kansas City, KS 66216{" "}
                            </p>
                            <p className="doc-location mb-2">
                              <i className="isax isax-arrow-right-3 me-1" />{" "}
                              Chemists, Surgical Equipment Dealer
                            </p>
                            <p className="doc-location mb-2">
                              <i className="isax isax-arrow-right-3 me-1" />{" "}
                              Opens at 08.00 AM
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="doc-info-right">
                      <div className="clinic-booking">
                        <Link
                          className="btn-outline-primary"
                          href={all_routes.pharmacyDetails}
                        >
                          View Details
                        </Link>
                        <Link className="btn btn-primary" href={all_routes.productAll}>
                          Browse Products
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* /Doctor Widget */}
              {/* Doctor Widget */}
              <div className="card">
                <div className="card-body">
                  <div className="doctor-widget">
                    <div className="doc-info-left">
                      <div className="doctor-img1">
                        <Link href={all_routes.pharmacyDetails}>
                          <ImageWithBasePath
                            src="assets/img/medical-img3.jpg"
                            className="img-fluid"
                            alt="User Image"
                          />
                        </Link>
                      </div>
                      <div className="doc-info-cont">
                        <h4 className="doc-name mb-2">
                          <Link href={all_routes.pharmacyDetails}>
                            The Pill Club Medical
                          </Link>
                        </h4>
                        <div className="rating mb-2">
                          <span className="badge badge-primary">4.0</span>
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star filled" />
                          <i className="fas fa-star" />
                          <span className="d-inline-block average-rating">
                            (17)
                          </span>
                        </div>
                        <div className="clinic-details">
                          <div className="clini-infos pt-3">
                            <p className="doc-location mb-2">
                              <i className="isax isax-call-calling5 me-1" />{" "}
                              816-270-2336
                            </p>
                            <p className="doc-location mb-2 text-ellipse">
                              <i className="isax isax-location5 me-1" /> 3849
                              Nutter Street Ferrelview, MO 64163{" "}
                            </p>
                            <p className="doc-location mb-2">
                              <i className="isax isax-arrow-right-3 me-1" />{" "}
                              Chemists, Surgical Equipment Dealer
                            </p>
                            <p className="doc-location mb-2">
                              <i className="isax isax-arrow-right-3 me-1" />{" "}
                              Opens at 08.00 AM
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="doc-info-right">
                      <div className="clinic-booking">
                        <Link
                          className="btn-outline-primary"
                          href={all_routes.pharmacyDetails}
                        >
                          View Details
                        </Link>
                        <Link className="btn btn-primary" href={all_routes.productAll}>
                          Browse Products
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* /Doctor Widget */}
              <div className="load-more text-center">
                <Link
                  className="btn btn-primary btn-md"
                  href="#"
                >
                  Load More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
    </>
  );
};

export default PharmacySearchComponents;
