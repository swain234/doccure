import ImageWithBasePath from "@/components/image-with-base-path"
import { Link } from "react-router"


const ChooseSection = () => {
  return (
    <>
  {/* Start Choose section */}
  <section className="whychoose-section-five section">
    <div className="container">
      <div className="section-header section-header-five text-center">
        <div className="section-sub-title">
          {" "}
          <ImageWithBasePath
            src="assets/img/icons/title-icon1.svg"
            alt="icon"
            className="img-fluid img-1"
          />{" "}
          Why Choose Us
        </div>
        <h2 className="section-title">Experience Excellence In ENT Care</h2>
      </div>
      {/* start row */}
      <div className="row choose-row g-4">
        {/* Item 1 */}
        <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 d-flex">
          <div className="choose-item-five flex-fill">
            <div className="choose-img">
              <ImageWithBasePath
                src="assets/img/about/choose-img-4.png"
                alt="icon"
                className="img-fluid img-1"
              />
            </div>
            <div className="choose-content">
              <div className="choose-icon">
                <ImageWithBasePath
                  src="assets/img/about/choose-icon-1.svg"
                  alt="icon"
                  className="img-fluid icon-1"
                />
              </div>
              <h3 className="custom-title">Trained Surgeons</h3>
              <p className="description">
                Board-certified specialists with extensive experience in ENT.
              </p>
            </div>
            <ImageWithBasePath
              src="assets/img/about/choose-imgs-1.jpg"
              alt="choose-imgs"
              className="img-fluid bg-img"
            />
          </div>
        </div>
        {/* Item 2 */}
        <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 d-flex">
          <div className="choose-item-five flex-fill">
            <div className="choose-img">
              <ImageWithBasePath
                src="assets/img/about/choose-img-5.png"
                alt="icon"
                className="img-fluid img-1"
              />
            </div>
            <div className="choose-content">
              <div className="choose-icon">
                <ImageWithBasePath
                  src="assets/img/about/choose-icon-2.svg"
                  alt="icon"
                  className="img-fluid icon-1"
                />
              </div>
              <h3 className="custom-title">Futur Technology</h3>
              <p className="description">
                State of the art technology for accurate diagnosis.
              </p>
            </div>
            <ImageWithBasePath
              src="assets/img/about/choose-imgs-2.jpg"
              alt="choose-imgs"
              className="img-fluid bg-img"
            />
          </div>
        </div>
        {/* Item 3 */}
        <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 d-flex">
          <div className="choose-item-five flex-fill">
            <div className="choose-img">
              <ImageWithBasePath
                src="assets/img/about/choose-img-6.png"
                alt="icon"
                className="img-fluid img-1"
              />
            </div>
            <div className="choose-content">
              <div className="choose-icon">
                <ImageWithBasePath
                  src="assets/img/about/choose-icon-3.svg"
                  alt="icon"
                  className="img-fluid icon-1"
                />
              </div>
              <h3 className="custom-title">Coordinated Care</h3>
              <p className="description">
                Patient-centered approach with personalized treatment plans.
              </p>
            </div>
            <ImageWithBasePath
              src="assets/img/about/choose-imgs-3.jpg"
              alt="choose-imgs"
              className="img-fluid bg-img"
            />
          </div>
        </div>
        {/* Item 4 */}
        <div className="col-xl-3 col-lg-6 col-md-6 col-sm-6 d-flex">
          <div className="choose-item-five flex-fill">
            <div className="choose-img">
              <ImageWithBasePath
                src="assets/img/about/choose-img-11.png"
                alt="icon"
                className="img-fluid img-1"
              />
            </div>
            <div className="choose-content">
              <div className="choose-icon">
                <ImageWithBasePath
                  src="assets/img/about/choose-icon-4.svg"
                  alt="icon"
                  className="img-fluid icon-1"
                />
              </div>
              <h3 className="custom-title">24/7 ENT Support</h3>
              <p className="description">
                Round-the-clock availability for urgent ENT emergencies.
              </p>
            </div>
            <ImageWithBasePath
              src="assets/img/about/choose-imgs-4.jpg"
              alt="choose-imgs"
              className="img-fluid bg-img"
            />
          </div>
        </div>
      </div>
      {/* end row */}
      <div className="view-more">
        <h4 className="view-text">
          Consult top doctors online for any health concern{" "}
          <Link to="#" className="">
            Connect within 60secs
          </Link>{" "}
        </h4>
      </div>
    </div>
    <ImageWithBasePath
      src="assets/img/icons/star-icon.png"
      alt="star"
      className="img-fluid star-icon star-5"
    />
  </section>
  {/* End Choose section */}
</>

  )
}

export default ChooseSection