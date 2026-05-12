import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";
import { Link } from "react-router";

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // run once
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const buttons =
      document.querySelectorAll<HTMLButtonElement>(".animate-button");

    buttons.forEach((btn) => {
      const text = btn.getAttribute("data-text") ?? "";
      const container = btn.querySelector<HTMLParagraphElement>(".button-text");
      if (!container) return;

      container.innerHTML = "";

      const chars = text.split("");
      const total = chars.length;
      const angle = 360 / total;

      chars.forEach((char, i) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.style.setProperty("--index", i.toString());
        span.style.setProperty("--angle", angle.toString());
        container.appendChild(span);
      });
    });
  }, []); // run once after mount
  return (
    <>
      {/* About Section */}
      <section className="about-section-ten section" ref={sectionRef}>
        <div className="container">
          {/* Consult */}
          <div className="section-bottom">
            <div className="row g-4">
              <div className="col-lg-5">
                <div className="about-consult">
                  <div className="section-header section-header-ten">
                    <div className="section-sub-title">
                      <span className="sec-circle" aria-hidden="true" />
                      About Us
                    </div>
                    <h2 className="section-title">
                      Your Path to Parenthood Begins With Trusted Care
                    </h2>
                    <p>
                      Start your journey with expert support, advanced fertility
                      treatments, and compassionate guidance every step of the
                      way.
                    </p>
                  </div>
                  <Link to={all_routes.booking} className="btn btn-secondary">
                    <i className="isax isax-calendar-edit me-2" />
                    Book Consultaion
                  </Link>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="about-item-wrap">
                  <div className="row gx-0 gy-4">
                    <div className="col-md-6 d-flex">
                      <div className="about-item-ten flex-fill">
                        <div className="avatar-list-stacked">
                          <span className="avatar">
                            <ImageWithBasePath
                              src="assets/img/patients/patient24.jpg"
                              alt="patient"
                              className="img-fluid rounded-circle"
                            />
                          </span>
                          <span className="avatar">
                            <ImageWithBasePath
                              src="assets/img/patients/patient25.jpg"
                              alt="patient"
                              className="img-fluid rounded-circle"
                            />
                          </span>
                          <span className="avatar">
                            <ImageWithBasePath
                              src="assets/img/patients/patient26.jpg"
                              alt="patient"
                              className="img-fluid rounded-circle"
                            />
                          </span>
                          <span className="avatar">
                            <ImageWithBasePath
                              src="assets/img/patients/patient27.jpg"
                              alt="patient"
                              className="img-fluid rounded-circle"
                            />
                          </span>
                        </div>
                        <h3 className="custom-title">
                          <span>10K+</span> Parenthood Journeys
                        </h3>
                        <Link
                          to={all_routes.reviews}
                          className="link-secondary"
                        >
                          Read Stories
                          <i className="isax isax-arrow-right-1 ms-1" />
                        </Link>
                      </div>
                    </div>
                    <div className="col-md-6 d-flex">
                      <div className="about-item-eight flex-fill">
                        <button
                          className="animate-button"
                          data-text="100% Success Rate ."
                        >
                          <p className="button-text" />
                          <span className="button-circle" />
                        </button>
                        <h3 className="custom-title">Success Rate</h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Consult End */}
          {/* Term */}
          <div className="terms-sec">
            <div className="row g-4">
              {/* Term */}
              <div className="col-md-4">
                <div className="term-item">
                  <div className="term-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/term-01.svg"
                      alt="icon"
                      className="img-fluid"
                    />
                  </div>
                  <h3 className="custom-title">Expert Fertility Specialists</h3>
                </div>
              </div>
              {/* Term End */}
              {/* Term */}
              <div className="col-md-4">
                <div className="term-item">
                  <div className="term-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/term-02.svg"
                      alt="icon"
                      className="img-fluid"
                    />
                  </div>
                  <h3 className="custom-title">Personalized Treatment Plans</h3>
                </div>
              </div>
              {/* Term End */}
              {/* Term */}
              <div className="col-md-4">
                <div className="term-item">
                  <div className="term-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/term-03.svg"
                      alt="icon"
                      className="img-fluid"
                    />
                  </div>
                  <h3 className="custom-title">
                    Continuous Care &amp; Support
                  </h3>
                </div>
              </div>
              {/* Term End */}
            </div>
            <ImageWithBasePath
              src="assets/img/bg/term-bg-01.png"
              alt="bg"
              className="img-fluid term-bg-01"
            />
            <ImageWithBasePath
              src="assets/img/bg/term-bg-02.png"
              alt="bg"
              className="img-fluid term-bg-02"
            />
          </div>
          {/* Term End */}
          <div className="about-sec section">
            <div className="row align-items-center">
              {/* About Img */}
              <div className="col-lg-6">
                <div className="about-img-ten">
                  <div className="about-img-01">
                    <ImageWithBasePath
                      src="assets/img/about/about-05.png"
                      className="img-fluid"
                      alt="about"
                    />
                    <div className="card-shape" />
                  </div>
                  <div className="about-exp">
                    12+<span>years of Experience</span>
                  </div>
                </div>
              </div>
              {/* About Img End */}
              {/* About Content */}
              <div className="col-lg-6">
                <div className="about-content-ten">
                  <div className="section-header section-header-ten">
                    <div className="section-sub-title">
                      <span className="sec-circle" aria-hidden="true" />
                      About Us
                    </div>
                    <h2 className="section-title">
                      Your Trusted Partner in Fertility Care
                    </h2>
                    <p>
                      Starting a family is a deeply personal journey and we’re
                      here to support you with compassion, expertise, and hope.
                      Our fertility specialists combine advanced reproductive
                      technology with personalized care to guide you through
                      every step of your parenthood journey.{" "}
                    </p>
                  </div>
                  <div
                    className="mission-item-ten wow fadeInUp"
                    data-wow-delay="0.2s"
                    data-wow-duration="1s"
                  >
                    <div className="mission-icon">
                      <div className="mission-inner">
                        <ImageWithBasePath
                          src="assets/img/icons/mission-03.svg"
                          alt="mission"
                          className="img-fluid"
                        />
                      </div>
                    </div>
                    <div>
                      <h3 className="custom-title">
                        Decades of Combined Medical Expertise
                      </h3>
                      <p>
                        Guiding your parenthood journey with seasoned
                        specialists.
                      </p>
                    </div>
                  </div>
                  <div
                    className="mission-item-ten wow fadeInUp"
                    data-wow-delay="0.2s"
                    data-wow-duration="1s"
                  >
                    <div className="mission-icon">
                      <div className="mission-inner">
                        <ImageWithBasePath
                          src="assets/img/icons/mission-04.svg"
                          alt="mission"
                          className="img-fluid"
                        />
                      </div>
                    </div>
                    <div>
                      <h3 className="custom-title">
                        Empowering Parenthood Through Science
                      </h3>
                      <p>
                        Combining medical innovation with care for every family.
                      </p>
                    </div>
                  </div>
                  <div className="view-more">
                    <Link to={all_routes.aboutUs} className="btn btn-secondary">
                      More About Us
                      <i className="isax isax-arrow-right-3 ms-2" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {/* About Content End */}
          </div>
          <div className="counter-sec">
            <div className="row g-4">
              {/* Counter Item */}
              <div className="col-lg-3 col-sm-6 d-flex">
                <div className="counter-item-ten flex-fill">
                  <h3>
                    <span className="counter">30</span>+
                  </h3>
                  <p>Successful Treatment</p>
                </div>
              </div>
              {/* Counter Item End */}
              {/* Counter Item */}
              <div className="col-lg-3 col-sm-6 d-flex">
                <div className="counter-item-ten flex-fill">
                  <h3>{isVisible && <CountUp end={500} duration={2} />}+</h3>
                  <p>Expert Specialists</p>
                </div>
              </div>
              {/* Counter Item End */}
              {/* Counter Item */}
              <div className="col-lg-3 col-sm-6 d-flex">
                <div className="counter-item-ten flex-fill">
                  <h3>{isVisible && <CountUp end={20} duration={2} />}K</h3>
                  <p>Healthy Babies Born</p>
                </div>
              </div>
              {/* Counter Item End */}
              {/* Counter Item */}
              <div className="col-lg-3 col-sm-6 d-flex">
                <div className="counter-item-ten flex-fill">
                  <h3>{isVisible && <CountUp end={24} duration={2} />}/7</h3>
                  <p>Pregnancy &amp; Labor Support</p>
                </div>
              </div>
              {/* Counter Item End */}
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/about-bg-05.png"
          alt="bg"
          className="about-bg-01"
        />
      </section>
      {/* About Section End */}
    </>
  );
};

export default AboutSection;
