"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const BannerSection = () => {
  return (
    <>
  {/* Home Banner */}
  <section className="banner-section-four">
    <div className="container">
      <div className="row align-items-end">
        <div className="col-xl-7 col-lg-7">
          <div className="banner-content wow fadeInUp" data-wow-duration="1s">
            <div className="banner-users">
              <div className="avatar-list-stacked avatar-group-lg">
                <span className="avatar">
                  <ImageWithBasePath
                    src="assets/img/patients/patient24.jpg"
                    alt="patient"
                    className="img-fluid rounded-circle"
                  />
                </span>
                <span className="avatar">
                  <ImageWithBasePath
                    src="assets/img/patients/patient25.jpg"
                    alt="patient"
                    className="img-fluid rounded-circle"
                  />
                </span>
                <span className="avatar">
                  <ImageWithBasePath
                    src="assets/img/patients/patient26.jpg"
                    alt="patient"
                    className="img-fluid rounded-circle"
                  />
                </span>
                <span className="avatar">
                  <ImageWithBasePath
                    src="assets/img/patients/patient27.jpg"
                    alt="patient"
                    className="img-fluid rounded-circle"
                  />
                </span>
              </div>
              <p>
                More then 25K clients <span>reviews</span>
              </p>
            </div>
            <div>
              <h1>
                A Safe Care for your Children’s Health with{" "}
                <span>Nutrition’s</span>
              </h1>
              <p className="sub-title">
                Trusted pediatric consultation for infants, children, and teens,
                where compassion meets expertise.
              </p>
              <Link href={all_routes.search1} className="btn btn-white">
                View More Services
                <i className="isax isax-arrow-right-1 ms-2" />
              </Link>
            </div>
          </div>
        </div>
        <div className="col-xl-5 col-lg-5">
          <div className="banner-img wow fadeInUp" data-wow-duration="1s">
            <ImageWithBasePath
              src="assets/img/banner/padiatrics-banner.png"
              className="img-fluid banner-image"
              alt="banner"
            />
            <ImageWithBasePath
              src="assets/img/bg/banner-bg-02.png"
              className="img-fluid banner-bg-02"
              alt="bg"
            />
            <ImageWithBasePath
              src="assets/img/bg/banner-bg-03.png"
              className="img-fluid banner-bg-03"
              alt="bg"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Home Banner End */}
</>

  )
}

export default BannerSection