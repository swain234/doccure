import ImageWithBasePath from "@/components/image-with-base-path"


const WhySection = () => {
  return (
    <>
  {/* Start Why */}
  <section className="whychoose-section-six section">
    <div className="container">
      {/* start row */}
      <div className="row">
        <div className="col-xl-6">
          <div className="section-header-six">
            <div className="section-sub-title ms-0"> Benefits </div>
            <h2 className="section-title">
              Why Pet Owners <span className="line-6">Trust Us</span>
            </h2>
            <p>
              {" "}
              At our clinic, we blend years of veterinary expertise with genuine
              compassion to deliver care that goes beyond treatment{" "}
            </p>
          </div>
          {/* Item 1 */}
          <div className="choose-item-six">
            <div className="choose-item-count">
              <span>01</span>
            </div>
            <div className="choose-item-content">
              <h3 className="custom-title">Experienced Veterinarians</h3>
              <p>
                {" "}
                Our team of highly qualified veterinarians brings years of
                hands-on experience and deep compassion for animals
              </p>
            </div>
          </div>
          {/* Item 2 */}
          <div className="choose-item-six">
            <div className="choose-item-count">
              <span>02</span>
            </div>
            <div className="choose-item-content">
              <h3 className="custom-title">24/7 Emergency Support</h3>
              <p>
                {" "}
                Whether it’s a late-night injury or sudden illness, our
                emergency care unit is equipped to respond quickly.
              </p>
            </div>
          </div>
          {/* Item 3 */}
          <div className="choose-item-six">
            <div className="choose-item-count">
              <span>03</span>
            </div>
            <div className="choose-item-content">
              <h3 className="custom-title">Modern Facilities</h3>
              <p>
                {" "}
                We combine the latest medical technology with advanced
                diagnostic &amp; tools to deliver comfortable treatments
              </p>
            </div>
          </div>
          {/* Item 4 */}
          <div className="choose-item-six mb-0">
            <div className="choose-item-count">
              <span>04</span>
            </div>
            <div className="choose-item-content">
              <h3 className="custom-title">Compassionate Care</h3>
              <p>
                {" "}
                Our gentle approach, friendly staff, and nurturing environment
                ensure that both pets &amp; their owners feel safe
              </p>
            </div>
          </div>
        </div>
        <div className="col-xl-6">
          <div className="whychoose-img">
            <ImageWithBasePath
              src="assets/img/about/choose-img-8.png"
              alt="choose-img"
              className="img-fluid img-one"
            />
            <ImageWithBasePath
              src="assets/img/about/choose-img-9.png"
              alt="choose-img"
              className="img-fluid img-two"
            />
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
    <ImageWithBasePath
      src="assets/img/about/choose-img-10.png"
      alt="choose-img"
      className="img-fluid element-1"
    />
  </section>
  {/* End Why */}
</>

  )
}

export default WhySection