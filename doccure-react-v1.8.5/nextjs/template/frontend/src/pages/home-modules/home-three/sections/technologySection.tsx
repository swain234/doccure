import type { LightboxSlide } from "@/components/common-lightbox/Lightbox";
import Lightbox from "@/components/common-lightbox/Lightbox";
import ImageWithBasePath from "@/components/image-with-base-path";
import { useState } from "react";


const TechnologySection = () => {
    const [lightboxOpen, setLightboxOpen] = useState(false);
      const [currentIndex, setCurrentIndex] = useState(0);
    
      // Slides can be images or videos
      const slides: LightboxSlide[] = [
        {
          type: "video",
          src: "https://www.youtube.com/embed/xPPLbEFbCAo?autoplay=1",
          alt: "About Video",
        },
        {
          type: "image",
          src: "assets/img/category/technologies-img.jpg",
          alt: "About Image",
        },
      ];
  return (
    <>
      {/* Technology Section */}
      <section className="technology-section-three position-relative">
        {/* start row */}
        <div className="row g-0 w-100">
          <div className="col-lg-6 left-side">
            <div className="container">
              <div
                className="section-header section-header-three aos"
                data-aos="fade-up"
              >
                <h2 className="section-title"> Cutting Edge Technology</h2>
                <p className="subtitle">
                  We invest in the latest dental technology to provide safer,
                  faster, and more comfortable treatments
                </p>
              </div>
              <div className="technology-item-three">
                <div className="avatar flex-shrink-0">
                  <ImageWithBasePath
                    src="assets/img/icons/tech-icon-1.svg"
                    alt="tech-icon"
                    className="img-fluid img-1"
                  />
                </div>
                <div className="technology-details">
                  <h3 className="custom-title">Laser Dentistry</h3>
                  <p>
                    Minimally invasive laser technology for painless procedures,
                    faster healing, and precise treatments.
                  </p>
                </div>
              </div>
              <div className="technology-item-three">
                <div className="avatar flex-shrink-0">
                  <ImageWithBasePath
                    src="assets/img/icons/tech-icon-2.svg"
                    alt="tech-icon"
                    className="img-fluid img-1"
                  />
                </div>
                <div className="technology-details">
                  <h3 className="custom-title">Digital X-Rays</h3>
                  <p>
                    90% less radiation than traditional X-rays with instant,
                    high-resolution imaging for accurate diagnosis.
                  </p>
                </div>
              </div>
              <div className="technology-item-three">
                <div className="avatar flex-shrink-0">
                  <ImageWithBasePath
                    src="assets/img/icons/tech-icon-3.svg"
                    alt="tech-icon"
                    className="img-fluid img-1"
                  />
                </div>
                <div className="technology-details">
                  <h3 className="custom-title">3D Intraoral Scanning</h3>
                  <p>
                    Advanced 3D scanning eliminates uncomfortable impressions
                    while providing detailed digital models.
                  </p>
                </div>
              </div>
              <div className="technology-item-three mb-0">
                <div className="avatar flex-shrink-0">
                  <ImageWithBasePath
                    src="assets/img/icons/tech-icon-4.svg"
                    alt="tech-icon"
                    className="img-fluid img-1"
                  />
                </div>
                <div className="technology-details">
                  <h3 className="custom-title">Same Day Crowns</h3>
                  <p>
                    CEREC technology allows us to design, mill, and place custom
                    crowns in a single appointment.
                  </p>
                </div>
              </div>
            </div>
            <ImageWithBasePath
              src="assets/img/bg/technology-element-1.png"
              alt="elemet"
              className="img-fluid element-1"
            />
            <ImageWithBasePath
              src="assets/img/icons/tech-elemet-1.png"
              alt="elemet"
              className="img-fluid element-2"
            />
          </div>
          <div className="col-lg-6">
            <div className="tech-img">
              <ImageWithBasePath
                src="assets/img/category/technologies-img.jpg"
                alt="technologies"
                className="img-fluid img-1"
              />
              <button
                className="play-btn"
                data-fancybox=""
                 onClick={() => {
                    setCurrentIndex(0); // start with the video
                    setLightboxOpen(true);
                  }}
              >
                <i className="isax isax-play" />
              </button>
            </div>
          </div>
        </div>
        {/* end row */}
        <ImageWithBasePath
          src="assets/img/bg/tech-bg-01.png"
          alt="tech-bg-01"
          className="img-fluid element-1"
        />
        <ImageWithBasePath
          src="assets/img/bg/tech-bg-02.png"
          alt="tech-bg-02"
          className="img-fluid element-2"
        />
      </section>
      {/* /Technology Section */}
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

export default TechnologySection;
