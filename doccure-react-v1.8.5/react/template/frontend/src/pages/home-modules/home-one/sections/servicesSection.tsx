import { Link } from "react-router"


const ServicesSection = () => {
  return (
   <>
  {/* Services Section */}
  <section className="services-section wow fadeOutDown" data-wow-duration="1s">
    <div
      className="horizontal-slide d-flex"
      data-direction="right"
      data-speed="slow"
    >
      <div className="slide-list d-flex gap-4">
        <div className="services-slide">
          <h6>
            <Link to="#">
              Multi Speciality Treatments &amp; Doctors
            </Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link to="#">Lab Testing Services</Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link to="#">Medecines &amp; Supplies</Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link to="#">Hospitals &amp; Clinics</Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link to="#">Health Care Services</Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link to="#">Talk to Doctors</Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link to="#">Home Care Services</Link>
          </h6>
        </div>
      </div>
    </div>
  </section>
  {/* /Services Section */}
</>

  )
}

export default ServicesSection