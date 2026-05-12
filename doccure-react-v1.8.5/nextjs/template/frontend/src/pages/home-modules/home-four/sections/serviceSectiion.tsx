"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type ArrowProps = {
  onClick?: () => void;
};

const PrevArrow: React.FC<ArrowProps> = ({ onClick }) => (
  <span className="slick-prev" onClick={onClick}>
    <i className="isax isax-arrow-left" />
  </span>
);

const NextArrow: React.FC<ArrowProps> = ({ onClick }) => (
  <span className="slick-next" onClick={onClick}>
    <i className="isax isax-arrow-right-1" />
  </span>
);
const ServiceSectiion = () => {
   const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          centerMode: false,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
        },
      },
    ],
  };
  return (
    <>
      {/* Service Section */}
      <section className="service-section-four section">
        <div className="container">
          <div className="row">
            <div className="col-lg-7 mx-auto">
              {/* Section Header */}
              <div className="section-header section-header-four text-center">
                <div className="section-sub-title">Our Solutions</div>
                <h2 className="section-title">
                  Professional Services Tailored for Comprehensive{" "}
                  <span>Pediatric Care</span>
                </h2>
              </div>
              {/* Section Header End */}
            </div>
          </div>
          <Slider {...settings} className="service-slider">
            {/* Service Item */}
            <div className="services-item-four">
              <ImageWithBasePath
                src="assets/img/service/service-01.jpg"
                alt="service"
                className="img-fluid"
              />
              <div className="service-content">
                <div className="service-icon">
                  <ImageWithBasePath
                    src="assets/img/icons/service-08.svg"
                    alt="icon"
                    className="img-fluid"
                  />
                </div>
                <div className="service-info">
                  <h3 className="custom-title">Newborn &amp; Infant Care</h3>
                  <p>
                    Compassionate care for newborns ensuring healthy growth.
                  </p>
                </div>
              </div>
            </div>
            {/* Service Item End */}
            {/* Service Item */}
            <div className="services-item-four">
              <ImageWithBasePath
                src="assets/img/service/service-02.jpg"
                alt="service"
                className="img-fluid"
              />
              <div className="service-content">
                <div className="service-icon">
                  <ImageWithBasePath
                    src="assets/img/icons/service-09.svg"
                    alt="icon"
                    className="img-fluid"
                  />
                </div>
                <div className="service-info">
                  <h3 className="custom-title">Growth &amp; Development</h3>
                  <p>
                    Supporting every stage of your child’s growth with checkups.
                  </p>
                </div>
              </div>
            </div>
            {/* Service Item End */}
            {/* Service Item */}
            <div className="services-item-four">
              <ImageWithBasePath
                src="assets/img/service/service-03.jpg"
                alt="service"
                className="img-fluid"
              />
              <div className="service-content">
                <div className="service-icon">
                  <ImageWithBasePath
                    src="assets/img/icons/service-10.svg"
                    alt="icon"
                    className="img-fluid"
                  />
                </div>
                <div className="service-info">
                  <h3 className="custom-title">Immunizations</h3>
                  <p>Complete immunization support with scheduled vaccines.</p>
                </div>
              </div>
            </div>
            {/* Service Item End */}
            {/* Service Item */}
            <div className="services-item-four">
              <ImageWithBasePath
                src="assets/img/service/service-04.jpg"
                alt="service"
                className="img-fluid"
              />
              <div className="service-content">
                <div className="service-icon">
                  <ImageWithBasePath
                    src="assets/img/icons/service-11.svg"
                    alt="icon"
                    className="img-fluid"
                  />
                </div>
                <div className="service-info">
                  <h3 className="custom-title">Common Illness</h3>
                  <p>
                    Reliable care for colds, fevers, infections, and other
                    common childhood illnesses.
                  </p>
                </div>
              </div>
            </div>
            {/* Service Item End */}
          </Slider>
        </div>
      </section>
      {/* Service Section End */}
    </>
  );
};

export default ServiceSectiion;
