import ImageWithBasePath from "@/components/image-with-base-path"


const WorkSection = () => {
  return (
   <>
  {/* Work Section */}
  <section className="work-section-seven section">
    <div className="container">
      <div className="row">
        <div className="col-xxl-10 col-lg-11 mx-auto">
          <div className="section-header section-header-seven text-center">
            <div className="section-sub-title">
              Trusted Heart Care Since 2003
            </div>
            <h2 className="section-title">
              We combine advanced medical technology with compassionate care to{" "}
              <span>deliver cardiac healthcare</span>
            </h2>
          </div>
        </div>
      </div>
      <div className="row g-4">
        {/* Work Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="work-item-two flex-fill">
            <h3 className="custom-title">
              Compassionate Care &amp; Treatments
            </h3>
            <div className="work-info">
              <div className="work-icon">
                <ImageWithBasePath
                  src="assets/img/icons/work-01.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
              <div className="count-number">01</div>
            </div>
            <p>Patient-centered approach with personalized attention</p>
          </div>
        </div>
        {/* Work Item End */}
        {/* Work Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="2s"
        >
          <div className="work-item-two flex-fill">
            <h3 className="custom-title">Quick Results &amp; Reports</h3>
            <div className="work-info">
              <div className="work-icon">
                <ImageWithBasePath
                  src="assets/img/icons/work-02.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
              <div className="count-number">02</div>
            </div>
            <p>Fast turnaround time for all diagnostic tests</p>
          </div>
        </div>
        {/* Work Item End */}
        {/* Work Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="3s"
        >
          <div className="work-item-two flex-fill">
            <h3 className="custom-title">Latest Diagnostic Technology</h3>
            <div className="work-info">
              <div className="work-icon">
                <ImageWithBasePath
                  src="assets/img/icons/work-03.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
              <div className="count-number">03</div>
            </div>
            <p>State of the art equipment for accurate diagnosis</p>
          </div>
        </div>
        {/* Work Item End */}
        {/* Work Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="4s"
        >
          <div className="work-item-two flex-fill">
            <h3 className="custom-title">Affordable Packages For Checkups</h3>
            <div className="work-info">
              <div className="work-icon">
                <ImageWithBasePath
                  src="assets/img/icons/work-04.svg"
                  alt="icon"
                  className="img-fluid"
                />
              </div>
              <div className="count-number">04</div>
            </div>
            <p>Transparent pricing with flexible payment options</p>
          </div>
        </div>
        {/* Work Item End */}
      </div>
      <div className="text-center">
        <div className="connect-badge">
          Consult top doctors online for any health concern{" "}
          <span>Connect within 60secs</span>
        </div>
      </div>
    </div>
  </section>
  {/* Work Section End */}
</>

  )
}

export default WorkSection