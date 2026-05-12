"use client";
import ImageWithBasePath from '@/components/image-with-base-path'
import { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from 'next/link';
const BannerSection = () => {
     const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false, // we control arrows manually
    responsive: [
      {
        breakpoint: 1400,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
      {
        breakpoint: 1200,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 3, slidesToScroll: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
   <>
  {/* Start Banner section */}
  <div className="banner-section-five">
    <div className="container-fluid">
      {/* start row */}
      <div className="row">
        <div className="col-xl-6">
          <div className="banner-content-five">
            <div className="section-header section-header-five">
              <div className="sub-title">
                <span>Why Choose Us</span> Comprehensive diagnosis by top ENT
                specialists.
              </div>
              <h1 className="section-title">
                Expert ENT Care for <br /> Your Ear, Nose &amp; <br /> Throat
                Health{" "}
              </h1>
            </div>
            <Link
              href="#"
              className="btn btn-white d-inline-flex align-items-center gap-2"
            >
              Start Booking <i className="isax isax-arrow-right-1" />{" "}
            </Link>
            {/* Counter */}
            <div className="banner-five-counter">
              <div className="counter-item">
                <h2 className="counter-degit">
                  <span className="count">10</span> +
                </h2>
                <p>Years of Experience</p>
              </div>
              <div className="counter-item">
                <h2 className="counter-degit">
                  <span className="count">100</span> %
                </h2>
                <p>Satisfaction Rate</p>
              </div>
              <div className="counter-item">
                <h2 className="counter-degit">
                  <span className="count">250</span> +
                </h2>
                <p>Certified Doctors</p>
              </div>
            </div>
            {/* /Counter */}
            <ImageWithBasePath
              src="assets/img/banner/banner-img-4.png"
              alt="banner-img"
              className="img-fluid img-1"
            />
            <ImageWithBasePath
              src="assets/img/banner/banner-img-5.png"
              alt="banner-img"
              className="img-fluid img-2"
            />
            <ImageWithBasePath
              src="assets/img/banner/banner-img-6.png"
              alt="banner-img"
              className="img-fluid img-3"
            />
          </div>
        </div>
        <div className="col-xl-6">
          <div className="banner-content-slide">
            <Slider  ref={sliderRef} className="banner-slider-five" {...settings}>
              <div className="banner-slide">
                <ImageWithBasePath
                  src="assets/img/banner/banner-img-1.png"
                  alt="journey-img"
                  className="img-fluid img-1"
                />
              </div>
              <div className="banner-slide">
                <ImageWithBasePath
                  src="assets/img/banner/banner-img-2.png"
                  alt="journey-img"
                  className="img-fluid img-1"
                />
              </div>
              <div className="banner-slide">
                <ImageWithBasePath
                  src="assets/img/banner/banner-img-3.png"
                  alt="journey-img"
                  className="img-fluid img-1"
                />
              </div>
            </Slider>
            <div className="banner-review-five">
              <div className="review">
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
                <i className="fa-solid fa-star" />
              </div>
              <h3>
                {" "}
                5698+ <span>Trusted Patients </span>{" "}
              </h3>
              <div className="avatar-list-stacked avatar-group-lg">
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath
                    className="border border-white"
                    src="assets/img/doctors/doctor-thumb-22.jpg"
                    alt="img"
                  />
                </span>
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath
                    className="border border-white"
                    src="assets/img/doctors/doctor-thumb-23.jpg"
                    alt="img"
                  />
                </span>
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath src="assets/img/doctors/doctor-thumb-24.jpg" alt="img" />
                </span>
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath src="assets/img/doctors/doctor-thumb-25.jpg" alt="img" />
                </span>
              </div>
            </div>
            <div className="slide-btn">
              <button type="button" className="slick-arrow ban-prev" onClick={() => sliderRef.current?.slickPrev()}>
                <i className="isax isax-arrow-left" />
              </button>
              <button type="button" className="slick-arrow ban-next"  onClick={() => sliderRef.current?.slickNext()}>
                <i className="isax isax-arrow-right-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
  </div>
  {/* End Banner section */}
</>

  )
}

export default BannerSection