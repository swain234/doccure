import ImageWithBasePath from "@/components/image-with-base-path"
import { Link } from "react-router"


const BannerSection = () => {
  return (
    <>
  {/* Start Banner */}
  <section className="banner-section-six section">
    <div className="container">
      {/* start row */}
      <div className="row">
        <div className="col-lg-7">
          <div className="section-header section-header-six">
            <h1 className="section-title">
              Your Pet’s{" "}
              <ImageWithBasePath
                src="assets/img/icons/banner-icon-4.svg"
                alt="banner-icon"
                className="img-fluid img-one"
              />{" "}
              <br /> Health, Our Top <br />{" "}
              <ImageWithBasePath
                src="assets/img/icons/banner-icon-5.svg"
                alt="banner-icon"
                className="img-fluid img-one"
              />{" "}
              Priority{" "}
            </h1>
            <p>
              Providing expert veterinary care with compassion, dedication, and
              love. From routine checkups to emergency care, we’re here to keep
              your pets happy
            </p>
          </div>
          <Link to="#" className="btn btn-primary">
            <span>
              <i className="isax isax-category" />
              View All Services
            </span>
          </Link>
        </div>
        <div className="col-lg-5">
          <div className="banner-img">
            <ImageWithBasePath
              src="assets/img/banner/banner-img-7.png"
              alt="banner-img"
              className="img-fluid img-one"
            />
            <ImageWithBasePath
              src="assets/img/bg/banner-img-1.png"
              alt="banner-img"
              className="img-fluid img-two"
            />
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
    <ImageWithBasePath
      src="assets/img/icons/banner-icon-6.png"
      alt="banner-icon"
      className="img-fluid icon-one"
    />
    <ImageWithBasePath
      src="assets/img/icons/banner-icon-7.png"
      alt="banner-icon"
      className="img-fluid icon-two"
    />
  </section>
  {/* End Banner */}
</>

  )
}

export default BannerSection