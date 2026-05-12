
import Link from "next/link"
import ImageWithBasePath from "../../../../components/image-with-base-path"
import { all_routes } from "../../../../routes/all_routes"


const ServiceSection = () => {
  return (
   <>
  {/* Service Section */}
  <section className="section service-section">
    <div className="container">
      <div className="row g-4">
        {/* Service Item */}
        <div className="col-xl-2 col-lg-4 col-sm-6 d-flex">
          <div
            className="services-item-two bg-primary-transparent w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="1s"
          >
            <div className="service-icon">
              <ImageWithBasePath
                src="assets/img/icons/booking.svg"
                alt="booking"
                className="img-fluid"
              />
            </div>
            <h3>
              <Link href={all_routes.booking}>Book Appointment</Link>
            </h3>
          </div>
        </div>
        {/* Service Item End */}
        {/* Service Item */}
        <div className="col-xl-2 col-lg-4 col-sm-6 d-flex">
          <div
            className="services-item-two bg-success-transparent w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="2s"
          >
            <div className="service-icon">
              <ImageWithBasePath
                src="assets/img/icons/lab.svg"
                alt="lab"
                className="img-fluid"
              />
            </div>
            <h3>
              <Link href={all_routes.home12}>Lab Testing Services</Link>
            </h3>
          </div>
        </div>
        {/* Service Item End */}
        {/* Service Item */}
        <div className="col-xl-2 col-lg-4 col-sm-6 d-flex">
          <div
            className="services-item-two bg-pink-transparent w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="3s"
          >
            <div className="service-icon">
              <ImageWithBasePath
                src="assets/img/icons/doctor.svg"
                alt="booking"
                className="img-fluid"
              />
            </div>
            <h3>
              <Link href={all_routes.doctorsGrid}>Talk to Doctor’s</Link>
            </h3>
          </div>
        </div>
        {/* Service Item End */}
        {/* Service Item */}
        <div className="col-xl-2 col-lg-4 col-sm-6 d-flex">
          <div
            className="services-item-two bg-gray-transparent w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="4s"
          >
            <div className="service-icon">
              <ImageWithBasePath
                src="assets/img/icons/health-care.svg"
                alt="health care"
                className="img-fluid"
              />
            </div>
            <h3>
              <Link href={all_routes.home}>Health Care Services</Link>
            </h3>
          </div>
        </div>
        {/* Service Item End */}
        {/* Service Item */}
        <div className="col-xl-2 col-lg-4 col-sm-6 d-flex">
          <div
            className="services-item-two bg-secondary-transparent w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="5s"
          >
            <div className="service-icon">
              <ImageWithBasePath
                src="assets/img/icons/medicine.svg"
                alt="medicine"
                className="img-fluid"
              />
            </div>
            <h3>
              <Link href={all_routes.home13}>Medicines &amp; Supplies</Link>
            </h3>
          </div>
        </div>
        {/* Service Item End */}
        {/* Service Item */}
        <div className="col-xl-2 col-lg-4 col-sm-6 d-flex">
          <div
            className="services-item-two bg-orange-transparent w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="6s"
          >
            <div className="service-icon">
              <ImageWithBasePath
                src="assets/img/icons/home-care.svg"
                alt="home care"
                className="img-fluid"
              />
            </div>
            <h3>
              <Link href={all_routes.home9}>Home Care Services</Link>
            </h3>
          </div>
        </div>
        {/* Service Item End */}
      </div>
    </div>
  </section>
  {/* Service Section End */}
</>

  )
}

export default ServiceSection