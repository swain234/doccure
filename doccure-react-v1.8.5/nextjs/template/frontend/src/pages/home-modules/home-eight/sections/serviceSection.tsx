
import ServicesSliderEight from './serviceSlider'
import ImageWithBasePath from '@/components/image-with-base-path'

const ServiceSection = () => {
  return (
    <>
        {/* Service Section */}
        <section
            className="services-section-eight section wow fadeInUp"
            data-wow-duration="1s"
        >
            <div className="container-fluid">
            <div className="section-header section-header-eight text-center">
                <h2 className="section-title">
                Advanced Vision <br />{" "}
                <span className="img-container">
                    <ImageWithBasePath
                    src="assets/img/banner/banner-six-img2.jpg"
                    alt="banner-icon"
                    className="img-fluid img-one"
                    />
                </span>
                <span className="text-gradient">Care Solutions</span>
                </h2>
            </div>
            {/* start row */}
            <ServicesSliderEight />
            {/* end row */}
            </div>

            <div className="container">
            {/* Counter Section */}
            <div className="testimonial-counter testimonial-counter-eight section pb-0">
                <div className="row row-cols-2 row-cols-sm-2 row-cols-md-4 row-cols-lg-4 g-4">
                <div
                    className="counter-item text-center wow zoomIn"
                    data-wow-duration="1s"
                >
                    <h4 className="display-6 primary-count">
                    <span className="count-digit counter-loaded">12</span>+
                    </h4>
                    <p>Years Experience</p>
                </div>
                <div
                    className="counter-item text-center wow zoomIn"
                    data-wow-duration="1s"
                >
                    <h4 className="display-6 secondary-count">
                    <span className="count-digit counter-loaded">25</span>K+
                    </h4>
                    <p>Patients Treated</p>
                </div>
                <div
                    className="counter-item text-center wow zoomIn"
                    data-wow-duration="1s"
                >
                    <h4 className="display-6 secondary-count">
                    <span className="count-digit counter-loaded">30</span>K
                    </h4>
                    <p>Success Rate</p>
                </div>
                <div
                    className="counter-item text-center wow zoomIn"
                    data-wow-duration="1s"
                >
                    <h4 className="display-6 secondary-count">
                    <span className="count-digit counter-loaded">98</span>%
                    </h4>
                    <p>Cardiology Services</p>
                </div>
                </div>
            </div>
            </div>
        </section>
        {/* Service Section */}
    </>

  )
}

export default ServiceSection