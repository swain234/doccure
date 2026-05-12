import ImageWithBasePath from "@/components/image-with-base-path"


const MissionSection = () => {
  return (
    <>
  {/* Mission Section */}
  <section className="mission-section mission-section-three section overflow-hidden">
    <div className="container">
      {/* start row */}
      <div className="row align-items-center">
        <div className="col-lg-6">
          <div className="mission-left">
            <div
              className="section-header section-header-three aos"
              data-aos="fade-up"
            >
              <p className="title">
                <i className="fa-solid fa-circle" />
                Who We Are
              </p>
            </div>
            <h2 className="mission-title"> 12</h2>
            <p className="mission-sub-title">
              YEARS OF DENTAL <span className="d-block">EXPERIENCE</span>
            </p>
            <div className="rating-appointment flex-wrap gap-2">
              <div className="avatar-list-stacked avatar-group-lg">
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath
                    className="border border-white"
                    src="assets/img/doctors/doctor-thumb-22.jpg"
                    alt="img"
                  />
                </span>
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath
                    className="border border-white"
                    src="assets/img/doctors/doctor-thumb-23.jpg"
                    alt="img"
                  />
                </span>
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath
                    className="border border-white"
                    src="assets/img/doctors/doctor-thumb-24.jpg"
                    alt="img"
                  />
                </span>
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath
                    className="border border-white"
                    src="assets/img/doctors/doctor-thumb-25.jpg"
                    alt="img"
                  />
                </span>
              </div>
              <div>
                <p className="avatar-ttile">
                  More then 25K clients<span className="d-block">reviews</span>{" "}
                </p>
              </div>
            </div>
            <ImageWithBasePath
              src="assets/img/icons/service-element-1.svg"
              alt="element"
              className="img-1"
            />
          </div>
        </div>
        <div className="col-lg-6 mission-right">
          <div className="mission-item-three">
            <div className="mission-icon bg-success">
              <ImageWithBasePath
                src="assets/img/icons/target-icon-1.svg"
                alt="mission-1"
                className="img-fluid icon-1"
              />
            </div>
            <div className="mission-content">
              <h3 className="custom-title">Our Mission</h3>
              <p className="description">
                To provide exceptional dental care with compassion, the latest
                technology, ensuring patient leaves with a brighter smile.
              </p>
            </div>
          </div>
          <div className="mission-item-three">
            <div className="mission-icon bg-cyan">
              <ImageWithBasePath
                src="assets/img/icons/target-icon-2.svg"
                alt="mission-1"
                className="img-fluid icon-1"
              />
            </div>
            <div className="mission-content">
              <h3 className="custom-title">Our Vision</h3>
              <p className="description">
                To be the most trusted dental clinic, known for transforming
                lives through advanced, painless &amp; personalized patient
                care.
              </p>
            </div>
          </div>
          <div className="mission-item-three mb-0">
            <div className="mission-icon bg-pink">
              <ImageWithBasePath
                src="assets/img/icons/target-icon-3.svg"
                alt="mission-1"
                className="img-fluid icon-1"
              />
            </div>
            <div className="mission-content">
              <h3 className="custom-title">Why We Care</h3>
              <p className="description">
                Oral health is vital to overall well-being. We're passionate
                about educating and empowering our patients to healthy smiles
                for life.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
    <ImageWithBasePath
      src="assets/img/about/element-dent-03.png"
      alt="element"
      className="img-fluid element-1"
    />
  </section>
  {/* /Mission Section */}
</>

  )
}

export default MissionSection