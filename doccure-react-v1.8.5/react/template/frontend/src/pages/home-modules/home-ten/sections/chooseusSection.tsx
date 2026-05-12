import ImageWithBasePath from "@/components/image-with-base-path"


const ChooseusSection = () => {
  return (
    <>
  {/* Chooseus Section */}
  <section className="whychoose-section-ten section">
    <div className="container">
      <div className="section-header section-header-ten section-white text-center">
        <div className="section-sub-title">
          <span className="sec-circle" aria-hidden="true" />
          Why Choose Us
        </div>
        <h2 className="section-title">Why Families Trust Us</h2>
      </div>
      <div className="row g-4">
        {/* Choose Item */}
        <div
          className="col-lg-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="choose-item-ten flex-fill">
            <div className="choose-icon">
              <ImageWithBasePath
                src="assets/img/icons/choose-05.svg"
                alt="icon"
                className="img-fluid"
              />
            </div>
            <div>
              <h3 className="custom-title">Advanced Lab Technology</h3>
              <p>
                Our advanced lab technology and precise monitoring ensure safe
                and successful treatment outcomes.
              </p>
            </div>
          </div>
        </div>
        {/* Choose Item End */}
        {/* Choose Item */}
        <div
          className="col-lg-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="choose-item-ten flex-fill">
            <div className="choose-icon">
              <ImageWithBasePath
                src="assets/img/icons/choose-06.svg"
                alt="icon"
                className="img-fluid"
              />
            </div>
            <div>
              <h3 className="custom-title">Experienced Embryologists</h3>
              <p>
                Experienced embryologists ensure your embryos receive the
                highest level of care.
              </p>
            </div>
          </div>
        </div>
        {/* Choose Item End */}
        {/* Choose Item */}
        <div
          className="col-lg-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="choose-item-ten flex-fill">
            <div className="choose-icon">
              <ImageWithBasePath
                src="assets/img/icons/choose-07.svg"
                alt="icon"
                className="img-fluid"
              />
            </div>
            <div>
              <h3 className="custom-title">Personalized Care Protocols</h3>
              <p>
                Our specialists create personalized treatment plans tailored to
                your unique needs and goals.
              </p>
            </div>
          </div>
        </div>
        {/* Choose Item End */}
        {/* Choose Item */}
        <div
          className="col-lg-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="choose-item-ten flex-fill">
            <div className="choose-icon">
              <ImageWithBasePath
                src="assets/img/icons/choose-08.svg"
                alt="icon"
                className="img-fluid"
              />
            </div>
            <div>
              <h3 className="custom-title">Compassionate Emotional Support</h3>
              <p>
                We guide you with compassionate support from your first visit to
                pregnancy confirmation.
              </p>
            </div>
          </div>
        </div>
        {/* Choose Item End */}
      </div>
    </div>
    <ImageWithBasePath
      src="assets/img/bg/choose-bg-6.png"
      alt="bg"
      className="choose-bg-01"
    />
    <ImageWithBasePath
      src="assets/img/bg/choose-bg-7.png"
      alt="bg"
      className="choose-bg-02"
    />
  </section>
  {/* Chooseus Section End */}
</>

  )
}

export default ChooseusSection