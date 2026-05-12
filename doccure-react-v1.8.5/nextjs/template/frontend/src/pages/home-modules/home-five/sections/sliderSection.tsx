

const SliderSection = () => {
  return (
   <>
  {/* Start Slider Section */}
  <section
    className="slider-section slider-section-five wow fadeInUp"
    data-wow-duration="1s"
  >
    <div
      className="horizontal-slide slide-one d-flex"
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
  </section>
  {/* End Slider section */}
</>

  )
}

export default SliderSection