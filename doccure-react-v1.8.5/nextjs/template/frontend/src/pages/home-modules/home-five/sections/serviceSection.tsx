import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link"


const ServiceSection = () => {
  return (
   <>
  {/* Start Service section */}
  <section className="services-section-five section">
    <div className="container-fluid">
      <div className="section-header section-header-five text-center">
        <div className="section-sub-title">
          {" "}
          <ImageWithBasePath
            src="assets/img/icons/title-icon1.svg"
            alt="icon"
            className="img-fluid img-1"
          />{" "}
          OUR SERVICES
        </div>
        <h2 className="section-title">
          Comprehensive ENT Care With Advanced Diagnostic
        </h2>
      </div>
      <div className="services-details">
        {/* Item 1 */}
        <div className="services-item-five one">
          <div className="services-content">
            <div className="services-icon">
              <ImageWithBasePath
                src="assets/img/icons/service-icon-1.svg"
                alt="icon"
                className="img-fluid img-1"
              />
            </div>
            <h3 className="custom-title">
              Ear Infection &amp; Hearing Loss Treatment
            </h3>
            <p className="description">
              Expert diagnosis and treatment related conditions, including
              hearing loss
            </p>
            <Link href="#" className="more-link link-one">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
          <ImageWithBasePath
            src="assets/img/category/service-img-7.jpg"
            alt="service"
            className="img-fluid large-img one-img"
          />
        </div>
        {/* Item 2 */}
        <div className="services-item-five two">
          <div className="services-content">
            <div className="services-icon">
              <ImageWithBasePath
                src="assets/img/icons/service-icon-2.svg"
                alt="icon"
                className="img-fluid img-1"
              />
            </div>
            <h3 className="custom-title">
              Sinus &amp; Nasal Allergy Management
            </h3>
            <p className="description">
              Providing comprehensive chronic sinusitisand breathing
              difficulties.
            </p>
            <Link href="#" className="more-link link-two">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
          <ImageWithBasePath
            src="assets/img/category/service-img-8.jpg"
            alt="service"
            className="img-fluid large-img two-img"
          />
        </div>
        {/* Item 3 */}
        <div className="services-item-five three">
          <div className="services-content">
            <div className="services-icon">
              <ImageWithBasePath
                src="assets/img/icons/service-icon-3.svg"
                alt="icon"
                className="img-fluid img-1"
              />
            </div>
            <h3 className="custom-title">
              Voice &amp; Throat Infection Treatment
            </h3>
            <p className="description">
              Specialized treatment for vocal cord issues &amp; swallowing
              disorders.
            </p>
            <Link href="#" className="more-link link-three">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
          <ImageWithBasePath
            src="assets/img/category/service-img-9.jpg"
            alt="service"
            className="img-fluid large-img three-img"
          />
        </div>
        {/* Item 4 */}
        <div className="services-item-five four">
          <div className="services-content">
            <div className="services-icon">
              <ImageWithBasePath
                src="assets/img/icons/service-icon-4.svg"
                alt="icon"
                className="img-fluid img-1"
              />
            </div>
            <h3 className="custom-title">
              Endoscopic Sinus Surgery &amp; Treatment
            </h3>
            <p className="description">
              Minimally invasive surgical for chronic sinus conditions &amp;
              nasal obstructions.
            </p>
            <Link href="#" className="more-link link-four">
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
          <ImageWithBasePath
            src="assets/img/category/service-img-10.jpg"
            alt="service"
            className="img-fluid large-img four-img"
          />
        </div>
      </div>
    </div>
  </section>
  {/* End Service section */}
</>

  )
}

export default ServiceSection