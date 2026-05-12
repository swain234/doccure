import { Link } from "react-router";
import ImageWithBasePath from "../../../../components/image-with-base-path";

const AppSection = () => {
  return (
    <>
      {/* App Section */}
      <section className="app-section app-sec-one p-0">
        <div className="container">
          <div className="app-bg">
            <div className="row">
              <div className="col-lg-6 col-md-12">
                <div className="app-content d-flex flex-column justify-content-center">
                  <div
                    className="section-header section-header-one wow zoomIn"
                    data-wow-duration="1s"
                  >
                    <p className="mt-0 mb-0">Working for Your Better Health.</p>
                    <h2 className="section-title">
                      {" "}
                      Download the Doccure App today!{" "}
                    </h2>
                  </div>
                  <div
                    className="google-imgs wow fadeOutDown"
                    data-wow-duration="1s"
                  >
                    <Link to="#">
                      <ImageWithBasePath
                        src="assets/img/icons/app-store.svg"
                        alt="img"
                      />
                    </Link>
                    <Link to="#">
                      <ImageWithBasePath
                        src="assets/img/icons/google-play.svg"
                        alt="img"
                      />
                    </Link>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-6 col-md-12 wow fadeOutDown"
                data-wow-duration="1s"
              >
                <div className="mobile-img">
                  <ImageWithBasePath
                    src="assets/img/mobile-img.png"
                    className="img-fluid"
                    alt="img"
                  />
                </div>
              </div>
            </div>
            <div className="app-bgs">
              <ImageWithBasePath
                src="assets/img/bg/app-bg-02.png"
                alt="img"
                className="app-bg-01"
              />
              <ImageWithBasePath
                src="assets/img/bg/app-bg-03.png"
                alt="img"
                className="app-bg-02"
              />
              <ImageWithBasePath
                src="assets/img/bg/app-bg-04.png"
                alt="img"
                className="app-bg-03"
              />
            </div>
          </div>
        </div>
      </section>
      {/* /App Section */}
    </>
  );
};

export default AppSection;
