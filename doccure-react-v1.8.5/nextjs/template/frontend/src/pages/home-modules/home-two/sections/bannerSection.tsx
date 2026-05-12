
import Link from "next/link";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import { all_routes } from "../../../../routes/all_routes";

const BannerSection = () => {
  return (
    <>
      {/* Banner */}
      <section className="banner-section-two">
        <div className="container">
          <div className="row align-items-end">
            <div className="col-xl-6">
              <div
                className="banner-content wow fadeInUp"
                data-wow-duration="1s"
              >
                <div className="banner-badge">
                  <span>Advanced Technology</span>
                  <p>Comprehensive diagnosis by top specialists.</p>
                </div>
                <h1>
                  Consult <span>Best Doctors</span> Your Nearby Location.
                </h1>
                <p>
                  Embark on your healing journey with Doccure, where finding
                  trusted doctors, booking appointments, and managing your
                  health
                </p>
                <Link href={all_routes.booking} className="btn btn-md btn-white">
                  <i className="isax isax-lock me-2" />
                  Book an Appointment
                </Link>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="banner-img wow fadeInUp" data-wow-duration="2s">
                <ImageWithBasePath
                  src="assets/img/banner/banner-02.png"
                  alt="banner"
                  className="img-fluid"
                />
                <div className="banner-user-call">
                  <span className="avatar">
                    <ImageWithBasePath
                      src="assets/img/patients/patient22.jpg"
                      alt="patient"
                      className="img-fluid rounded-circle"
                    />
                  </span>
                  <p>Calling.......</p>
                </div>
                <div className="call-items">
                  <Link href="#" className="item-1 item">
                    <i className="isax isax-video" />
                  </Link>
                  <Link href="#" className="item-2 item">
                    <i className="isax isax-call-slash" />
                  </Link>
                  <Link href="#" className="item-3 item">
                    <i className="isax isax-microphone-2" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/banner-01.png"
          alt="bg"
          className="img-fluid banner-bg-01"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-02.png"
          alt="bg"
          className="img-fluid banner-bg-02"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-03.png"
          alt="bg"
          className="img-fluid banner-bg-03"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-04.png"
          alt="bg"
          className="img-fluid banner-bg-04"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-05.png"
          alt="bg"
          className="img-fluid banner-bg-05"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-06.png"
          alt="bg"
          className="img-fluid banner-bg-06"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-07.png"
          alt="bg"
          className="img-fluid banner-bg-07"
        />
      </section>
      {/* Banner End */}
    </>
  );
};

export default BannerSection;
