import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";


const BannerSection = () => {
  return (
    <>
      {/* Home Banner */}
      <section className="banner-section-ten">
        <div className="container">
          <div className="row align-items-end">
            <div className="col-lg-7">
              <div
                className="banner-content wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <h1>
                  Your Journey to <span>Parenthood</span> Begins Here
                </h1>
                <p>
                  A gentle beginning to the family you’ve always dreamed of,
                  supported by compassionate care and expert guidance at every
                  step.
                </p>
                <div className="banner-btns">
                  <Link href={all_routes.booking} className="btn btn-secondary">
                    <i className="isax isax-calendar-edit me-2" />
                    Book Consultation
                  </Link>
                  <Link href={all_routes.search1} className="btn btn-primary">
                    <i className="isax isax-calendar-edit me-2" />
                    Search Specialist
                  </Link>
                </div>
                <div className="banner-user">
                  <div className="avatar-list-stacked">
                    <span className="avatar">
                      <ImageWithBasePath
                        src="assets/img/patients/patient24.jpg"
                        alt="patient"
                        className="img-fluid rounded-circle"
                      />
                    </span>
                    <span className="avatar">
                      <ImageWithBasePath
                        src="assets/img/patients/patient25.jpg"
                        alt="patient"
                        className="img-fluid rounded-circle"
                      />
                    </span>
                    <span className="avatar">
                      <ImageWithBasePath
                        src="assets/img/patients/patient26.jpg"
                        alt="patient"
                        className="img-fluid rounded-circle"
                      />
                    </span>
                    <span className="avatar">
                      <ImageWithBasePath
                        src="assets/img/patients/patient27.jpg"
                        alt="patient"
                        className="img-fluid rounded-circle"
                      />
                    </span>
                    <Link href="#" className="avatar avatar-rounded avatar-text">
                      10k+
                    </Link>
                  </div>
                  <p>A trusted partner in every patient's fertility journey.</p>
                </div>
                <Link href={all_routes.booking}>
                  <button
                    className="animate-button"
                    data-text="Book Appointment . Book Appointment"
                  >
                    <p className="button-text" />
                    <span className="button-circle">
                      <i className="isax isax-arrow-right-1" />
                    </span>
                  </button>
                </Link>
                <ImageWithBasePath
                  src="assets/img/icons/test.svg"
                  alt="icon"
                  className="banner-img"
                />
              </div>
            </div>
            <div className="col-lg-5">
              <div
                className="banner-img wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <ImageWithBasePath
                  src="assets/img/banner/banner-04.png"
                  className="img-fluid banner-image"
                  alt="banner"
                />
                <ImageWithBasePath
                  src="assets/img/bg/banner-17.png"
                  alt="icon"
                  className="banner-bg-07"
                />
                <ImageWithBasePath
                  src="assets/img/bg/plus-bg.png"
                  alt="icon"
                  className="banner-bg-08"
                />
              </div>
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/banner-11.png"
          alt="bg"
          className="banner-bg-01"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-12.png"
          alt="bg"
          className="banner-bg-02"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-13.png"
          alt="bg"
          className="banner-bg-03"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-14.png"
          alt="bg"
          className="banner-bg-04"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-15.png"
          alt="bg"
          className="banner-bg-05"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-16.png"
          alt="bg"
          className="banner-bg-06"
        />
      </section>
      {/* Home Banner End */}
    </>
  );
};

export default BannerSection;
