
import Link from "next/link"
import ImageWithBasePath from "../../../../components/image-with-base-path"
import { all_routes } from "../../../../routes/all_routes"


const SpecialitySection = () => {
  return (
    <>
  {/* Speciality Section */}
  <section className="section speciality-section-two">
    <div className="container">
      <div className="section-header section-header-two">
        <div className="section-sub-title">
          <ImageWithBasePath src="assets/img/icons/section-icon.svg" alt="icon" />
          Specialities
        </div>
        <h2 className="section-title mb-0">
          Medical Support For <span>Every Need.</span>
        </h2>
      </div>
      <div className="row justify-content-center g-4">
        {/* Specility Item */}
        <div className="col-xl-3 col-lg-4 col-md-6 d-flex">
          <div
            className="speciality-item-two w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="1s"
          >
            <div className="speciality-info">
              <Link href={all_routes.doctorsGrid} className="speciality-icon">
                <ImageWithBasePath
                  src="assets/img/icons/specilaity-01.svg"
                  alt="speciality"
                />
              </Link>
              <div>
                <h3 className="custom-title">
                  <Link href={all_routes.doctorsGrid}>Urology</Link>
                </h3>
                <p>21 Doctors</p>
              </div>
            </div>
            <Link href={all_routes.doctorsGrid} className="link-icon">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
        {/* Specility Item End */}
        {/* Specility Item */}
        <div className="col-xl-3 col-lg-4 col-md-6 d-flex">
          <div
            className="speciality-item-two w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="2s"
          >
            <div className="speciality-info">
              <Link href={all_routes.doctorsGrid} className="speciality-icon">
                <ImageWithBasePath
                  src="assets/img/icons/specilaity-02.svg"
                  alt="speciality"
                />
              </Link>
              <div>
                <h3 className="custom-title">
                  <Link href={all_routes.doctorsGrid}>Orthopedic</Link>
                </h3>
                <p>30 Doctors</p>
              </div>
            </div>
            <Link href={all_routes.doctorsGrid} className="link-icon">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
        {/* Specility Item End */}
        {/* Specility Item */}
        <div className="col-xl-3 col-lg-4 col-md-6 d-flex">
          <div
            className="speciality-item-two w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="3s"
          >
            <div className="speciality-info">
              <Link href={all_routes.doctorsGrid} className="speciality-icon">
                <ImageWithBasePath
                  src="assets/img/icons/specilaity-03.svg"
                  alt="speciality"
                />
              </Link>
              <div>
                <h3 className="custom-title">
                  <Link href={all_routes.doctorsGrid}>Cardiologist</Link>
                </h3>
                <p>15 Doctors</p>
              </div>
            </div>
            <Link href={all_routes.doctorsGrid} className="link-icon">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
        {/* Specility Item End */}
        {/* Specility Item */}
        <div className="col-xl-3 col-lg-4 col-md-6 d-flex">
          <div
            className="speciality-item-two w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="4s"
          >
            <div className="speciality-info">
              <Link href={all_routes.doctorsGrid} className="speciality-icon">
                <ImageWithBasePath
                  src="assets/img/icons/specilaity-04.svg"
                  alt="speciality"
                />
              </Link>
              <div>
                <h3 className="custom-title">
                  <Link href={all_routes.doctorsGrid}>Dentist</Link>
                </h3>
                <p>35 Doctors</p>
              </div>
            </div>
            <Link href={all_routes.doctorsGrid} className="link-icon">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
        {/* Specility Item End */}
        {/* Specility Item */}
        <div className="col-xl-3 col-lg-4 col-md-6 d-flex">
          <div
            className="speciality-item-two w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="5s"
          >
            <div className="speciality-info">
              <Link href={all_routes.doctorsGrid} className="speciality-icon">
                <ImageWithBasePath
                  src="assets/img/icons/specilaity-05.svg"
                  alt="speciality"
                />
              </Link>
              <div>
                <h3 className="custom-title">
                  <Link href={all_routes.doctorsGrid}>Neurology</Link>
                </h3>
                <p>25 Doctors</p>
              </div>
            </div>
            <Link href={all_routes.doctorsGrid} className="link-icon">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
        {/* Specility Item End */}
        {/* Specility Item */}
        <div className="col-xl-3 col-lg-4 col-md-6 d-flex">
          <div
            className="speciality-item-two w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="6s"
          >
            <div className="speciality-info">
              <Link href={all_routes.doctorsGrid} className="speciality-icon">
                <ImageWithBasePath
                  src="assets/img/icons/specilaity-06.svg"
                  alt="speciality"
                />
              </Link>
              <div>
                <h3 className="custom-title">
                  <Link href={all_routes.doctorsGrid}>Pediatrics</Link>
                </h3>
                <p>10 Doctors</p>
              </div>
            </div>
            <Link href={all_routes.doctorsGrid} className="link-icon">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
        {/* Specility Item End */}
        {/* Specility Item */}
        <div className="col-xl-3 col-lg-4 col-md-6 d-flex">
          <div
            className="speciality-item-two w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="7s"
          >
            <div className="speciality-info">
              <Link href={all_routes.doctorsGrid} className="speciality-icon">
                <ImageWithBasePath
                  src="assets/img/icons/specilaity-07.svg"
                  alt="speciality"
                />
              </Link>
              <div>
                <h3 className="custom-title">
                  <Link href={all_routes.doctorsGrid}>Veterinary</Link>
                </h3>
                <p>20 Doctors</p>
              </div>
            </div>
            <Link href={all_routes.doctorsGrid} className="link-icon">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
        {/* Specility Item End */}
        {/* Specility Item */}
        <div className="col-xl-3 col-lg-4 col-md-6 d-flex">
          <div
            className="speciality-item-two w-100 wow fadeInUp"
            data-wow-delay="0.2s"
            data-wow-duration="8s"
          >
            <div className="speciality-info">
              <Link href={all_routes.doctorsGrid} className="speciality-icon">
                <ImageWithBasePath
                  src="assets/img/icons/specilaity-08.svg"
                  alt="speciality"
                />
              </Link>
              <div>
                <h3 className="custom-title">
                  <Link href={all_routes.doctorsGrid}>Psychiatrist</Link>
                </h3>
                <p>12 Doctors</p>
              </div>
            </div>
            <Link href={all_routes.doctorsGrid} className="link-icon">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
        {/* Specility Item End */}
      </div>
    </div>
  </section>
  {/* Speciality Section End */}
</>

  )
}

export default SpecialitySection