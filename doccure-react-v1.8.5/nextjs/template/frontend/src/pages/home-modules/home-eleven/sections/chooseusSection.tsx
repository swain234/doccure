import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link"


const ChooseusSection = () => {
  return (
   <>
  {/* Why Choose Us Section Start */}
  <section className="whychoose-section-eleven section">
    <div className="container">
      <div className="section-header section-header-eleven text-center">
        <div className="title">
          <ImageWithBasePath
            src="assets/img/icons/arrow-left.svg"
            alt="arrow"
            className="img-fluid icon-1"
          />
          Why Choose Us?
          <ImageWithBasePath
            src="assets/img/icons/arrow-right.svg"
            alt="arrow"
            className="img-fluid icon-2"
          />
        </div>
        <h2 className="section-title"> What Makes Us Different </h2>
      </div>
      {/* start row */}
      <div className="row g-5 ">
        {/* Item 1 */}
        <div className="col-xl-3 col-lg-3 col-sm-6">
          <div
            className="choose-item-eleven wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="choose-overlay">
              <ImageWithBasePath
                src="assets/img/category/choose-img-1.jpg"
                alt="choose-img"
                className="img-fluid img-1"
              />
              <Link href="#" className="choose-icon">
                <i className="isax isax-arrow-right-1" />
              </Link>
            </div>
            <div className="choose-content">
              <h3 className="custom-title">
                {" "}
                <Link href="#">Expert Guidance </Link>
              </h3>
              <p className="description">
                Expert dermatologist guidance for safe, cosmetic treatment
                results.
              </p>
            </div>
          </div>
        </div>
        {/* Item 2 */}
        <div className="col-xl-3 col-lg-3 col-sm-6">
          <div
            className="choose-item-eleven wow fadeInUp"
            data-wow-duration="2s"
          >
            <div className="choose-overlay">
              <ImageWithBasePath
                src="assets/img/category/choose-img-2.jpg"
                alt="choose-img"
                className="img-fluid img-1"
              />
              <Link href="#" className="choose-icon">
                <i className="isax isax-arrow-right-1" />
              </Link>
            </div>
            <div className="choose-content">
              <h3 className="custom-title">
                <Link href="#">Personalized Care</Link>
              </h3>
              <p className="description">
                AI-powered skin analysis delivers tailored product
                recommendations.{" "}
              </p>
            </div>
          </div>
        </div>
        {/* Item 3 */}
        <div className="col-xl-3 col-lg-3 col-sm-6">
          <div
            className="choose-item-eleven wow fadeInUp"
            data-wow-duration="3s"
          >
            <div className="choose-overlay">
              <ImageWithBasePath
                src="assets/img/category/choose-img-3.jpg"
                alt="choose-img"
                className="img-fluid img-1"
              />
              <Link href="#" className="choose-icon">
                <i className="isax isax-arrow-right-1" />
              </Link>
            </div>
            <div className="choose-content">
              <h3 className="custom-title">
                <Link href="#">Trusted Brands </Link>
              </h3>
              <p className="description">
                Carefully curated, high quality cosmetic and skincare products.
              </p>
            </div>
          </div>
        </div>
        {/* Item 4 */}
        <div className="col-xl-3 col-lg-3 col-sm-6">
          <div
            className="choose-item-eleven wow fadeInUp"
            data-wow-duration="4s"
          >
            <div className="choose-overlay">
              <ImageWithBasePath
                src="assets/img/category/choose-img-4.jpg"
                alt="choose-img"
                className="img-fluid img-1"
              />
              <Link href="#" className="choose-icon">
                <i className="isax isax-arrow-right-1" />
              </Link>
            </div>
            <div className="choose-content">
              <h3 className="custom-title">
                <Link href="#">Smooth Experience </Link>
              </h3>
              <p className="description">
                Enjoy fast delivery, simple returns, and transparent customer
                reviews.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
    <ImageWithBasePath
      src="assets/img/category/choose-icon-1.png"
      alt="icon"
      className="img-fluid element-1"
    />
  </section>
  {/* Why Choose Us Section End */}
</>

  )
}

export default ChooseusSection