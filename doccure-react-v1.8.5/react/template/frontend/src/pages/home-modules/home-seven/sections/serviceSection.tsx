import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import { Link } from "react-router"

const ServiceSection = () => {
  return (
   <>
  {/* Service Section */}
  <section className="services-section-seven section">
    <div className="container">
      <div className="section-header section-header-seven">
        <div className="row g-4 align-items-center">
          <div className="col-xl-8">
            <div className="section-sub-title">Our Cardiology Services</div>
            <h2 className="section-title">
              Comprehensive cardiac care with state-of-the-art technology and{" "}
              <span>expert medical professionals</span>
            </h2>
          </div>
          <div className="col-xl-4">
            <div className="text-xl-end">
              <Link to={all_routes.speciality} className="btn btn-white theme-7-btn">
                View All Services
                <span className="icon">
                  <i className="isax isax-arrow-right-3" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Service Item */}
      <div className="services-item-seven">
        <div className="service-header">
          <h3 className="custom-title">ECG &amp; EKG Tests</h3>
        </div>
        <div className="service-content">
          <p>
            Accurate testing to monitor and analyze your heart’s electrical
            activity. Helps detect arrhythmias and early cardiac abnormalities.
          </p>
        </div>
        <div className="service-img">
          <ImageWithBasePath
            src="assets/img/service/service-05.jpg"
            alt="service"
            className="img-fluid"
          />
        </div>
      </div>
      {/* Service Item End */}
      {/* Service Item */}
      <div className="services-item-seven">
        <div className="service-header">
          <h3 className="custom-title">Heart Screening</h3>
        </div>
        <div className="service-content">
          <p>
            A complete evaluation of your overall heart health. Includes
            essential tests to identify risks and prevent issues early.
          </p>
        </div>
        <div className="service-img">
          <ImageWithBasePath
            src="assets/img/service/service-06.jpg"
            alt="service"
            className="img-fluid"
          />
        </div>
      </div>
      {/* Service Item End */}
      {/* Service Item */}
      <div className="services-item-seven">
        <div className="service-header">
          <h3 className="custom-title">Angiography</h3>
        </div>
        <div className="service-content">
          <p>
            Advanced imaging to visualize blood vessels with high clarity. Helps
            diagnose blockages, narrowing, and circulation problems.
          </p>
        </div>
        <div className="service-img">
          <ImageWithBasePath
            src="assets/img/service/service-07.jpg"
            alt="service"
            className="img-fluid"
          />
        </div>
      </div>
      {/* Service Item End */}
      {/* Service Item */}
      <div className="services-item-seven">
        <div className="service-header">
          <h3 className="custom-title">Cardiac Consultation</h3>
        </div>
        <div className="service-content">
          <p>
            Personalized guidance from experienced cardiologists. Focused on
            diagnosis, treatment planning, and long-term care.
          </p>
        </div>
        <div className="service-img">
          <ImageWithBasePath
            src="assets/img/service/service-08.jpg"
            alt="service"
            className="img-fluid"
          />
        </div>
      </div>
      {/* Service Item End */}
      {/* Service Item */}
      <div className="services-item-seven">
        <div className="service-header">
          <h3 className="custom-title">Angioplasty</h3>
        </div>
        <div className="service-content">
          <p>
            A minimally invasive procedure to open narrowed arteries. Restores
            smooth blood flow and reduces cardiac complications.
          </p>
        </div>
        <div className="service-img">
          <ImageWithBasePath
            src="assets/img/service/service-09.jpg"
            alt="service"
            className="img-fluid"
          />
        </div>
      </div>
      {/* Service Item End */}
    </div>
    <ImageWithBasePath
      src="assets/img/bg/service-bg-01.png"
      alt="bg"
      className="service-bg-01"
    />
  </section>
  {/* Service Section End */}
</>

  )
}

export default ServiceSection