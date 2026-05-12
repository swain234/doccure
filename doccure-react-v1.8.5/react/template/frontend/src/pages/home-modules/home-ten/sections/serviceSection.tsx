import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import { Link } from "react-router"

const ServiceSection = () => {
  return (
   <>
  {/* Service Section */}
  <section className="services-section-ten section">
    <div className="container">
      <div className="section-header section-header-ten">
        <div className="row g-4">
          <div className="col-md-9">
            <div>
              <div className="section-sub-title">
                <span className="sec-circle" aria-hidden="true" />
                Services
              </div>
              <h2 className="section-title">Specialized Fertility Solutions</h2>
            </div>
          </div>
          <div className="col-md-3">
            <div className="text-md-end">
              <Link to={all_routes.speciality} className="btn btn-secondary">
                View All
                <i className="isax isax-arrow-right-1 ms-2" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="row g-4 justify-content-center">
        {/* Service Item */}
        <div className="col-xl-4 col-md-6 d-flex">
          <div
            className="services-item-ten flex-fill wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="service-img">
              <ImageWithBasePath
                src="assets/img/service/service-10.jpg"
                alt="service"
                className="img-fluid"
              />
              <div className="service-icon">
                <ImageWithBasePath
                  src="assets/img/icons/service-12.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="service-content">
              <h3 className="custom-title">IVF (In Vitro Fertilization)</h3>
              <p>
                A highly effective treatment where eggs and sperm are combined
                in a lab to achieve fertilization{" "}
              </p>
            </div>
          </div>
        </div>
        {/* Service Item End */}
        {/* Service Item */}
        <div className="col-xl-4 col-md-6 d-flex">
          <div
            className="services-item-ten flex-fill wow fadeInUp"
            data-wow-duration="2s"
          >
            <div className="service-img">
              <ImageWithBasePath
                src="assets/img/service/service-11.jpg"
                alt="service"
                className="img-fluid"
              />
              <div className="service-icon">
                <ImageWithBasePath
                  src="assets/img/icons/service-13.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="service-content">
              <h3 className="custom-title">Egg Freezing</h3>
              <p>
                A modern preservation option allowing women to freeze healthy
                eggs for future family planning.
              </p>
            </div>
          </div>
        </div>
        {/* Service Item End */}
        {/* Service Item */}
        <div className="col-xl-4 col-md-6 d-flex">
          <div
            className="services-item-ten flex-fill wow fadeInUp"
            data-wow-duration="3s"
          >
            <div className="service-img">
              <ImageWithBasePath
                src="assets/img/service/service-12.jpg"
                alt="service"
                className="img-fluid"
              />
              <div className="service-icon">
                <ImageWithBasePath
                  src="assets/img/icons/service-14.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="service-content">
              <h3 className="custom-title">IUI (Intrauterine Insemination)</h3>
              <p>
                A simple procedure that places prepared sperm into the uterus to
                improve conception chances.
              </p>
            </div>
          </div>
        </div>
        {/* Service Item End */}
      </div>
    </div>
  </section>
  {/* Service Section End */}
</>

  )
}

export default ServiceSection