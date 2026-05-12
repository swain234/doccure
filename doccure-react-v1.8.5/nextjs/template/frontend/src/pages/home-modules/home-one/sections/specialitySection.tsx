"use client";
import { all_routes } from "../../../../routes/all_routes";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { useRef } from "react";
import Link from "next/link";

const SpecialitySection = () => {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false, // we use custom buttons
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
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <>
      {/* Speciality Section */}
      <section className="speciality-section section overflow-hidden">
        <div className="container">
          <div
            className="section-header section-header-one text-center wow slideInLeft"
            data-wow-duration="1s"
          >
            <div className="title">Top Specialties</div>
            <h2 className="section-title">
              Highlighting the{" "}
              <span className="text-primary">Care &amp; Support</span>
            </h2>
          </div>
          <div className="speciality-slider-info">
            <Slider ref={sliderRef} className="spciality-slider" {...settings}>
              <div
                className="slide-item wow zoomOutDown"
                data-wow-duration="1s"
              >
                <div className="spaciality-item">
                  <div className="spaciality-img">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-01.jpg"
                      alt="img"
                    />
                    <span className="spaciality-icon">
                      <ImageWithBasePath
                        src="assets/img/specialities/speciality-icon-01.svg"
                        alt="img"
                      />
                    </span>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorsGrid}>Cardiology</Link>
                  </h3>
                  <p className="mb-0">254 Doctors</p>
                </div>
              </div>
              <div
                className="slide-item wow zoomOutDown"
                data-wow-duration="1s"
              >
                <div className="spaciality-item">
                  <div className="spaciality-img">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-02.jpg"
                      alt="img"
                    />
                    <span className="spaciality-icon">
                      <ImageWithBasePath
                        src="assets/img/specialities/speciality-icon-02.svg"
                        alt="img"
                      />
                    </span>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorsGrid}>Orthopedics</Link>
                  </h3>
                  <p className="mb-0">151 Doctors</p>
                </div>
              </div>
              <div
                className="slide-item wow zoomOutDown"
                data-wow-duration="1s"
              >
                <div className="spaciality-item">
                  <div className="spaciality-img">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-03.jpg"
                      alt="img"
                    />
                    <span className="spaciality-icon">
                      <ImageWithBasePath
                        src="assets/img/specialities/speciality-icon-03.svg"
                        alt="img"
                      />
                    </span>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorsGrid}>Neurology</Link>
                  </h3>
                  <p className="mb-0">176 Doctors</p>
                </div>
              </div>
              <div
                className="slide-item wow zoomOutDown"
                data-wow-duration="1s"
              >
                <div className="spaciality-item">
                  <div className="spaciality-img">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-04.jpg"
                      alt="img"
                    />
                    <span className="spaciality-icon">
                      <ImageWithBasePath
                        src="assets/img/specialities/speciality-icon-04.svg"
                        alt="img"
                      />
                    </span>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorsGrid}>Pediatrics</Link>
                  </h3>
                  <p className="mb-0">124 Doctors</p>
                </div>
              </div>
              <div
                className="slide-item wow zoomOutDown"
                data-wow-duration="1s"
              >
                <div className="spaciality-item">
                  <div className="spaciality-img">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-05.jpg"
                      alt="img"
                    />
                    <span className="spaciality-icon">
                      <ImageWithBasePath
                        src="assets/img/specialities/speciality-icon-05.svg"
                        alt="img"
                      />
                    </span>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorsGrid}>Psychiatry</Link>
                  </h3>
                  <p className="mb-0">112 Doctors</p>
                </div>
              </div>
              <div
                className="slide-item wow zoomOutDown"
                data-wow-duration="1s"
              >
                <div className="spaciality-item">
                  <div className="spaciality-img">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-06.jpg"
                      alt="img"
                    />
                    <span className="spaciality-icon">
                      <ImageWithBasePath
                        src="assets/img/specialities/speciality-icon-06.svg"
                        alt="img"
                      />
                    </span>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorsGrid}>Endocrinology</Link>
                  </h3>
                  <p className="mb-0">104 Doctors</p>
                </div>
              </div>
              <div
                className="slide-item wow zoomOutDown"
                data-wow-duration="1s"
              >
                <div className="spaciality-item">
                  <div className="spaciality-img">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-07.jpg"
                      alt="img"
                    />
                    <span className="spaciality-icon">
                      <ImageWithBasePath
                        src="assets/img/specialities/speciality-icon-07.svg"
                        alt="img"
                      />
                    </span>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorsGrid}>Pulmonology</Link>
                  </h3>
                  <p className="mb-0">41 Doctors</p>
                </div>
              </div>
              <div
                className="slide-item wow zoomOutDown"
                data-wow-duration="1s"
              >
                <div className="spaciality-item">
                  <div className="spaciality-img">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-08.jpg"
                      alt="img"
                    />
                    <span className="spaciality-icon">
                      <ImageWithBasePath
                        src="assets/img/specialities/speciality-icon-08.svg"
                        alt="img"
                      />
                    </span>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorsGrid}>Urology</Link>
                  </h3>
                  <p className="mb-0">39 Doctors</p>
                </div>
              </div>
              <div
                className="slide-item wow zoomOutDown"
                data-wow-duration="1s"
              >
                <div className="spaciality-item">
                  <div className="spaciality-img">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-03.jpg"
                      alt="img"
                    />
                    <span className="spaciality-icon">
                      <ImageWithBasePath
                        src="assets/img/specialities/speciality-icon-03.svg"
                        alt="img"
                      />
                    </span>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorsGrid}>Neurology</Link>
                  </h3>
                  <p className="mb-0">176 Doctors</p>
                </div>
              </div>
            </Slider>
            <div className="slide-btn">
              <button
                type="button"
                className="slick-arrow spciality-prev"
                onClick={() => sliderRef.current?.slickPrev()}
              >
                <i className="isax isax-arrow-left" />
              </button>
              <button
                type="button"
                className="slick-arrow spciality-next"
                onClick={() => sliderRef.current?.slickNext()}
              >
                <i className="isax isax-arrow-right-1" />
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* /Speciality Section */}
    </>
  );
};

export default SpecialitySection;
