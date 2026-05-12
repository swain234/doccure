import { useEffect, useState } from "react";

import { Link } from "react-router-dom";
import { all_routes } from "../../../../routes/all_routes";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import type { LightboxSlide } from "../../../../components/common-lightbox/Lightbox";
import Lightbox from "../../../../components/common-lightbox/Lightbox";

const AboutSection: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Slides can be images or videos
  const slides: LightboxSlide[] = [
    {
      type: "video",
      src: "https://www.youtube.com/embed/MyQxnFgPgQU",
      alt: "About Video",
    },
    {
      type: "image",
      src: "assets/img/about/about.png",
      alt: "About Image",
    },
  ];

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
      <section className="section about-section-two">
        <div className="container">
          <div className="row align-items-center">
            {/* About Image */}
            <div className="col-lg-6">
              <div
                className="about-img-two wow fadeInUp"
                data-wow-duration="2s"
              >
                <ImageWithBasePath
                  src="assets/img/about/about.png"
                  alt="about"
                  className="img-fluid"
                />

                <button
                  type="button"
                  className="animate-button"
                  onClick={() => {
                    setCurrentIndex(0); // start with the video
                    setLightboxOpen(true);
                  }}
                  data-text="Play Video · Play Video ·"
                >
                  <p className="button-text" />
                  <span className="button-circle">
                    <i className="isax isax-play" />
                  </span>
                </button>
              </div>
            </div>

            {/* About Content */}
            <div className="col-lg-6">
              <div className="about-content-two">
                <div className="section-header section-header-two">
                  <div className="section-sub-title">
                    <ImageWithBasePath src="assets/img/icons/section-icon.svg" alt="icon" />
                    About Us
                  </div>
                  <h2 className="section-title">
                    We Understand That Each One Is Unique &amp; Their{" "}
                    <span>Health Journey.</span>
                  </h2>
                  <p>
                    We aim to provide faster diagnosis, clearer insights, and
                    more accurate treatment decisions ensuring every patient
                    receives safe, precise, and personalized care.
                  </p>
                </div>
                <div className="row g-4">
                  <div className="col-md-6">
                    <div
                      className="mission-item wow fadeInUp"
                      data-wow-delay="0.2s"
                      data-wow-duration="1s"
                    >
                      <div className="mission-inner">
                        <div className="mission-info">
                          <div className="mission-icon bg-primary">
                            <ImageWithBasePath
                              src="assets/img/icons/mission.svg"
                              alt="mission"
                              className="img-fluid"
                            />
                          </div>
                          <h3 className="custom-title">Our Mission</h3>
                        </div>
                        <p>
                          To deliver compassionate, patient-first healthcare by
                          combining expert clinical judgment with technology.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div
                      className="mission-item wow fadeInUp"
                      data-wow-delay="0.2s"
                      data-wow-duration="4s"
                    >
                      <div className="mission-inner">
                        <div className="mission-info">
                          <div className="mission-icon bg-secondary">
                            <ImageWithBasePath
                              src="assets/img/icons/vision.svg"
                              alt="vision"
                              className="img-fluid"
                            />
                          </div>
                          <h3 className="custom-title">Our Vision</h3>
                        </div>
                        <p>
                          Empower doctors to detect conditions earlier, improve
                          outcomes, and redefine the future of modern
                          healthcare.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <Link
                  to={all_routes.aboutUs}
                  className="btn btn-md btn-primary"
                >
                  Know More
                  <i className="isax isax-arrow-right-34 ms-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        images={slides}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(index) => setCurrentIndex(index)}
      />
    </>
  );
};

export default AboutSection;
