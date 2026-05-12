"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const DoctorSection = () => {
  return (
  <>
  {/* Doctor Scetion */}
  <section className="doctor-section-four section">
    <div className="container">
      <div className="section-header section-header-four text-center">
        <div className="section-sub-title">Team Members</div>
        <h2 className="section-title">
          Meet Our <span>Professionals</span>
        </h2>
      </div>
      <div className="row g-4">
        {/* Doctor Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="doctor-item-four flex-fill">
            <div className="doctor-image">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  src="assets/img/doctors/pediatric-doctor-01.png"
                  alt="doctor"
                  className="img-fluid"
                />
              </Link>
            </div>
            <div className="doctor-info">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. David Brooks</Link>
              </h3>
              <p>Pediatric Specialist</p>
            </div>
          </div>
        </div>
        {/* Doctor Item End */}
        {/* Doctor Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="doctor-item-four flex-fill">
            <div className="doctor-image">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  src="assets/img/doctors/pediatric-doctor-02.png"
                  alt="doctor"
                  className="img-fluid"
                />
              </Link>
            </div>
            <div className="doctor-info">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. Jessica Nguyen</Link>
              </h3>
              <p>Senior Pediatric Consultant</p>
            </div>
          </div>
        </div>
        {/* Doctor Item End */}
        {/* Doctor Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="doctor-item-four flex-fill">
            <div className="doctor-image">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  src="assets/img/doctors/pediatric-doctor-03.png"
                  alt="doctor"
                  className="img-fluid"
                />
              </Link>
            </div>
            <div className="doctor-info">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. Liam Anderson</Link>
              </h3>
              <p>Adolescent Health Consultant</p>
            </div>
          </div>
        </div>
        {/* Doctor Item End */}
        {/* Doctor Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="doctor-item-four flex-fill">
            <div className="doctor-image">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  src="assets/img/doctors/pediatric-doctor-04.png"
                  alt="doctor"
                  className="img-fluid"
                />
              </Link>
            </div>
            <div className="doctor-info">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. Emily Carter</Link>
              </h3>
              <p>Pediatric Nutrition</p>
            </div>
          </div>
        </div>
        {/* Doctor Item End */}
      </div>
    </div>
  </section>
  {/* Doctor Section End */}
</>

  )
}

export default DoctorSection