"use client";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CompanySection = () => {
     const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      {/* Company Section */}
      <div
        className="company-section section bg-dark wow fadeOut"
        data-wow-duration="1s"
      >
        <div className="container">
          <div className="section-header text-center ">
            <p className="text-light m-0 fw-semibold">
              Trusted Partners with Doccure
            </p>
          </div>
          <Slider {...settings} className="company-slider">
            <div className="slide-item">
              <ImageWithBasePath
                src="assets/img/company/company-01.svg"
                alt="img"
              />
            </div>
            <div className="slide-item">
              <ImageWithBasePath
                src="assets/img/company/company-02.svg"
                alt="img"
              />
            </div>
            <div className="slide-item">
              <ImageWithBasePath
                src="assets/img/company/company-03.svg"
                alt="img"
              />
            </div>
            <div className="slide-item">
              <ImageWithBasePath
                src="assets/img/company/company-04.svg"
                alt="img"
              />
            </div>
            <div className="slide-item">
              <ImageWithBasePath
                src="assets/img/company/company-05.svg"
                alt="img"
              />
            </div>
            <div className="slide-item">
              <ImageWithBasePath
                src="assets/img/company/company-06.svg"
                alt="img"
              />
            </div>
            <div className="slide-item">
              <ImageWithBasePath
                src="assets/img/company/company-07.svg"
                alt="img"
              />
            </div>
          </Slider>
        </div>
      </div>
      {/* /Company Section */}
    </>
  );
};

export default CompanySection;
