  "use client";

const SliderSection = () => {
  return (
    <>
  {/* Slider Section */}
  <section className="slider-section-four wow fadeInUp" data-wow-duration="1s">
    <div
      className="horizontal-slide slide-three d-flex"
      data-direction="left"
      data-speed="slow"
    >
      <div className="slide-list d-flex gap-4">
        <div className="services-slide">
          <h3>Certified Medical Professionals</h3>
        </div>
        <div className="services-slide">
          <h3>Specialized Child Focused Expertise</h3>
        </div>
        <div className="services-slide">
          <h3>Preventive &amp; Holistic Care</h3>
        </div>
        <div className="services-slide">
          <h3>Safe &amp; Hygienic Facilities</h3>
        </div>
      </div>
    </div>
    <div
      className="horizontal-slide slide-four d-flex"
      data-direction="right"
      data-speed="slow"
    >
      <div className="slide-list d-flex gap-4">
        <div className="services-slide">
          <h3>Early Diagnosis &amp; Developmental</h3>
        </div>
        <div className="services-slide">
          <h3>Telemedicine Consultations</h3>
        </div>
        <div className="services-slide">
          <h3>Specialized Child Focused Expertise</h3>
        </div>
        <div className="services-slide">
          <h3>Emergency &amp; Critical Care</h3>
        </div>
      </div>
    </div>
  </section>
  {/* Slider Section End */}
</>

  )
}

export default SliderSection