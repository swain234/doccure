
import Link from "next/link"
import ImageWithBasePath from "../../../../components/image-with-base-path"
import { all_routes } from "../../../../routes/all_routes"

const DoctorSection = () => {
  return (
   <>
  {/* Doctor Section */}
  <section className="section doctor-section-two">
    <div className="container">
      {/* Section Header */}
      <div className="section-header section-header-two">
        <div className="section-sub-title">
          <ImageWithBasePath src="assets/img/icons/section-icon.svg" alt="icon" />
          Our Team
        </div>
        <h2 className="section-title mb-0">
          Top Specialists <span>Dedicated to Your Care</span>
        </h2>
      </div>
      {/* Section Header End */}
      <div className="row g-4">
        <div
          className="col-xl-3 col-md-6 wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          {/* Doctor Widget */}
          <div className="doctor-item-two">
            <div className="doctor-image">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  className="img-fluid"
                  alt="doctor"
                  src="assets/img/doctors/general-01.jpg"
                />
              </Link>
            </div>
            <div className="doctor-content">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. Hattie Driskell</Link>
              </h3>
              <p className="speciality">Orthopedic</p>
              <div className="available-info">
                <p>
                  <i className="isax isax-location me-1" />
                  Los Angeles, CA
                </p>
                <span className="badge bg-success">
                  <i className="fa-solid fa-circle fs-5 me-1" />
                  Available
                </span>
              </div>
              <Link href={all_routes.booking} className="btn btn-md btn-light w-100">
                <i className="isax isax-calendar-1 me-2" />
                Book Now
              </Link>
            </div>
          </div>
          {/* Doctor Widget End */}
        </div>
        <div
          className="col-xl-3 col-md-6 wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          {/* Doctor Widget */}
          <div className="doctor-item-two">
            <div className="doctor-image">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  className="img-fluid"
                  alt="doctor"
                  src="assets/img/doctors/general-02.jpg"
                />
              </Link>
            </div>
            <div className="doctor-content">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. Calvin Haley</Link>
              </h3>
              <p className="speciality">Dentist</p>
              <div className="available-info">
                <p>
                  <i className="isax isax-location me-1" />
                  Austin, TX
                </p>
                <span className="badge bg-success">
                  <i className="fa-solid fa-circle fs-5 me-1" />
                  Available
                </span>
              </div>
              <Link href={all_routes.booking} className="btn btn-md btn-light w-100">
                <i className="isax isax-calendar-1 me-2" />
                Book Now
              </Link>
            </div>
          </div>
          {/* Doctor Widget End */}
        </div>
        <div
          className="col-xl-3 col-md-6 wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          {/* Doctor Widget */}
          <div className="doctor-item-two">
            <div className="doctor-image">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  className="img-fluid"
                  alt="doctor"
                  src="assets/img/doctors/general-03.jpg"
                />
              </Link>
            </div>
            <div className="doctor-content">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. Lisa Labonte</Link>
              </h3>
              <p className="speciality">Neurologist</p>
              <div className="available-info">
                <p>
                  <i className="isax isax-location me-1" />
                  Newyork, USA
                </p>
                <span className="badge bg-success">
                  <i className="fa-solid fa-circle fs-5 me-1" />
                  Available
                </span>
              </div>
              <Link href={all_routes.booking} className="btn btn-md btn-light w-100">
                <i className="isax isax-calendar-1 me-2" />
                Book Now
              </Link>
            </div>
          </div>
          {/* Doctor Widget End */}
        </div>
        <div
          className="col-xl-3 col-md-6 wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          {/* Doctor Widget */}
          <div className="doctor-item-two">
            <div className="doctor-image">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  className="img-fluid"
                  alt="doctor"
                  src="assets/img/doctors/general-04.jpg"
                />
              </Link>
            </div>
            <div className="doctor-content">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. James Davidson</Link>
              </h3>
              <p className="speciality">Immunologist</p>
              <div className="available-info">
                <p>
                  <i className="isax isax-location me-1" />
                  Waipahu, HI
                </p>
                <span className="badge bg-success">
                  <i className="fa-solid fa-circle fs-5 me-1" />
                  Available
                </span>
              </div>
              <Link href={all_routes.booking} className="btn btn-md btn-light w-100">
                <i className="isax isax-calendar-1 me-2" />
                Book Now
              </Link>
            </div>
          </div>
          {/* Doctor Widget End */}
        </div>
      </div>
    </div>
    <ImageWithBasePath
      src="assets/img/bg/doctor-bg-01.png"
      alt="bg"
      className="img-fluid doctor-bg-01"
    />
    <ImageWithBasePath
      src="assets/img/bg/about-bg.png"
      alt="bg"
      className="img-fluid doctor-bg-02"
    />
  </section>
  {/* Doctor Section End */}
</>

  )
}

export default DoctorSection