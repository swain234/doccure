const SliderSection = () => {
  return (
    <>
      {/* Slider Section */}
      <section className="slider-section wow fadeInUp" data-wow-duration="1s">
        <div
          className="horizontal-slide slide-one bg-primary d-flex"
          data-direction="left"
          data-speed="slow"
        >
          <div className="slide-list d-flex gap-4">
            <div className="services-slide">
              <h3>Certified Medical Professionals</h3>
            </div>
            <div className="services-slide">
              <h3>Advanced Diagnostic Tools</h3>
            </div>
            <div className="services-slide">
              <h3>Online Appointment Booking</h3>
            </div>
            <div className="services-slide">
              <h3>Electronic Health Records</h3>
            </div>
          </div>
        </div>
        <div
          className="horizontal-slide slide-two bg-dark d-flex"
          data-direction="right"
          data-speed="slow"
        >
          <div className="slide-list d-flex gap-4">
            <div className="services-slide">
              <h3>Fast Reports &amp; Test Results</h3>
            </div>
            <div className="services-slide">
              <h3>Telemedicine Consultations</h3>
            </div>
            <div className="services-slide">
              <h3>Health Monitoring &amp; Follow-Ups</h3>
            </div>
            <div className="services-slide">
              <h3>Emergency &amp; Critical Care</h3>
            </div>
          </div>
        </div>
      </section>
      {/* Slider Section End */}
    </>
  );
};

export default SliderSection;
