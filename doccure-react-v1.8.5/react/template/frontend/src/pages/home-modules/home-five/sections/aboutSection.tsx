import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import { Link } from "react-router"


const AboutSection = () => {
  return (
    <>
  {/* Start About section */}
  <section className="about-section-five section">
    <div className="container">
      {/* start row */}
      <div className="row align-items-center">
        <div className="col-lg-6">
          <div className="about-img-five">
            <ImageWithBasePath
              src="assets/img/about/about-img-1.png"
              alt="about-img"
              className="img-fluid img-1"
            />
            <ImageWithBasePath
              src="assets/img/bg/about-shape-1.png"
              alt="about-img"
              className="img-fluid img-2"
            />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="section-header section-header-five">
            <div className="section-sub-title">
              {" "}
              <ImageWithBasePath
                src="assets/img/icons/title-icon1.svg"
                alt="icon"
                className="img-fluid img-1"
              />
              ABOUT US
            </div>
            <h2 className="section-title">
              Our ENT Clinic is Dedicated To{" "}
              <span className="d-block">Providing Exceptional Care.</span>{" "}
            </h2>
            <p>
              With state of the art facilities and a team of experienced
              specialists, we offer diagnostic services and personalized
              treatment plans.
            </p>
          </div>
          <div className="about-details-five">
            {/* Item 1 */}
            <div className="about-item-five w-100">
              <div className="about-icon">
                <ImageWithBasePath
                  src="assets/img/icons/about-icon-1.svg"
                  alt="about-icon"
                  className="img-fluid img-1"
                />
              </div>
              <div>
                <h3 className="custom-title">Personalized treatment plans</h3>
                <p>
                  Expert diagnosis and treatment for all ear-related conditions,
                  including hearing loss and infections.{" "}
                </p>
              </div>
            </div>
            {/* Item 2 */}
            <div className="about-item-five w-100">
              <div className="about-icon">
                <ImageWithBasePath
                  src="assets/img/icons/about-icon-2.svg"
                  alt="about-icon"
                  className="img-fluid img-1"
                />
              </div>
              <div>
                <h3 className="custom-title">
                  Easy access &amp; flexible bookings
                </h3>
                <p>Specialized treatment for vocal cord issues, throat pain</p>
              </div>
            </div>
            {/* Item 3 */}
            <div className="about-item-five w-100 mb-0">
              <div className="about-icon">
                <ImageWithBasePath
                  src="assets/img/icons/about-icon-3.svg"
                  alt="about-icon"
                  className="img-fluid img-1"
                />
              </div>
              <div>
                <h3 className="custom-title">
                  Advanced ENT diagnostic technology
                </h3>
                <p>Specialized treatment for vocal cord issues, throat pain</p>
              </div>
            </div>
          </div>
          <div className="view-more">
            <Link to={all_routes.aboutUs} className="btn btn-white">
              View more
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
    <ImageWithBasePath
      src="assets/img/icons/star-icon.png"
      alt="star-icon"
      className="img-fluid star-icon-1 star-5"
    />
    <ImageWithBasePath
      src="assets/img/icons/star-icon.png"
      alt="star-icon"
      className="img-fluid star-icon-2 star-5"
    />
  </section>
  {/* End About section */}
</>

  )
}

export default AboutSection