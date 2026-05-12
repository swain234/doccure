"use client";
import { all_routes } from "../../../../routes/all_routes";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import FavIcon from "../../../../components/fav-icon/favIcon";
import Link from "next/link";

const DoctorSection = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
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
      {/* Doctor Section */}
      <section className="doctor-section section">
        <div className="container">
          <div
            className="section-header section-header-one text-center wow slideInLeft"
            data-wow-duration="1s"
          >
            <div className="title">Featured Doctors</div>
            <h2 className="section-title">
              {" "}
              Our <span className="text-primary">Highlighted </span>Doctor
            </h2>
          </div>
          <Slider className="doctors-slider" {...settings}>
            {/* Item 1 */}
            <div className="slide-item wow fadeOutDown" data-wow-duration="1s">
              <div className="card doctor-item">
                <div className="card-img card-img-hover">
                  <Link href={all_routes.doctorProfile1}>
                    <ImageWithBasePath
                      src="assets/img/doctor-grid/doctor-grid-01.jpg"
                      alt=""
                    />
                  </Link>
                  <div className="grid-overlay-item">
                    <span className="badge bg-orange">
                      <i className="fa-solid fa-star me-1" />
                      5.0
                    </span>
                    <FavIcon/>
                  </div>
                </div>
                <div className="card-body p-0">
                  <div className="d-flex active-bar">
                    <Link href="#" className="text-indigo fw-medium fs-14">
                      Psychologist
                    </Link>
                    <span className="badge bg-success-light d-inline-flex align-items-center">
                      <i className="fa-solid fa-circle fs-5 me-1" />
                      Available
                    </span>
                  </div>
                  <div className="doctor-info">
                    <div className="doctor-info-detail">
                      <h3 className="mb-1 custom-title">
                        <Link href={all_routes.doctorProfile1}>
                          Dr. Michael Brown
                        </Link>
                      </h3>
                      <div className="doctor-location">
                        <p className="location-title">
                          <i className="isax isax-location me-2" />
                          Minneapolis, MN
                        </p>
                        <i className="fa-solid fa-circle dot" />
                        <span className="location-date">30 Min</span>
                      </div>
                    </div>
                    <div className="doctor-footer">
                      <div>
                        <p className="mb-1">Consultation Fees</p>
                        <div className="price">$650</div>
                      </div>
                      <Link
                        href={all_routes.booking}
                        className="btn btn-md book-btn"
                      >
                        <i className="isax isax-calendar-1 icon-1" />
                        <i className="isax isax-export-3 icon-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Item 2 */}
            <div className="slide-item wow fadeOutDown" data-wow-duration="1s">
              <div className="card doctor-item">
                <div className="card-img card-img-hover">
                  <Link href={all_routes.doctorProfile1}>
                    <ImageWithBasePath
                      src="assets/img/doctor-grid/doctor-grid-02.jpg"
                      alt=""
                    />
                  </Link>
                  <div className="grid-overlay-item">
                    <span className="badge bg-orange">
                      <i className="fa-solid fa-star me-1" />
                      4.6
                    </span>
                 <FavIcon/>
                  </div>
                </div>
                <div className="card-body p-0">
                  <div className="active-bar active-bar-pink">
                    <Link
                      href={all_routes.booking1}
                      className="text-pink fw-medium fs-14"
                    >
                      Pediatrician
                    </Link>
                    <span className="badge bg-success-light d-inline-flex align-items-center">
                      <i className="fa-solid fa-circle fs-5 me-1" />
                      Available
                    </span>
                  </div>
                  <div className="doctor-info">
                    <div className="doctor-info-detail">
                      <h3 className="mb-1 custom-title">
                        <Link href={all_routes.doctorProfile1}>
                          Dr. Nicholas Tello
                        </Link>
                      </h3>
                      <div className="doctor-location">
                        <p className="location-title">
                          <i className="isax isax-location me-2" />
                          Ogden, IA
                        </p>
                        <i className="fa-solid fa-circle dot" />
                        <span className="location-date">60 Min</span>
                      </div>
                    </div>
                    <div className="doctor-footer">
                      <div>
                        <p className="mb-1">Consultation Fees</p>
                        <div className="price">$350</div>
                      </div>
                      <Link
                        href={all_routes.booking}
                        className="btn btn-md book-btn"
                      >
                        <i className="isax isax-calendar-1 icon-1" />
                        <i className="isax isax-export-3 icon-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Item 3 */}
            <div className="slide-item wow fadeOutDown" data-wow-duration="1s">
              <div className="card doctor-item">
                <div className="card-img card-img-hover">
                  <Link href={all_routes.doctorProfile1}>
                    <ImageWithBasePath
                      src="assets/img/doctor-grid/doctor-grid-03.jpg"
                      alt=""
                    />
                  </Link>
                  <div className="grid-overlay-item">
                    <span className="badge bg-orange">
                      <i className="fa-solid fa-star me-1" />
                      4.8
                    </span>
                 <FavIcon/>
                  </div>
                </div>
                <div className="card-body p-0">
                  <div className="active-bar active-bar-teal">
                    <Link href="#" className="text-teal fw-medium fs-14">
                      Neurologist
                    </Link>
                    <span className="badge bg-success-light d-inline-flex align-items-center">
                      <i className="fa-solid fa-circle fs-5 me-1" />
                      Available
                    </span>
                  </div>
                  <div className="doctor-info">
                    <div className="doctor-info-detail">
                      <h3 className="mb-1 custom-title">
                        <Link href={all_routes.doctorProfile1}>
                          Dr. Harold Bryant
                        </Link>
                      </h3>
                      <div className="doctor-location">
                        <p className="location-title">
                          <i className="isax isax-location me-2" />
                          Winona, MS
                        </p>
                        <i className="fa-solid fa-circle dot" />
                        <span className="location-date">30 Min</span>
                      </div>
                    </div>
                    <div className="doctor-footer">
                      <div>
                        <p className="mb-1">Consultation Fees</p>
                        <div className="price">$500</div>
                      </div>
                      <Link
                        href={all_routes.booking}
                        className="btn btn-md book-btn"
                      >
                        <i className="isax isax-calendar-1 icon-1" />
                        <i className="isax isax-export-3 icon-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Item 4 */}
            <div className="slide-item wow fadeOutDown" data-wow-duration="1s">
              <div className="card doctor-item">
                <div className="card-img card-img-hover">
                  <Link href={all_routes.doctorProfile1}>
                    <ImageWithBasePath
                      src="assets/img/doctor-grid/doctor-grid-04.jpg"
                      alt=""
                    />
                  </Link>
                  <div className="grid-overlay-item">
                    <span className="badge bg-orange">
                      <i className="fa-solid fa-star me-1" />
                      4.8
                    </span>
                 <FavIcon/>
                  </div>
                </div>
                <div className="card-body p-0">
                  <div className="active-bar active-bar-info">
                    <Link href="#" className="text-info fw-medium fs-14">
                      Cardiologist
                    </Link>
                    <span className="badge bg-success-light d-inline-flex align-items-center">
                      <i className="fa-solid fa-circle fs-5 me-1" />
                      Available
                    </span>
                  </div>
                  <div className="doctor-info">
                    <div className="doctor-info-detail">
                      <h3 className="mb-1 custom-title">
                        <Link href={all_routes.doctorProfile1}>
                          Dr. Sandra Jones
                        </Link>
                      </h3>
                      <div className="doctor-location">
                        <p className="location-title">
                          <i className="isax isax-location me-2" />
                          Beckley, WV
                        </p>
                        <i className="fa-solid fa-circle dot" />
                        <span className="location-date">30 Min</span>
                      </div>
                    </div>
                    <div className="doctor-footer">
                      <div>
                        <p className="mb-1">Consultation Fees</p>
                        <div className="price">$550</div>
                      </div>
                      <Link
                        href={all_routes.booking}
                        className="btn btn-md book-btn"
                      >
                        <i className="isax isax-calendar-1 icon-1" />
                        <i className="isax isax-export-3 icon-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Item 5 */}
            <div className="slide-item wow fadeOutDown" data-wow-duration="1s">
              <div className="card doctor-item">
                <div className="card-img card-img-hover">
                  <Link href={all_routes.doctorProfile1}>
                    <ImageWithBasePath
                      src="assets/img/doctor-grid/doctor-grid-05.jpg"
                      alt=""
                    />
                  </Link>
                  <div className="grid-overlay-item d-flex align-items-center justify-content-between">
                    <span className="badge bg-orange">
                      <i className="fa-solid fa-star me-1" />
                      4.2
                    </span>
                 <FavIcon/>
                  </div>
                </div>
                <div className="card-body p-0">
                  <div className="active-bar active-bar-teal">
                    <Link href="#" className="text-teal fw-medium fs-14">
                      Neurologist
                    </Link>
                    <span className="badge bg-success-light d-inline-flex align-items-center">
                      <i className="fa-solid fa-circle fs-5 me-1" />
                      Available
                    </span>
                  </div>
                  <div className="doctor-info">
                    <div className="doctor-info-detail">
                      <h3 className="mb-1 custom-title">
                        <Link href={all_routes.doctorProfile1}>
                          Dr. Charles Scott
                        </Link>
                      </h3>
                      <div className="doctor-location">
                        <p className="location-title">
                          <i className="isax isax-location me-2" />
                          Hamshire, TX
                        </p>
                        <i className="fa-solid fa-circle dot" />
                        <span className="location-date">30 Min</span>
                      </div>
                    </div>
                    <div className="doctor-footer">
                      <div>
                        <p className="mb-1">Consultation Fees</p>
                        <div className="price">$600</div>
                      </div>
                      <Link
                        href={all_routes.booking}
                        className="btn btn-md book-btn"
                      >
                        <i className="isax isax-calendar-1 icon-1" />
                        <i className="isax isax-export-3 icon-2" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Slider>
        </div>
      </section>
      {/* /Doctor Section */}
    </>
  );
};

export default DoctorSection;
