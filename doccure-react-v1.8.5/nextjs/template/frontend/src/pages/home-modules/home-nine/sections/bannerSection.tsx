"use client";
import Link from "next/link";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import HeaderSection from "./headerSection";

const BannerSection = () => {
  return (
    <>
      {/* Hero Section Start */}
      <div className="hero-section-nine">

        {/* Header */}
        < HeaderSection />
        {/* Header End */}

        <div className="banner-section-nine">
          <div className="container">
            {/* start row */}
            <div className="row">
              <div className="col-xl-5 col-lg-6">
                <div className="section-header section-header-nine">
                  <h1 className="section-title mb-0 mb-2">
                    Compassionate
                    <br /> Homecare, Right <br />
                    <span className="text-gradient">at Your Doorstep</span>
                  </h1>
                  <p className="paragraph">
                    Certified nurses, physiotherapists, and attendants delivering
                    hospital-grade care at home—convenience without compromise.
                  </p>
                  <div className="banner-btn-nine d-flex align-items-center gap-4 flex-wrap">
                    <Link href="#" className="btn btn-primary-gradient theme-9-btn">
                      <i className="isax isax-category5" />
                      View All Services
                    </Link>
                    <div className="call-item">
                           <div className="call-info-icon avatar avatar-lg rounded-circle">
                        <i className="isax isax-call" />
                      </div>
                      <div className="call-info-text">
                        <span className="link d-block">Call Us</span>
                        <Link href="#" className="number">
                          +1 24565 89856
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rating-appointment flex-wrap">
                  <div className="avatar-list-stacked avatar-group-lg">
                    <span className="avatar avatar-rounded">
                      <ImageWithBasePath src="assets/img/doctors/doctor-thumb-22.jpg" alt="img" />
                    </span>
                    <span className="avatar avatar-rounded">
                      <ImageWithBasePath src="assets/img/doctors/doctor-thumb-23.jpg" alt="img" />
                    </span>
                    <span className="avatar avatar-rounded">
                      <ImageWithBasePath src="assets/img/doctors/doctor-thumb-24.jpg" alt="img" />
                    </span>
                    <span className="avatar avatar-rounded">
                      <ImageWithBasePath src="assets/img/doctors/doctor-thumb-25.jpg" alt="img" />
                    </span>
                  </div>
                  <div>
                    <p className="avatar-ttile">
                      More then 25K clients<span className="d-block">reviews</span>{" "}
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-xl-7 col-lg-6">
                <div className="banner-right-nine position-relative">
                  <ImageWithBasePath
                    src="assets/img/banner/banner-img-two.png"
                    alt="shadow-img"
                    className="img-fluid img-three"
                  />
                  <div className="banner-img">
                    <ImageWithBasePath
                      src="assets/img/bg/banner-img-2.png"
                      alt="banner-img"
                      className="img-fluid banner-img-one"
                    />
                  </div>
                  <div className="counter-item-nine one">
                    <p className="count">
                      <span>10</span> +
                    </p>
                    <p>Years of Experience</p>
                  </div>
                  <div className="counter-item-nine two">
                    <p className="count">
                      <span>250</span> +
                    </p>
                    <p>Certified Doctors</p>
                  </div>
                  <div className="counter-item-nine three">
                    <p className="count">
                      <span>100</span> +
                    </p>
                    <p>Satisfaction Rate</p>
                  </div>
                </div>
              </div>
            </div>
            {/* end row */}
          </div>
          <ImageWithBasePath
            src="assets/img/bg/banner-nine-shadow.png"
            alt="shadow-img"
            className="img-fluid img-one"
          />
        </div>
        <div className="name one">Home Care</div>
        <div className="name two">Home Care</div>
        <div className="name three">Home Care</div>
        <ImageWithBasePath
          src="assets/img/bg/banner-wave.png"
          alt="shadow-img"
          className="img-fluid img-two"
        />
      </div>
      {/* /Hero Section End */}
    </>

  );
};

export default BannerSection;
