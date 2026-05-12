import type { LightboxSlide } from "@/components/common-lightbox/Lightbox";
import Lightbox from "@/components/common-lightbox/Lightbox";
import ImageWithBasePath from "@/components/image-with-base-path";
import { useEffect, useState } from "react";

const AboutusSection = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Slides can be images or videos
  const slides: LightboxSlide[] = [
    {
      type: "video",
      src: "https://www.youtube.com/embed/MyQxnFgPgQU?si=Z9y2WdynImbFnqL2",
      alt: "About Video",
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
      {/* Start Aboutus */}
      <section className="about-section-six section">
        <div className="container">
          {/* start row */}
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="about-img-six">
                <ImageWithBasePath
                  src="assets/img/about/about-03.jpg"
                  alt="about"
                  className="img-fluid img-one"
                />
                <ImageWithBasePath
                  src="assets/img/about/about-04.png"
                  alt="about"
                  className="img-fluid img-two"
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
            <div className="col-lg-6">
              <div className="about-content-six">
                <div className="section-header section-header-six">
                  <div className="section-sub-title ms-0">About Us</div>
                  <h2 className="section-title">
                    Our Story of <span className="line-6">Compassionate</span>{" "}
                    Veterinary Care
                  </h2>
                  <p>
                    At Doccure, we are passionate about providing compassionate,
                    high-quality veterinary care for your beloved pets. With a
                    team of experienced veterinarians, technicians, and support
                    staff, we are dedicated to ensuring the health and well
                    being of animals.
                  </p>
                </div>
                <div className="about d-flex align-items-center gap-4">
                  {/* Mission */}
                  <div
                    className={`about-vision ${
                      activeIndex === 0 ? "active" : ""
                    }`}
                    onMouseEnter={() => setActiveIndex(0)}
                  >
                    <h3 className="custom-title">Our Mission</h3>
                    <p className="para">
                      Our mission is to provide exceptional veterinary care
                      through personalized services and advanced treatments. We
                      are dedicated to fostering long-term relationships with
                      pets.
                    </p>
                    <ImageWithBasePath
                      src="assets/img/icons/banner-icon-6.png"
                      alt="banner-icon"
                      className="img-fluid icon-one"
                    />
                  </div>

                  {/* Vision */}
                  <div
                    className={`about-vision ${
                      activeIndex === 1 ? "active" : ""
                    }`}
                    onMouseEnter={() => setActiveIndex(1)}
                  >
                    <h3 className="custom-title">Our Vision</h3>
                    <p className="para">
                      Our mission is to provide exceptional veterinary care
                      through personalized services and advanced treatments. We
                      are dedicated to fostering long-term relationships with
                      pets.
                    </p>
                    <ImageWithBasePath
                      src="assets/img/icons/banner-icon-6.png"
                      alt="banner-icon"
                      className="img-fluid icon-one"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* end row */}
        </div>
        <ImageWithBasePath
          src="assets/img/about/about-img-2.png"
          alt="about-img"
          className="img-fluid element-1"
        />
        <ImageWithBasePath
          src="assets/img/icons/foot-prints-1.png"
          alt="about-img"
          className="img-fluid element-2"
        />
        <ImageWithBasePath
          src="assets/img/icons/about-icons-1.svg"
          alt="about-img"
          className="img-fluid element-3"
        />
      </section>
      {/* End Aboutus */}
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

export default AboutusSection;
