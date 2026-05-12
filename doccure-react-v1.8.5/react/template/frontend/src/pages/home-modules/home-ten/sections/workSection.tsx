import ImageWithBasePath from "@/components/image-with-base-path";

const WorkSection = () => {
  return (
    <>
      {/* Work Section */}
      <section className="work-section-ten section">
        <div className="container">
          <div className="section-header section-header-ten text-center">
            <div className="section-sub-title">
              <span className="sec-circle" aria-hidden="true" />
              How It Works
            </div>
            <h2 className="section-title">
              A Simple Guide to Your Fertility Journey
            </h2>
          </div>
          <div className="row g-4 justify-content-center">
            {/* Work Item */}
            <div className="col-xl-3 col-md-6 d-flex">
              <div className="work-item-ten flex-fill">
                <div className="work-img">
                  <div className="work-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/work-05.svg"
                      alt="service"
                      className="img-fluid"
                    />
                    <div className="number">1</div>
                  </div>
                  <ImageWithBasePath
                    src="assets/img/icons/test-01.svg"
                    alt="icon"
                    className="img-fluid work-01"
                  />
                  <ImageWithBasePath
                    src="assets/img/icons/test-02.svg"
                    alt="icon"
                    className="img-fluid work-02"
                  />
                </div>
                <div className="work-content">
                  <h3 className="custom-title">Select Your Service</h3>
                  <p>
                    Choose the type of consultation you need based on your
                    concerns and goals.
                  </p>
                </div>
                <ImageWithBasePath
                  src="assets/img/bg/arrow-down.png"
                  alt="bg"
                  className="arrow-down-bg"
                />
              </div>
            </div>
            {/* Work Item End */}
            {/* Work Item */}
            <div className="col-xl-3 col-md-6 d-flex">
              <div className="work-item-ten work-two flex-fill">
                <div className="work-img">
                  <div className="work-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/work-06.svg"
                      alt="service"
                      className="img-fluid"
                    />
                    <div className="number">2</div>
                  </div>
                  <ImageWithBasePath
                    src="assets/img/icons/test-01.svg"
                    alt="icon"
                    className="img-fluid work-01"
                  />
                  <ImageWithBasePath
                    src="assets/img/icons/test-02.svg"
                    alt="icon"
                    className="img-fluid work-02"
                  />
                </div>
                <div className="work-content">
                  <h3 className="custom-title">Pick Your Specialist</h3>
                  <p>
                    Browse experts and select the doctor who best matches your
                    preferences.
                  </p>
                </div>
                <ImageWithBasePath
                  src="assets/img/bg/arrow-up.png"
                  alt="bg"
                  className="arrow-up-bg"
                />
              </div>
            </div>
            {/* Work Item End */}
            {/* Work Item */}
            <div className="col-xl-3 col-md-6 d-flex">
              <div className="work-item-ten flex-fill">
                <div className="work-img">
                  <div className="work-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/work-07.svg"
                      alt="service"
                      className="img-fluid"
                    />
                    <div className="number">3</div>
                  </div>
                  <ImageWithBasePath
                    src="assets/img/icons/test-01.svg"
                    alt="icon"
                    className="img-fluid work-01"
                  />
                  <ImageWithBasePath
                    src="assets/img/icons/test-02.svg"
                    alt="icon"
                    className="img-fluid work-02"
                  />
                </div>
                <div className="work-content">
                  <h3 className="custom-title">Choose Date &amp; Time</h3>
                  <p>
                    View available slots and book a time that works best for
                    your schedule.
                  </p>
                </div>
                <ImageWithBasePath
                  src="assets/img/bg/arrow-down.png"
                  alt="bg"
                  className="arrow-down-bg"
                />
              </div>
            </div>
            {/* Work Item End */}
            {/* Work Item */}
            <div className="col-xl-3 col-md-6 d-flex">
              <div className="work-item-ten work-two flex-fill">
                <div className="work-img">
                  <div className="work-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/work-08.svg"
                      alt="service"
                      className="img-fluid"
                    />
                    <div className="number">4</div>
                  </div>
                  <ImageWithBasePath
                    src="assets/img/icons/test-01.svg"
                    alt="icon"
                    className="img-fluid work-01"
                  />
                  <ImageWithBasePath
                    src="assets/img/icons/test-02.svg"
                    alt="icon"
                    className="img-fluid work-02"
                  />
                </div>
                <div className="work-content">
                  <h3 className="custom-title">Confirm &amp; Attend</h3>
                  <p>
                    Complete the booking &amp; join your appointment with
                    instant confirmation.
                  </p>
                </div>
              </div>
            </div>
            {/* Work Item End */}
          </div>
        </div>
      </section>
      {/* Work Section End */}
    </>
  );
};

export default WorkSection;
