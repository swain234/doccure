import ImageWithBasePath from "@/components/image-with-base-path"

const ServicesSection = () => {
  return (
    <>
  {/* Services Section */}
  <section
    className="slider-section slider-section-three position-relative aos"
    data-aos="fade-up"
  >
    <div
      className="horizontal-slide slide-three d-flex"
      data-direction="left"
      data-speed="slow"
    >
      <div className="slide-list d-flex gap-4">
        <div className="services-slide">
          <h2>CLEANING</h2>
        </div>
        <div className="services-slide">
          <h2>WHITENING</h2>
        </div>
        <div className="services-slide">
          <h2>BRACES</h2>
        </div>
        <div className="services-slide">
          <h2>CLEANING</h2>
        </div>
        <div className="services-slide">
          <h2>WHITENING</h2>
        </div>
        <div className="services-slide">
          <h2>BRACES</h2>
        </div>
      </div>
    </div>
    <ImageWithBasePath
      src="assets//img/icons/service-element-2.svg"
      alt="element"
      className="img-1 img-fluid"
    />
  </section>
  {/* /Services Section */}
</>

  )
}

export default ServicesSection