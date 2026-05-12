import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import { useEffect } from "react";
import { Link } from "react-router";

const AboutSection = () => {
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
      {/* About Section Start */}
      <section className="about-section-eleven section overflow-hidden">
        <div className="container">
          {/* start row */}
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div
                className="about-img-eleven wow fadeInUp"
                data-wow-duration="1s"
              >
                <div className="about-img-left">
                  <Link to={all_routes.booking}>
                    <button
                      className="animate-button"
                      data-text="Cosmetics ! surgeries "
                    >
                      <p className="button-text" />
                      <span className="button-circle">
                        <i className="isax isax-arrow-right-1" />
                      </span>
                    </button>
                  </Link>
                  <ImageWithBasePath
                    src="assets/img/about/about-eleven-1.png"
                    alt="about-img"
                    className="img-fluid img-1"
                  />
                </div>
                <div className="about-img-right">
                  <ImageWithBasePath
                    src="assets/img/about/about-eleven-2.png"
                    alt="about-img"
                    className="img-fluid img-2"
                  />
                  <div className="experience">
                    <div className="count">
                      {" "}
                      <span>12+</span>
                    </div>
                    <div className="text">
                      <span>Experience</span>
                      <span className="text-1">Challenge</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div
                className="about-right-eleven wow fadeInUp"
                data-wow-duration="2s"
              >
                <div className="section-header section-header-eleven">
                  <div className="title">
                    <ImageWithBasePath
                      src="assets/img/icons/arrow-left.svg"
                      alt="arrow"
                      className="img-fluid icon-1"
                    />
                    About Us
                    <ImageWithBasePath
                      src="assets/img/icons/arrow-right.svg"
                      alt="arrow"
                      className="img-fluid icon-2"
                    />
                  </div>
                  <h2 className="section-title">
                    {" "}
                    Redefining Beauty Through <br /> Precision{" "}
                  </h2>
                </div>
                <div className="about-year">
                  <div className="year">2025</div>
                </div>
                <div className="about-content">
                  <div className="about-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/about-icon-11.svg"
                      alt="icon"
                      className="img-fluid img-1"
                    />
                  </div>
                  <div className="about-text">
                    We provide personalized cosmetic solutions crafted with
                    skill, innovation, and artistry. Every treatment is designed
                    to enhance your natural features while keeping safety and
                    comfort at the forefront.
                  </div>
                </div>
                <div className="about-details">
                  <div className="about-item-eleven one">
                    <h3 className="custom-title">Our Mission</h3>
                    <p>
                      To enhance natural beauty with safe, advanced cosmetic
                      empowers confidence in everyone.
                    </p>
                  </div>
                  <div className="about-item-eleven">
                    <h3 className="custom-title">Our Vision</h3>
                    <p>
                      Leading aesthetic innovation with trusted, transformative
                      exceptional cosmetic excellence.
                    </p>
                  </div>
                </div>
                <div className="view-all">
                  <Link to="#" className="btn btn-primary">
                    More About Us
                    <i className="isax isax-arrow-right-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="animate-text">ABOUT US</div>
      </section>
      {/* About Section End */}
    </>
  );
};

export default AboutSection;
