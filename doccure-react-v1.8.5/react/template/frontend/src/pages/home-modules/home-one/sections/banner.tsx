import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import CommonSelect from "../../../../components/common-select/commonSelect";
import { Speciality } from "../../../../core/data/json/selectOption";

const Banner = () => {
  return (
    <>
      {/* Home Banner */}
      <section className="banner-section banner-sec-one">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-7">
              <div
                className="banner-content wow fadeInUp"
                data-wow-duration="1s"
              >
                <div className="rating-appointment">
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
                      <ImageWithBasePath
                        className="border border-white"
                        src="assets/img/doctors/doctor-thumb-24.jpg"
                        alt="img"
                      />
                    </span>
                  </div>
                  <div>
                    <p className="mb-1 avatar-ttile">5K+ Appointments</p>
                    <div className="d-flex align-items-center">
                      <div className="d-flex align-items-center">
                        <i className="fa-solid fa-star me-1" />
                        <i className="fa-solid fa-star me-1" />
                        <i className="fa-solid fa-star me-1" />
                        <i className="fa-solid fa-star me-1" />
                        <i className="fa-solid fa-star me-1" />
                      </div>
                      <p className="rating ms-2">5.0 Ratings</p>
                    </div>
                  </div>
                </div>
                <h1 className="title">
                  Discover Health: Find Your Trusted{" "}
                  <span className="banner-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/video.svg"
                      alt="img"
                    />
                  </span>{" "}
                  Doctors Today
                </h1>
                <div
                  className="search-box-one wow fadeInDown"
                  data-wow-duration="1s"
                >
                  <form>
                    <div className="search-input search-line">
                      <div className="select-item">
                        <i className="isax isax-main-component5" />
                        <CommonSelect
                          options={Speciality}
                          className="select"
                          defaultValue={Speciality[0]}
                        />
                      </div>
                    </div>
                    <div className="search-input search-map-line">
                      <i className="isax isax-search-normal" />
                      <div className=" mb-0">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search for Medical Procedures, hospitals"
                        />
                      </div>
                    </div>
                    <div className="form-search-btn">
                      <button
                        className="btn btn-primary btn-primary-gradient"
                        type="submit"
                      >
                        Search
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="col-xl-5">
              <div
                className="banner-img position-relative wow zoomIn"
                data-wow-duration="1s"
              >
                <ImageWithBasePath
                  src="assets/img/banner/banner-doctor.svg"
                  className="img-fluid"
                  alt="patient-image"
                />
                <div className="call-info">
                  <div className="call-item">
                    <Link to="#" className="item-1 item">
                      <i className="isax isax-video" />
                    </Link>
                    <Link to="#" className="item-2 item">
                      <i className="isax isax-call-slash" />
                    </Link>
                    <Link to="#" className="item-3 item">
                      <i className="isax isax-microphone-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="banner-bg">
          <ImageWithBasePath
            src="assets/img/bg/banner-element-01.png"
            alt="img"
            className="banner-element-01"
          />
          <ImageWithBasePath
            src="assets/img/bg/banner-element-02.png"
            alt="img"
            className="banner-element-02"
          />
          <ImageWithBasePath
            src="assets/img/bg/banner-element-03.png"
            alt="img"
            className="banner-element-03"
          />
          <ImageWithBasePath
            src="assets/img/bg/banner-star.svg"
            alt="img"
            className="banner-element-04"
          />
          <ImageWithBasePath
            src="assets/img/bg/banner-star.svg"
            alt="img"
            className="banner-element-05"
          />
          <ImageWithBasePath
            src="assets/img/bg/banner-star.svg"
            alt="img"
            className="banner-element-06"
          />
        </div>
      </section>
      {/* /Home Banner */}
    </>
  );
};

export default Banner;
