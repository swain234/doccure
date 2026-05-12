import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const TeamSection = () => {
  return (
    <>
  {/* Team Scetion */}
  <section className="team-section-ten section">
    <div className="container">
      <div className="section-header section-header-ten">
        <div className="section-sub-title">
          <span className="sec-circle" aria-hidden="true" />
          Doctors
        </div>
        <h2 className="section-title">Meet Our Fertility Specialists</h2>
      </div>
      <div className="row g-4">
        {/* Doctor Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="team-item-ten flex-fill">
            <div className="team-img">
              <ImageWithBasePath
                src="assets/img/team/team-img-1.png"
                alt="doctor"
                className="img-fluid"
              />
              <div className="team-icon">
                <ImageWithBasePath
                  src="assets/img/icons/fertility.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="team-content">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. Diana Williams</Link>
              </h3>
              <p>Embryologist</p>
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
          <div className="team-item-ten flex-fill">
            <div className="team-img">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  src="assets/img/team/team-img-2.png"
                  alt="doctor"
                  className="img-fluid"
                />
              </Link>
              <div className="team-icon">
                <ImageWithBasePath
                  src="assets/img/icons/fertility.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="team-content">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. Ryan Elliott</Link>
              </h3>
              <p>Cryobiologist</p>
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
          <div className="team-item-ten flex-fill">
            <div className="team-img">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  src="assets/img/team/team-img-4.png"
                  alt="doctor"
                  className="img-fluid"
                />
              </Link>
              <div className="team-icon">
                <ImageWithBasePath
                  src="assets/img/icons/fertility.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="team-content">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. Elizabeth Yates</Link>
              </h3>
              <p>Gynecologist</p>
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
          <div className="team-item-ten flex-fill">
            <div className="team-img">
              <Link href={all_routes.doctorProfile1}>
                <ImageWithBasePath
                  src="assets/img/team/team-img-3.png"
                  alt="doctor"
                  className="img-fluid"
                />
              </Link>
              <div className="team-icon">
                <ImageWithBasePath
                  src="assets/img/icons/fertility.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="team-content">
              <h3 className="custom-title">
                <Link href={all_routes.doctorProfile1}>Dr. William Altman</Link>
              </h3>
              <p>Andrologist</p>
            </div>
          </div>
        </div>
        {/* Doctor Item End */}
      </div>
    </div>
  </section>
  {/* Team Section End */}
</>

  )
}

export default TeamSection