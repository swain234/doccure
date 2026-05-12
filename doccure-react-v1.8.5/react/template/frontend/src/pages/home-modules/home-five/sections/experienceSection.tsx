import CommonDatePicker from "@/components/common-date-picker/commonDatePicker";
import CommonTimePicker from "@/components/common-time-pickers/CommonTimePicker";
import ImageWithBasePath from "@/components/image-with-base-path";
import { Link } from "react-router";

const ExperienceSection = () => {
  return (
    <>
      {/* Start Experience Section */}
      <section className="experience-section-five section">
        <div className="container">
          {/* start row */}
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="section-header section-header-five">
                <h2 className="section-title">
                  Experience <br /> Excellence with{" "}
                  <span>Modern Facilities.</span>{" "}
                </h2>
                <p>
                  Advance and enhance patient care with cutting-edge solutions
                  and expert precision effortlessly.
                </p>
              </div>
              <Link
                to="#"
                className="btn btn-white d-inline-flex align-items-center gap-2"
              >
                {" "}
                Start Booking <i className="isax isax-arrow-right-1" />{" "}
              </Link>
            </div>
            <div className="col-lg-6">
              <form action="#" className="form">
                <h3 className="title">
                  Have questions? <br /> Get in touch!
                </h3>
                <div className="form-wrap">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                  />
                </div>
                <div className="form-wrap">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                  />
                </div>
                <div className="form-wrap">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Service Category"
                  />
                </div>
                <div className="form-wrap">
                  <div className="form-icon">
                    <CommonDatePicker placeholder="dd/mm/yyyy" />
                  </div>
                </div>
                <div className="form-wrap">
                  <div className="form-icon">
                    <CommonTimePicker />
                  </div>
                </div>
                <div className="form-btn">
                  <button type="submit" className="btn btn-primary">
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
          {/* end row */}
        </div>
        <ImageWithBasePath
          src="assets/img/icons/star-icon.png"
          alt="star"
          className="img-1 star-5"
        />
        <ImageWithBasePath
          src="assets/img/icons/star-icon.png"
          alt="star"
          className="img-2 star-5"
        />
      </section>
      {/* Start Experience Section */}
    </>
  );
};

export default ExperienceSection;
