
import ImageWithBasePath from "../../../../components/image-with-base-path"
import { useEffect, useState } from "react";
import type { LightboxSlide } from "../../../../components/common-lightbox/Lightbox";
import Lightbox from "../../../../components/common-lightbox/Lightbox";
import Link from "next/link";


const BookusSection = () => {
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
  {/* Bookus Section */}
  <section className="bookus-section bg-dark section">
    <div className="container">
      <div className="row align-items-center g-4">
        <div className="col-lg-6">
          <div className="bookus-img pe-lg-4">
            <div className="row g-3">
              <div className="col-md-12 wow zoomInUp" data-wow-duration="1s">
                <ImageWithBasePath
                  src="assets/img/book-01.jpg"
                  alt="img"
                  className="img-fluid img-1"
                />
              </div>
              <div className="col-sm-6 wow zoomInUp" data-wow-duration="1s">
                <ImageWithBasePath
                  src="assets/img/book-02.jpg"
                  alt="img"
                  className="img-fluid img-1"
                />
              </div>
              <div className="col-sm-6 wow zoomInUp" data-wow-duration="1s">
                <ImageWithBasePath
                  src="assets/img/book-03.jpg"
                  alt="img"
                  className="img-fluid img-1"
                />
              </div>
            </div>
            <Link
              href="#"
              data-fancybox=""
            >
              <button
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
            </Link>
          </div>
        </div>
        <div className="col-lg-6">
          <div
            className="section-header section-header-one wow zoomInUp"
            data-wow-duration="1s"
          >
            <div className="title">About Us</div>
            <h2 className="section-title">
              {" "}
              We are committed to <br /> understanding your{" "}
              <span className="text-gradient">
                unique <br /> needs and delivering care.{" "}
              </span>
            </h2>
            <p>
              As a trusted health as a trusted healthcare provider in our
              community, we are passionate about promoting health and wellness
              beyond the clinic.
            </p>
          </div>
          <div className="faq-info wow zoomInUp" data-wow-duration="1s">
            <div className="accordion" id="faq-details">
              {/* FAQ Item */}
              <div className="accordion-item">
                <h3 className="accordion-header" id="headingTen">
                  <Link
                    href="#"
                    className="accordion-button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseSix"
                    aria-expanded="true"
                  >
                    Our Vision
                  </Link>
                </h3>
                <div
                  id="collapseSix"
                  className="accordion-collapse collapse show"
                  data-bs-parent="#faq-details"
                >
                  <div className="accordion-body">
                    <div className="accordion-content">
                      <p>
                        We envision a community where everyone has access to
                        high-quality healthcare and the resources they need to
                        lead healthy, fulfilling lives.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* /FAQ Item */}
              {/* FAQ Item */}
              <div className="accordion-item">
                <h3 className="accordion-header" id="headingEleven">
                  <Link
                    href="#"
                    className="accordion-button collapsed"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseSeven"
                    aria-controls="collapseSeven"
                  >
                    Our Mission
                  </Link>
                </h3>
                <div
                  id="collapseSeven"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faq-details"
                >
                  <div className="accordion-body">
                    <div className="accordion-content">
                      <p>
                        We envision a community where everyone has access to
                        high-quality healthcare and the resources they need to
                        lead healthy, fulfilling lives.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* /FAQ Item */}
            </div>
          </div>
        </div>
      </div>
      <div className="bookus-sec">
        <div className="row g-5">
          <div className="col-xl-3 col-md-6">
            <div className="book-item wow zoomInUp" data-wow-duration="1s">
              <div className="book-icon bg-primary">
                <i className="isax isax-search-normal5" />
              </div>
              <div className="book-info">
                <h3 className="custom-title">Search For Doctors</h3>
                <p>
                  Search for a doctor based on specialization, location, or
                  availability for your Treatements
                </p>
              </div>
              <div className="way-icon">
                <ImageWithBasePath src="assets/img/icons/way-icon.svg" alt="img" />
              </div>
              <div className="book-no">
                <h4>01</h4>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-md-6">
            <div className="book-item wow zoomInUp" data-wow-duration="1s">
              <div className="book-icon bg-orange">
                <i className="isax isax-security-user5" />
              </div>
              <div className="book-info">
                <h3 className="custom-title">Check Doctor Profile</h3>
                <p>
                  Explore detailed doctor profiles on our platform to make
                  informed healthcare decisions.
                </p>
              </div>
              <div className="way-icon">
                <ImageWithBasePath src="assets/img/icons/way-icon.svg" alt="img" />
              </div>
              <div className="book-no">
                <h4>02</h4>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-md-6">
            <div className="book-item wow zoomInUp" data-wow-duration="1s">
              <div className="book-icon bg-cyan">
                <i className="isax isax-calendar5" />
              </div>
              <div className="book-info">
                <h3 className="custom-title">Schedule Appointment</h3>
                <p>
                  After choose your preferred doctor, select a convenient time
                  slot, &amp; confirm your appointment.
                </p>
              </div>
              <div className="way-icon">
                <ImageWithBasePath src="assets/img/icons/way-icon.svg" alt="img" />
              </div>
              <div className="book-no">
                <h4>03</h4>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-md-6">
            <div className="book-item wow zoomInUp" data-wow-duration="1s">
              <div className="book-icon bg-indigo">
                <i className="isax isax-blend5" />
              </div>
              <div className="book-info">
                <h3 className="custom-title">Get Your Solution</h3>
                <p>
                  Discuss your health with the doctor and the personalized
                  advice &amp; with solution.
                </p>
              </div>
              <div className="book-no">
                <h4>04</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ImageWithBasePath
      src="assets/img/bg/aboutus-bg.png"
      alt="element"
      className="element-01"
    />
    <ImageWithBasePath
      src="assets/img/bg/aboutus-bg-one.png"
      alt="element"
      className="element-02"
    />
  </section>
  {/* /Bookus Section */}

        {/* Lightbox */}
        <Lightbox
        images={slides}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(index) => setCurrentIndex(index)}
      />

</>

  )
}

export default BookusSection