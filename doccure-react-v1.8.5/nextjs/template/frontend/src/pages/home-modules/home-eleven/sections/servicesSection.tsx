import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link"


const ServicesSection = () => {
  return (
  <>
  {/* Services Section Start */}
  <section className="services-section-eleven section">
    <div className="container">
      <div
        className="section-header section-header-eleven text-center wow fadeInUp"
        data-wow-duration="1s"
      >
        <div className="title">
          <ImageWithBasePath
            src="assets/img/icons/arrow-left.svg"
            alt="arrow"
            className="img-fluid icon-1"
          />
          Services
          <ImageWithBasePath
            src="assets/img/icons/arrow-right.svg"
            alt="arrow"
            className="img-fluid icon-2"
          />
        </div>
        <h2 className="section-title"> Creative Best Services</h2>
      </div>
      <div className="accordion" id="faq-details-one">
        {/* FAQ Item 1 */}
        <div className="accordion-item">
          <h3 className="accordion-header" id="headingOne">
            <Link
              href="#"
              className="accordion-button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
            >
              01. Facial Aesthetic Procedures
              <span className="text">
                Enhancing facial harmony through advanced cosmetic for natural,
                youthful results.
              </span>
              <span className="icon">
                {" "}
                <i className="isax isax-arrow-right-1" />{" "}
              </span>
              <ImageWithBasePath
                src="assets/img/icons/faq-shadow-1.png"
                alt="shadow"
                className="img-fluid shdaow-1"
              />
              <ImageWithBasePath
                src="assets/img/icons/faq-shadow-2.png"
                alt="shadow"
                className="img-fluid shdaow-2"
              />
            </Link>
          </h3>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            data-bs-parent="#faq-details-one"
          >
            <div className="accordion-body">
              <div className="accordion-content">
                <ImageWithBasePath
                  src="assets/img/about/faq-img-1.jpg"
                  alt="service-img"
                  className="img-fluid img-1"
                />
              </div>
            </div>
          </div>
        </div>
        {/* /FAQ Item */}
        {/* FAQ Item 2 */}
        <div className="accordion-item">
          <h3 className="accordion-header" id="headingTwo">
            <Link
              href="#"
              className="accordion-button collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              02. Body Contoure Treatments
              <span className="text">
                Shaping and sculpting the body with safe, modern surgical and
                non-surgical methods.
              </span>
              <span className="icon">
                {" "}
                <i className="isax isax-arrow-right-1" />{" "}
              </span>
              <ImageWithBasePath
                src="assets/img/icons/faq-shadow-1.png"
                alt="shadow"
                className="img-fluid shdaow-1"
              />
              <ImageWithBasePath
                src="assets/img/icons/faq-shadow-2.png"
                alt="shadow"
                className="img-fluid shdaow-2"
              />
            </Link>
          </h3>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            data-bs-parent="#faq-details-one"
          >
            <div className="accordion-body">
              <div className="accordion-content">
                <ImageWithBasePath
                  src="assets/img/about/faq-img-2.jpg"
                  alt="service-img"
                  className="img-fluid img-1"
                />
              </div>
            </div>
          </div>
        </div>
        {/* /FAQ Item */}
        {/* FAQ Item 3 */}
        <div className="accordion-item">
          <h3 className="accordion-header" id="headingThree">
            <Link
              href="#"
              className="accordion-button collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              03. Skin Rejuvenation Solutions
              <span className="text">
                Improving texture, tone, with personalized,
                dermatologist-approved treatments.
              </span>
              <span className="icon">
                {" "}
                <i className="isax isax-arrow-right-1" />{" "}
              </span>
              <ImageWithBasePath
                src="assets/img/icons/faq-shadow-1.png"
                alt="shadow"
                className="img-fluid shdaow-1"
              />
              <ImageWithBasePath
                src="assets/img/icons/faq-shadow-2.png"
                alt="shadow"
                className="img-fluid shdaow-2"
              />
            </Link>
          </h3>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            data-bs-parent="#faq-details-one"
          >
            <div className="accordion-body">
              <div className="accordion-content">
                <ImageWithBasePath
                  src="assets/img/about/faq-img-3.jpg"
                  alt="service-img"
                  className="img-fluid img-1"
                />
              </div>
            </div>
          </div>
        </div>
        {/* /FAQ Item */}
        {/* FAQ Item 4 */}
        <div className="accordion-item">
          <h3 className="accordion-header" id="headingFour">
            <Link
              href="#"
              className="accordion-button collapsed"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFour"
              aria-expanded="false"
              aria-controls="collapseFour"
            >
              04. Aesthetic Breast Makeover
              <span className="text">
                Offering natural-looking augmentation, reduction, performed with
                expert precision.
              </span>
              <span className="icon">
                {" "}
                <i className="isax isax-arrow-right-1" />{" "}
              </span>
              <ImageWithBasePath
                src="assets/img/icons/faq-shadow-1.png"
                alt="shadow"
                className="img-fluid shdaow-1"
              />
              <ImageWithBasePath
                src="assets/img/icons/faq-shadow-2.png"
                alt="shadow"
                className="img-fluid shdaow-2"
              />
            </Link>
          </h3>
          <div
            id="collapseFour"
            className="accordion-collapse collapse"
            data-bs-parent="#faq-details-one"
          >
            <div className="accordion-body">
              <div className="accordion-content">
                <ImageWithBasePath
                  src="assets/img/about/faq-img-4.jpg"
                  alt="service-img"
                  className="img-fluid img-1"
                />
              </div>
            </div>
          </div>
        </div>
        {/* /FAQ Item */}
      </div>
      <div className="view-all text-center">
        <Link
          href="#"
          className="btn btn-primary d-inline-flex align-items-center gap-2"
        >
          View All Services
          <i className="isax isax-arrow-right-3" />
        </Link>
      </div>
    </div>
    <ImageWithBasePath
      src="assets/img/icons/services-icon-one.png"
      alt="service-icon"
      className="img-fluid element-1"
    />
    <ImageWithBasePath
      src="assets/img/icons/services-icon-two.png"
      alt="service-icon"
      className="img-fluid element-2"
    />
  </section>
  {/* Services Section End */}
</>

  )
}

export default ServicesSection