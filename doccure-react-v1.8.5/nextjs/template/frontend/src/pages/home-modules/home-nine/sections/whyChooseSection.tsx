import ImageWithBasePath from "@/components/image-with-base-path";
// import videoSrc from "@/assets/img/video/video.mp4";

const WhyChooseSection = () => {
  return (
    <>
      {/* Why Choose Section Start */}
      <section className="whychoose-section-nine section">
        <div className="container">
          <div
            className="section-header section-header-nine text-center wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="title">
              <span className="dot" />
              WHY CHOOSE US
            </div>
            <h2 className="section-title">
              {" "}
              Your{" "}
              <span className="text-primary text-decoration-underline">
                Trusted
              </span>{" "}
              Homecare Partner{" "}
            </h2>
          </div>
          {/* start row */}
          <div className="row">
            {/* Left Item */}
            <div className="col-lg-3">
              <div
                className="choose-item-nine wow fadeInUp"
                data-wow-duration="1s"
              >
                <h3 className="custom-title">
                  Medical &amp; Non-Medical Services
                </h3>
                <p className="description">
                  From nursing and therapy to companionship and daily assistance
                </p>
              </div>
              <div
                className="choose-item-nine wow fadeInUp"
                data-wow-duration="2s"
              >
                <h3 className="custom-title">
                  Modern Monitoring &amp; Health Tracking
                </h3>
                <p className="description">
                  Technology-enabled tracking, digital reports, medication
                  reminders
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="choose-img-nine">
                <ImageWithBasePath
                  src="assets/img/about/choose-img-one.jpg"
                  alt="choose-img"
                  className="img-fluid img-one d-none"
                />
                <video id="video" playsInline autoPlay muted loop>
                   <source src="assets/img/video/video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
            <div className="col-lg-3">
              <div
                className="choose-item-nine right-item wow fadeInUp"
                data-wow-duration="1s"
              >
                <h3 className="custom-title">Family-Centered Care Approach</h3>
                <p className="description">
                  We focus on comfort, dignity, independence, and building trust
                </p>
              </div>
              <div
                className="choose-item-nine right-item wow fadeInUp"
                data-wow-duration="2s"
              >
                <h3 className="custom-title">24/7 Support &amp; Emergency</h3>
                <p className="description">
                  Round-the-clock care, monitoring, and helpline for safety at
                  all times.
                </p>
              </div>
            </div>
            {/* right Item */}
          </div>
          {/* end row */}
          {/* start row */}
          <div className="row choose-step-nine g-3 justify-content-center">
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="choose-step wow fadeInUp" data-wow-duration="1s">
                <div className="step-icon">
                  <ImageWithBasePath
                    src="assets/img/bg/choose-step-bg.png"
                    alt="choose-img"
                    className="img-fluid bg-one"
                  />
                  <ImageWithBasePath
                    src="assets/img/icons/step-icon-1.png"
                    alt="choose-img"
                    className="img-fluid icon"
                  />
                </div>
                <div className="step-content">
                  <span className="level">Step 1</span>
                  <h3 className="custom-title">Select Your Service</h3>
                  <p>
                    Choose from nursing care, elder care, therapy, or medical
                    assistance your specific needs.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="choose-step wow fadeInUp" data-wow-duration="2s">
                <div className="step-icon">
                  <ImageWithBasePath
                    src="assets/img/bg/choose-step-bg.png"
                    alt="choose-img"
                    className="img-fluid bg-one"
                  />
                  <ImageWithBasePath
                    src="assets/img/icons/step-icon-2.png"
                    alt="choose-img"
                    className="img-fluid icon"
                  />
                </div>
                <div className="step-content">
                  <span className="level">Step 2</span>
                  <h3 className="custom-title">Choose Date &amp; Time</h3>
                  <p>
                    Pick your preferred date and time , and we’ll certified
                    caregiver and share booking details.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-6">
              <div className="choose-step wow fadeInUp" data-wow-duration="3s">
                <div className="step-icon">
                  <ImageWithBasePath
                    src="assets/img/bg/choose-step-bg.png"
                    alt="choose-img"
                    className="img-fluid bg-one"
                  />
                  <ImageWithBasePath
                    src="assets/img/icons/step-icon-3.png"
                    alt="choose-img"
                    className="img-fluid icon"
                  />
                </div>
                <div className="step-content">
                  <span className="level">Step 3</span>
                  <h3 className="custom-title">Care Begins at Home</h3>
                  <p>
                    Our professional caregiver arrives at your location and
                    starts personalized care with full support.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* end row */}
        </div>
        <ImageWithBasePath
          src="assets/img/bg/choose-bg-5.png"
          alt="choose"
          className="img-fluid choose-bg-5"
        />
      </section>
      {/* Why Choose Section Start*/}
    </>
  );
};

export default WhyChooseSection;
