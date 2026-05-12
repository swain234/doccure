import ImageWithBasePath from "@/components/image-with-base-path"


const ServiceSection = () => {
  return (
   <>
  {/* Start Service */}
  <section className="services-section-six section">
    <div className="container">
      <div className="section-header-six section-white text-center">
        <div className="section-sub-title"> Services</div>
        <h2 className="section-title">
          Our <span className="line-6">Veterinary</span> Services
        </h2>
      </div>
      {/* start row */}
      <div className="row g-4">
        {/* Item 1 */}
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="services-item-six">
            <div className="services-icon">
              <ImageWithBasePath
                src="assets/img/icons/services-icon-1.svg"
                alt="services"
                className="img-fluid icon-1"
              />
              <div className="shape-one" />
              <div className="shape-two" />
            </div>
            <div className="services-content">
              <h3 className="custom-title">Pet Consultation</h3>
              <p className="description">
                Comprehensive health check ups &amp; expert medical advice for
                your pets
              </p>
            </div>
            <ImageWithBasePath
              src="assets/img/service/service-img-1.jpg"
              alt="service-img"
              className="img-fluid overlay-img"
            />
          </div>
        </div>
        {/* Item 2 */}
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="services-item-six">
            <div className="services-icon">
              <ImageWithBasePath
                src="assets/img/icons/services-icon-2.svg"
                alt="services"
                className="img-fluid icon-1"
              />
            </div>
            <div className="services-content">
              <h3 className="custom-title">Vaccination</h3>
              <p className="description">
                Essential immunizations to protect your pets from common
                diseases
              </p>
            </div>
            <ImageWithBasePath
              src="assets/img/service/service-img-2.jpg"
              alt="service-img"
              className="img-fluid overlay-img"
            />
          </div>
        </div>
        {/* Item 3 */}
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="services-item-six">
            <div className="services-icon">
              <ImageWithBasePath
                src="assets/img/icons/services-icon-3.svg"
                alt="services"
                className="img-fluid icon-1"
              />
            </div>
            <div className="services-content">
              <h3 className="custom-title">Grooming</h3>
              <p className="description">
                Professional care to keep your pets clean and comfortable{" "}
              </p>
            </div>
            <ImageWithBasePath
              src="assets/img/service/service-img-3.jpg"
              alt="service-img"
              className="img-fluid overlay-img"
            />
          </div>
        </div>
        {/* Item 4 */}
        <div className="col-lg-3 col-md-6 col-sm-6">
          <div className="services-item-six">
            <div className="services-icon">
              <ImageWithBasePath
                src="assets/img/icons/services-icon-4.svg"
                alt="services"
                className="img-fluid icon-1"
              />
            </div>
            <div className="services-content">
              <h3 className="custom-title">Nutrition</h3>
              <p className="description">
                Personalized diet plans to support your pet’s healthy growth
              </p>
            </div>
            <ImageWithBasePath
              src="assets/img/service/service-img-4.jpg"
              alt="service-img"
              className="img-fluid overlay-img"
            />
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
    <ImageWithBasePath
      src="assets/img/icons/banner-icon-7.png"
      alt="banner-icon"
      className="img-fluid icon-one"
    />
  </section>
  {/* End Service */}
</>

  )
}

export default ServiceSection