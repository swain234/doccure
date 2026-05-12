import ImageWithBasePath from "@/components/image-with-base-path"
import { Link } from "react-router"

const HealthSection = () => {
  return (
   <>
  {/* Health Section */}
  <section className="health-section-three section pt-0">
    <div className="container">
      <div className="support-item-list">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div
              className="section-header section-header-three aos"
              data-aos="fade-up"
            >
              <h2 className="section-title">
                {" "}
                Want More Dental <span className="d-block">
                  Health Tips?
                </span>{" "}
              </h2>
              <p className="subtitle">
                Subscribe to our newsletter for expert advice delivered to your
                inbox
              </p>
            </div>
            <div className="support-item-three">
              <input
                type="text"
                className="inpts"
                placeholder="Enter your email"
              />
              <Link to="#" className="submit btn">
                {" "}
                <i className="isax isax-arrow-right-1" />
              </Link>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="support-img">
              <ImageWithBasePath
                src="assets/img/about/support-img-1.png"
                alt="support-img"
                className="img-fluid img-1"
              />
              <div className="support-bottom" />
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/support-img-1.png"
          alt="suport"
          className="img-fluid img-2"
        />
        <ImageWithBasePath
          src="assets/img/bg/support-img-2.png"
          alt="suport"
          className="img-fluid img-3"
        />
        <ImageWithBasePath
          src="assets/img/bg/support-img-3.png"
          alt="suport"
          className="img-fluid img-4"
        />
        <ImageWithBasePath
          src="assets/img/bg/support-img-4.png"
          alt="suport"
          className="img-fluid img-5"
        />
      </div>
    </div>
  </section>
  {/* /Health Tips Section */}
</>

  )
}

export default HealthSection