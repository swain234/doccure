"use client";
import { all_routes } from "@/routes/all_routes";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import Link from "next/link";

const BannerSection = () => {
  return (
    <>
      {/* Home Banner */}
      <section className="banner-section-thirteen">
        <div className="container">
          <div className="row align-items-end">
            <div className="col-xl-7">
              <div
                className="banner-content wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <h1>
                  Your Trusted{" "}
                  <span className="banner-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/banner-icon.svg"
                      alt="icon"
                      className="img-fluid"
                    />
                  </span>{" "}
                  <span>Online Pharmacy</span>
                </h1>
                <p>
                  Safe medicines, fast delivery, and professional guidance all in
                  one place. We are a certified online pharmacy committed to making
                  healthcare simple, safe, and affordable.{" "}
                </p>
                <div className="banner-btns">
                  <Link
                    href={all_routes.pharmacySearch}
                    className="btn btn-secondary theme-13-btn"
                  >
                    <span className="icon">
                      <i className="isax isax-bag-happy" />
                    </span>
                    Shop Medicines
                  </Link>
                  <Link href={all_routes.search1} className="btn btn-white theme-13-btn">
                    <input
                      type="file"
                      className="form-control position-absolute w-100 h-100 top-0 start-0 opacity-0"
                    />
                    <span className="icon">
                      <i className="isax isax-document-upload" />
                    </span>
                    Upload Prescription
                  </Link>
                </div>
                <div className="row g-4">
                  <div className="col-md-3 col-sm-6 d-flex">
                    <div className="banner-item flex-fill">
                      <div className="banner-icon">
                        <ImageWithBasePath
                          src="assets/img/icons/banner-icon-01.svg"
                          alt="icon"
                          className="img-fluid"
                        />
                      </div>
                      <p className="sub-title">Supplements</p>
                    </div>
                  </div>
                  <div className="col-md-3 col-sm-6 d-flex">
                    <div className="banner-item flex-fill">
                      <div className="banner-icon">
                        <ImageWithBasePath
                          src="assets/img/icons/banner-icon-02.svg"
                          alt="icon"
                          className="img-fluid"
                        />
                      </div>
                      <p className="sub-title">Diabetes</p>
                    </div>
                  </div>
                  <div className="col-md-3 col-sm-6 d-flex">
                    <div className="banner-item flex-fill">
                      <div className="banner-icon">
                        <ImageWithBasePath
                          src="assets/img/icons/banner-icon-03.svg"
                          alt="icon"
                          className="img-fluid"
                        />
                      </div>
                      <p className="sub-title">Cosmetics</p>
                    </div>
                  </div>
                  <div className="col-md-3 col-sm-6 d-flex">
                    <div className="banner-item flex-fill">
                      <div className="banner-icon">
                        <ImageWithBasePath
                          src="assets/img/icons/banner-icon-04.svg"
                          alt="icon"
                          className="img-fluid"
                        />
                      </div>
                      <p className="sub-title">Oral Care</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-5">
              <div
                className="banner-img wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <ImageWithBasePath
                  src="assets/img/banner/banner-06.png"
                  className="img-fluid banner-image"
                  alt="banner"
                />
                <ImageWithBasePath
                  src="assets/img/bg/banner-bg-08.png"
                  alt="icon"
                  className="banner-bg-07"
                />
              </div>
            </div>
          </div>
          <div className="banner-links">
            <Link href={all_routes.pharmacySearch}>
              <i className="isax isax-shop" />
            </Link>
            <Link href={all_routes.cart}>
              <i className="isax isax-shopping-cart" />
              <span className="badge" />
            </Link>
            <Link href="#">
              <i className="isax isax-heart" />
              <span className="badge" />
            </Link>
            <Link href={all_routes.pharmacyRegister}>
              <i className="isax isax-user" />
            </Link>
          </div>
          <h2>Pharmacy</h2>
        </div>
        <ImageWithBasePath src="assets/img/bg/banner-18.png" alt="bg" className="banner-bg-01" />
        <ImageWithBasePath src="assets/img/bg/banner-19.png" alt="bg" className="banner-bg-02" />
        <ImageWithBasePath src="assets/img/bg/banner-20.png" alt="bg" className="banner-bg-03" />
        <ImageWithBasePath src="assets/img/bg/banner-bg-04.png" alt="bg" className="banner-bg-04" />
        <ImageWithBasePath src="assets/img/bg/banner-bg-05.png" alt="bg" className="banner-bg-05" />
        <ImageWithBasePath src="assets/img/bg/banner-bg-07.png" alt="bg" className="banner-bg-06" />
      </section>
      {/* Home Banner End */}
    </>

  );
};

export default BannerSection;
