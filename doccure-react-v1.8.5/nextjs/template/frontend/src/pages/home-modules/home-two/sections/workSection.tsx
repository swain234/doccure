import ImageWithBasePath from "../../../../components/image-with-base-path"


const WorkSection = () => {
  return (
    <>
  {/* Work Section */}
  <section className="section work-section-two">
    <div className="container">
      <div className="row">
        <div className="col-xl-5">
          <div className="work-img-two">
            <ImageWithBasePath
              src="assets/img/about/about-01.png"
              alt="work"
              className="img-fluid"
            />
          </div>
        </div>
        <div
          className="col-xl-7 wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="section-header section-header-two text-start">
            <div className="section-sub-title">
              <ImageWithBasePath src="assets/img/icons/section-icon.svg" alt="icon" />
              How it Works
            </div>
            <h2 className="section-title mb-0">
              4 Easy Steps to <span>Get Your Solution</span>
            </h2>
          </div>
          <div className="row g-4">
            {/* Work Item */}
            <div className="col-md-6 d-flex">
              <div
                className="work-item w-100 wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <div className="work-icon">
                  <ImageWithBasePath src="assets/img/icons/search.svg" alt="search doctor" />
                </div>
                <div>
                  <h3 className="custom-title">Search Doctor</h3>
                  <p>
                    Search for a doctor based on specialization, location, or
                    availability.{" "}
                  </p>
                </div>
              </div>
            </div>
            {/* Work Item End */}
            {/* Work Item */}
            <div className="col-md-6 d-flex">
              <div
                className="work-item w-100 wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <div className="work-icon">
                  <ImageWithBasePath src="assets/img/icons/profile.svg" alt="profile" />
                </div>
                <div>
                  <h3 className="custom-title">Check Profile</h3>
                  <p>
                    Explore detailed doctor profiles on our platform to make
                    informed healthcare.{" "}
                  </p>
                </div>
              </div>
            </div>
            {/* Work Item End */}
            {/* Work Item */}
            <div className="col-md-6 d-flex">
              <div
                className="work-item w-100 wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <div className="work-icon">
                  <ImageWithBasePath src="assets/img/icons/schedule.svg" alt="booking" />
                </div>
                <div>
                  <h3 className="custom-title">Schedule Boooking</h3>
                  <p>
                    After choose your preferred doctor, select a convenient time
                    slot, &amp; confirm.{" "}
                  </p>
                </div>
              </div>
            </div>
            {/* Work Item End */}
            {/* Work Item */}
            <div className="col-md-6 d-flex">
              <div
                className="work-item w-100 wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <div className="work-icon">
                  <ImageWithBasePath
                    src="assets/img/icons/solution.svg"
                    alt="your solution"
                  />
                </div>
                <div>
                  <h3 className="custom-title">Get Your Solution</h3>
                  <p>
                    Search for a doctor based on specialization, location, or
                    availability.{" "}
                  </p>
                </div>
              </div>
            </div>
            {/* Work Item End */}
          </div>
        </div>
      </div>
    </div>
    <ImageWithBasePath
      src="assets/img/bg/about-bg.png"
      alt="bg"
      className="img-fluid work-bg-01"
    />
    <ImageWithBasePath src="assets/img/bg/work-bg.png" alt="bg" className="work-bg-02" />
    <ImageWithBasePath src="assets/img/bg/work-bg-01.png" alt="bg" className="work-bg-03" />
    <ImageWithBasePath src="assets/img/bg/work-bg-02.png" alt="bg" className="work-bg-04" />
  </section>
  {/* Work Section End */}
</>

  )
}

export default WorkSection