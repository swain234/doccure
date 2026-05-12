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
      <section className="about-section-seven section" ref={sectionRef}>
        <div className="container">
          <div className="counter-sec section-bottom">
            <div className="row g-4">
              {/* Counter Item */}
              <div className="col-xl-3 col-sm-6 d-flex">
                <div className="counter-item-seven flex-fill">
                  <h2>{isVisible && <CountUp end={12} duration={2} />}+</h2>
                  <p className="sub-title">Years Experience</p>
                </div>
              </div>
              {/* Counter Item End */}
              {/* Counter Item */}
              <div className="col-xl-3 col-sm-6 d-flex">
                <div className="counter-item-seven flex-fill">
                  <h2>{isVisible && <CountUp end={15000} duration={2} />}+</h2>
                  <p className="sub-title">Patients Treated Worldwide</p>
                </div>
              </div>
              {/* Counter Item End */}
              {/* Counter Item */}
              <div className="col-xl-3 col-sm-6 d-flex">
                <div className="counter-item-seven flex-fill">
                  <h2>{isVisible && <CountUp end={98} duration={2} />}%</h2>
                  <p className="sub-title">Success Rate</p>
                </div>
              </div>
              {/* Counter Item End */}
              {/* Counter Item */}
              <div className="col-xl-3 col-sm-6 d-flex">
                <div className="counter-item-seven flex-fill">
                  <h2>{isVisible && <CountUp end={20} duration={2} />}+</h2>
                  <p className="sub-title">Cardiology Services</p>
                </div>
              </div>
              {/* Counter Item End */}
            </div>
          </div>
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-img-seven">
                <div className="about-img-01">
                  <ImageWithBasePath
                    src="assets/img/about/about-04.jpg"
                    className="img-fluid"
                    alt="about"
                  />
                </div>
                <div className="about-img-02">
                  <ImageWithBasePath
                    src="assets/img/about/about-05.jpg"
                    className="img-fluid"
                    alt="about"
                  />
                </div>
                <button
                  className="animate-button"
                  data-text="Cardiology Health Care"
                >
                  <p className="button-text" />
                  <span className="button-circle" />
                </button>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-content-seven">
                <div className="section-header section-header-seven">
                  <div className="section-sub-title">About Us</div>
                  <h2 className="section-title">
                    Compassionate patient care to deliver the{" "}
                    <span>best outcomes.</span>
                  </h2>
                  <p>
                    With over two decades of excellence in cardiac care, We are
                    at the forefront of cardiovascular medicine. Our team of
                    highly skilled cardiologists combines.
                  </p>
                </div>
                <div
                  className="mission-item-five wow fadeInUp"
                  data-wow-delay="0.2s"
                  data-wow-duration="1s"
                >
                  <div className="mission-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/mission-02.svg"
                      alt="mission"
                      className="img-fluid"
                    />
                  </div>
                  <div>
                    <h3 className="custom-title">Our Mission</h3>
                    <p>
                      To nurture healthy, happy, and confident children by
                      combining medical excellence with empathy and
                      understanding.
                    </p>
                  </div>
                </div>
                <ul className="about-list-two">
                  <li>
                    We are equipped with the latest diagnostic and treatment
                    facilities.
                  </li>
                  <li>
                    Ensuring accurate diagnoses and effective treatments.&nbsp;
                  </li>
                  <li>Unique needs and create personalized treatment plans.</li>
                </ul>
                <div className="view-more">
                  <Link
                    to={all_routes.aboutUs}
                    className="btn btn-white theme-7-btn"
                  >
                    Know More
                    <span className="icon">
                      <i className="isax isax-arrow-right-3" />
                    </span>
                  </Link>
                  <div className="about-rating">
                    <div className="avatar-list-stacked avatar-group-lg">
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
                    <p>More then 4.9K clients reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/about-bg-04.png"
          alt="bg"
          className="about-bg-01"
        />
      </section>
      {/* About Section End */}
    </>
  );
};

export default AboutSection;
