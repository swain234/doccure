"use client";
import Link from "next/link";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import HeaderSection from "./headerSection";

const BannerSection = () => {
  return (
    <>
      {/* /Banner section*/}
      <div className="hero-section-three">
        {/* Header */}
        <HeaderSection />
        {/* /Header */}
        <div className="banner-section-three">
          <div className="container">
            <div className="banner-content-three">
              <h1 className="title">
                We Take Care of <br />{" "}
                <span className="icon">
                  <ImageWithBasePath
                    src="assets/img/icons/banner-icon-2.png"
                    alt="icon"
                    className="img-fluid element-1"
                  />
                </span>{" "}
                Your{" "}
                <span className="text-primary smile-icon">
                  Smile{" "}
                  <ImageWithBasePath
                    src="assets/img/about/smile-icon.png"
                    alt="smile"
                    className="img-1"
                  />
                </span>{" "}
              </h1>
              <p className="description">
                Experience gentle, personalized dental care designed to keep
                your smile healthy and radiant. From routine checkups to
                advanced treatments, we’re here to make every visit stress-free.
              </p>
              <p className="float-text1">
                <ImageWithBasePath
                  src="assets/img/icons/banner-icon-1.png"
                  alt="icon"
                  className="img-fluid icon-1"
                />
                Professional Services
              </p>
              <p className="float-text2">
                <ImageWithBasePath
                  src="assets/img/icons/banner-icon-3.png"
                  alt="icon"
                  className="img-fluid icon-2"
                />
                Advanced Teammates
              </p>
            </div>
            <div className="banner-btn-three">
              <Link href="#" className="theme-2-btn">
                {" "}
                <span>
                  View All Services{" "}
                  <span className="icon">
                    <i className="isax isax-arrow-up-34" />
                  </span>
                </span>
              </Link>
            </div>
          </div>
          <div className="banner-img-three">
            <ImageWithBasePath
              src="assets/img/bg/banner-three-bg.png"
              alt="banner-img-three"
              className="img-fluid banner-3-bg"
            />
            <div className="container img-list">
              <ImageWithBasePath
                src="assets/img/banner/banner-three-one.png"
                alt="banner-img-three"
                className="img-fluid img-1"
              />
              <ImageWithBasePath
                src="assets/img/banner/banner-three-two.png"
                alt="banner-img-three"
                className="img-fluid img-2"
              />
              <ImageWithBasePath
                src="assets/img/banner/banner-three-three.png"
                alt="banner-img-three"
                className="img-fluid img-3"
              />
              <ImageWithBasePath
                src="assets/img/banner/banner-three-four.png"
                alt="banner-img-three"
                className="img-fluid img-4"
              />
              <ImageWithBasePath
                src="assets/img/banner/banner-three-five.png"
                alt="banner-img-three"
                className="img-fluid img-5"
              />
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/banner-bg-06.png"
          alt="banner-bg-06"
          className="img-fluid element-01"
        />
      </div>
      {/* /Banner section*/}
    </>
  );
};

export default BannerSection;
