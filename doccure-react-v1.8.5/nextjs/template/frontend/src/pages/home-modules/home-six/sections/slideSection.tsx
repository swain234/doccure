

const SlideSection = () => {
  return (
   <>
  {/* Start Slide */}
  <div
    className="horizontal-slide slide-one slide-six d-flex"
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
  {/* End Slide */}
</>

  )
}

export default SlideSection