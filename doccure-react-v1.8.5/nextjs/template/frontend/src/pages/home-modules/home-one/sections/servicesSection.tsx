"use client";

import Link from "next/link";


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
            <Link href="#">
              Multi Speciality Treatments &amp; Doctors
            </Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link href="#">Lab Testing Services</Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link href="#">Medecines &amp; Supplies</Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link href="#">Hospitals &amp; Clinics</Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link href="#">Health Care Services</Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link href="#">Talk to Doctors</Link>
          </h6>
        </div>
        <div className="services-slide">
          <h6>
            <Link href="#">Home Care Services</Link>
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