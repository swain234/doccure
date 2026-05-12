import ImageWithBasePath from "../../../../components/image-with-base-path";

const BannerSection = () => {
  return (
    <>
      {/* Banner Section Start */}
      <section className="banner-section-twelve">
        <div className="container">
          {/* start row */}
          <div className="row">
            <div className="col-lg-6">
              <div className="banner-left wow fadeInUp" data-wow-duration="1s">
                <div className="section-header section-header-nine">
                  <div className="rating-appointment flex-wrap">
                    <div className="avatar-list-stacked avatar-group-lg">
                      <span className="avatar avatar-rounded">
                        <ImageWithBasePath
                          src="assets/img/doctors/doctor-thumb-22.jpg"
                          alt="img"
                        />
                      </span>
                      <span className="avatar avatar-rounded">
                        <ImageWithBasePath
                          src="assets/img/doctors/doctor-thumb-23.jpg"
                          alt="img"
                        />
                      </span>
                      <span className="avatar avatar-rounded">
                        <ImageWithBasePath
                          src="assets/img/doctors/doctor-thumb-24.jpg"
                          alt="img"
                        />
                      </span>
                      <span className="avatar avatar-rounded">
                        <ImageWithBasePath
                          src="assets/img/doctors/doctor-thumb-25.jpg"
                          alt="img"
                        />
                      </span>
                      <span className="avatar avatar-rounded bg-primary d-inline-flex align-items-center justify-content-center">
                        <i className="isax isax-add fs-24" />
                      </span>
                    </div>
                    <div>
                      <p className="avatar-ttile">
                        5698+ <span> Results has been delivered </span>{" "}
                      </p>
                    </div>
                  </div>
                  <h1 className="section-title mb-0 mb-2">
                    Accurate Lab <br /> Results Delivered <br />
                    <span>to Your Doorstep</span>{" "}
                  </h1>
                  <p className="paragraph">
                    Trusted, fast, and precise laboratory testing powered by
                    advanced technology and qualified professionals around the
                    world.
                  </p>
                  <div className="search-input">
                    <i className="isax isax-search-normal search-icon" />
                    <input
                      type="text"
                      placeholder="Type to search for any result"
                      className="form-control"
                    />
                    <button className="btn btn-success">Search</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="banner-img-twelve wow fadeInUp"
                data-wow-duration="1s"
              >
                <ImageWithBasePath
                  src="assets/img/banner/banner-lab-img.png"
                  alt="banner"
                  className="img-fluid banner-lab-img"
                />
                <ImageWithBasePath
                  src="assets/img/banner/banner-lab-2.png"
                  alt="banner"
                  className="img-fluid banner-lab-img-2"
                />
                <ImageWithBasePath
                  src="assets/img/icons/banner-icon-10.png"
                  alt="banner"
                  className="img-fluid banner-icon-3"
                />
                <p className="badge one">Thyroid Tests</p>
                <p className="badge two">Diabetes Tests</p>
                <p className="badge three">Infection Tests</p>
                <p className="badge four">Blood Tests</p>
              </div>
            </div>
          </div>
          {/* end row */}
        </div>
        <ImageWithBasePath
          src="assets/img/bg/banner-shadow-1.png"
          alt="shadow"
          className="img-fluid shadow-img"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-lab-shdaow-1.png"
          alt="shadow"
          className="img-fluid shadow-img1"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-lab-shadow.png"
          alt="shadow"
          className="img-fluid shadow-img2"
        />
        <ImageWithBasePath
          src="assets/img/icons/banner-icon-3.svg"
          alt="shadow"
          className="img-fluid shadow-img3"
        />
      </section>
      {/* Banner Section End */}
    </>


  );
};

export default BannerSection;
