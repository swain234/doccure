"use client";
import Link from "next/link";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import HeaderEight from "./headerEight";

const BannerSection = () => {
  return (
    <>
      {/* /Banner section*/}
      <div className="hero-section-eight">
        {/* Header */}
        <HeaderEight />
        {/* /Header */}

        {/* Banner Section */}
        <section className="banner-section-eight">
          <div className="container">
            <div className="row">
              <div className="col-lg-6">
                <div className="banner-content-eight">
                  <div className="section-header section-header-eight">
                    <div className="section-sub-title">
                      <span className="dot" />
                      Welcome to Doccure
                    </div>
                    <h1 className="section-title mb-0">
                      Advanced Eye <br /> Care for{" "}
                      <span className="img-container">
                        <ImageWithBasePath
                          src="assets/img/banner/banner-six-img1.jpg"
                          alt="banner-icon"
                          className="img-fluid img-one"
                        />
                      </span>{" "}
                      <br />
                      <span className="text-gradient">Clearer Vision</span>
                    </h1>
                  </div>
                  <div className="banner-btn-eight d-flex align-items-center gap-3 flex-wrap">
                    <Link href="#" className="btn btn-primary theme-8-btn">
                      <span className="icon">
                        <i className="isax isax-arrow-right-3" />
                      </span>
                      View All Services
                    </Link>
                    <Link href="#" className="btn btn-white theme-8-btn">
                      <span className="icon">
                        <i className="isax isax-arrow-right-3" />
                      </span>
                      Meet Our Team
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="banner-img">
                  <ImageWithBasePath
                    src="assets/img/banner/banner-img-8.png"
                    alt="banner-icon"
                    className="img-fluid img-one"
                  />
                  <ImageWithBasePath
                    src="assets/img/banner/banner-img-9.png"
                    alt="banner-icon"
                    className="img-fluid img-two"
                  />
                </div>
              </div>
            </div>
          </div>
          <ImageWithBasePath
            src="assets/img/banner/banner-element-8.png"
            alt="banner-icon"
            className="img-fluid element-eight-01"
          />
        </section>

      </div>
      {/* /Banner section*/}
    </>
  );
};

export default BannerSection;
