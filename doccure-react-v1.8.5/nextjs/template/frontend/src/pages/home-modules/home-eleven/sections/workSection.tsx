import ImageWithBasePath from "@/components/image-with-base-path"

const WorkSection = () => {
  return (
   <>
  {/* Work Section Start */}
  <section className="work-section-eleven section">
    <div className="container">
      <div
        className="section-header section-header-eleven text-center wow fadeInUp"
        data-wow-duration="1s"
      >
        <div className="title">
          <ImageWithBasePath
            src="assets/img/icons/arrow-left.svg"
            alt="arrow"
            className="img-fluid icon-1"
          />
          Our Work Process
          <ImageWithBasePath
            src="assets/img/icons/arrow-right.svg"
            alt="arrow"
            className="img-fluid icon-2"
          />
        </div>
        <h2 className="section-title">
          {" "}
          How We Transform Your Aesthetic Goals
        </h2>
      </div>
      <div className="work-details-eleven">
        {/* start row */}
        <div className="row g-5">
          <div className="col-lg-3 col-sm-6">
            {/* Item 1 */}
            <div
              className="work-item-eleven wow fadeInUp"
              data-wow-duration="1s"
            >
              <div className="step">
                <span>
                  {" "}
                  <i className="fa-solid fa-circle" /> Step 1
                </span>
              </div>
              <div className="arrow-img">
                <span>
                  <i className="isax isax-arrow-down-1" />
                </span>
              </div>
              <div className="work-content">
                <h3 className="custom-title"> Initial Consultation </h3>
                <div className="work-img">
                  <ImageWithBasePath
                    src="assets/img/category/work-img-1.jpg"
                    alt="work"
                    className="img-fluid img-one"
                  />
                  <div className="text">
                    At the initial stage, our experts understand your needs and
                    recommend the best treatment.
                  </div>
                </div>
              </div>
              <ImageWithBasePath
                src="assets/img/icons/arrow-icon.png"
                alt="arrow"
                className="img-fluid slide-arrow-icon"
              />
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            {/* Item 2 */}
            <div
              className="work-item-eleven two wow fadeInUp"
              data-wow-duration="2s"
            >
              <div className="step">
                <span>
                  {" "}
                  <i className="fa-solid fa-circle" /> Step 2
                </span>
              </div>
              <div className="arrow-img">
                <span>
                  <i className="isax isax-arrow-down-1" />
                </span>
              </div>
              <div className="work-content">
                <h3 className="custom-title"> Treatment Planning </h3>
                <div className="work-img">
                  <ImageWithBasePath
                    src="assets/img/category/work-img-2.jpg"
                    alt="work"
                    className="img-fluid img-one"
                  />
                  <div className="text">
                    Our experts create a customized surgical or non surgical
                    plan tailored to your unique needs.
                  </div>
                </div>
              </div>
              <ImageWithBasePath
                src="assets/img/icons/arrow-icon.png"
                alt="arrow"
                className="img-fluid slide-arrow-icon"
              />
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            {/* Item 3 */}
            <div
              className="work-item-eleven three wow fadeInUp"
              data-wow-duration="3s"
            >
              <div className="step">
                <span>
                  {" "}
                  <i className="fa-solid fa-circle" /> Step 3
                </span>
              </div>
              <div className="arrow-img">
                <span>
                  <i className="isax isax-arrow-down-1" />
                </span>
              </div>
              <div className="work-content">
                <h3 className="custom-title"> Procedure Execution</h3>
                <div className="work-img">
                  <ImageWithBasePath
                    src="assets/img/category/work-img-3.jpg"
                    alt="work"
                    className="img-fluid img-one"
                  />
                  <div className="text">
                    Our specialists carry out the procedure with precision,
                    ensuring safe and effective results.
                  </div>
                </div>
              </div>
              <ImageWithBasePath
                src="assets/img/icons/arrow-icon.png"
                alt="arrow"
                className="img-fluid slide-arrow-icon"
              />
            </div>
          </div>
          <div className="col-lg-3 col-sm-6">
            {/* Item 1 */}
            <div
              className="work-item-eleven four wow fadeInUp"
              data-wow-duration="4s"
            >
              <div className="step">
                <span>
                  {" "}
                  <i className="fa-solid fa-circle" /> Step 4
                </span>
              </div>
              <div className="arrow-img">
                <span>
                  <i className="isax isax-arrow-down-1" />
                </span>
              </div>
              <div className="work-content">
                <h3 className="custom-title"> Recovery Support </h3>
                <div className="work-img">
                  <ImageWithBasePath
                    src="assets/img/category/work-img-4.jpg"
                    alt="work"
                    className="img-fluid img-one"
                  />
                  <div className="text">
                    Our team provides continuous recovery support to ensure a
                    comfortable healing process.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ImageWithBasePath
      src="assets/img/bg/work-bg-one.png"
      alt="bg"
      className="img-fluid work-bg-one"
    />
    <ImageWithBasePath
      src="assets/img/bg/work-bg-2.png"
      alt="bg"
      className="img-fluid work-bg-two"
    />
    <ImageWithBasePath
      src="assets/img/bg/work-bg-3.png"
      alt="bg"
      className="img-fluid work-bg-three"
    />
    <ImageWithBasePath
      src="assets/img/bg/work-bg-4.png"
      alt="bg"
      className="img-fluid work-bg-four"
    />
    <ImageWithBasePath
      src="assets/img/bg/work-shadow.png"
      alt="bg"
      className="img-fluid work-bg-five"
    />
  </section>
  {/* Work Section Start */}
</>

  )
}

export default WorkSection