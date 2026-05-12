"use client";
import ImageWithBasePath from "../../../../components/image-with-base-path";

const ReasonsSection = () => {
  return (
    <>
      {/* Reasons Section */}
      <section className="reason-section section">
        <div className="container">
          <div
            className="section-header section-header-one text-center wow slideInLeft"
            data-wow-duration="1s"
          >
            <div className="title">Why Book With Us</div>
            <h2 className="section-title">
              {" "}
              Compelling <span className="text-primary">Reasons</span>to Choose
            </h2>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-lg-4 col-md-6">
              <div className="reason-item wow zoomIn" data-wow-duration="1s">
                <div className="avatar bg-soft-orange">
                  <i className="isax isax-tag-user5 text-orange" />
                </div>
                <h3 className="custom-title">Follow-Up Care</h3>
                <p>
                  We ensure continuity of care through regular follow-ups and
                  communication, helping you stay on track with health goals.
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="reason-item wow zoomIn" data-wow-duration="1s">
                <div className="avatar bg-soft-primary">
                  <i className="isax isax-voice-cricle text-primary" />
                </div>
                <h3 className="custom-title">Patient-Centered</h3>
                <p>
                  We prioritize your comfort and preferences, tailoring our
                  services to meet your individual needs and Care from Our
                  Experts
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="reason-item wow zoomIn" data-wow-duration="1s">
                <div className="avatar bg-light">
                  <i className="isax isax-wallet-add-15 text-cyan" />
                </div>
                <h3 className="custom-title">Convenient Access</h3>
                <p>
                  Easily book appointments online or through our dedicated
                  customer service team, with flexible hours to fit your
                  schedule.
                </p>
              </div>
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/reason-bg-one.png"
          alt="element"
          className="img-fluid element-01"
        />
        <ImageWithBasePath
          src="assets/img/bg/reason-bg-two.png"
          alt="element"
          className="img-fluid element-02"
        />
      </section>
      {/* /Reasons Section */}
    </>
  );
};

export default ReasonsSection;
