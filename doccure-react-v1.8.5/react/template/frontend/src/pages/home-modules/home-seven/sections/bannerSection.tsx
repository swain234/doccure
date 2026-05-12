import type { LightboxSlide } from "@/components/common-lightbox/Lightbox";
import Lightbox from "@/components/common-lightbox/Lightbox";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import { useState } from "react";
import { Link } from "react-router";

const BannerSection = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Slides can be images or videos
  const slides: LightboxSlide[] = [
    {
      type: "video",
      src: "https://www.youtube.com/MyQxnFgPgQU?si=Z9y2WdynImbFnqL2",
      alt: "About Video",
    },
  ];

  return (
    <>
      {/* Home Banner */}
      <section className="banner-section-seven">
        <div className="container">
          <div className="row">
            <div className="col-xl-10 mx-auto">
              <div
                className="banner-content wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <div>
                  <h1>
                    <span>Redefining Modern</span> Cardiac Treatment
                  </h1>
                  <div className="banner-info">
                    <p className="sub-title">
                      Expert cardiologists, modern technology, and compassionate
                      heart care
                    </p>
                    <Link
                      to={all_routes.search1}
                      className="btn btn-white theme-7-btn"
                    >
                      View All Services
                      <span className="icon">
                        <i className="isax isax-arrow-right-3" />
                      </span>
                    </Link>
                  </div>
                </div>
                <div
                  className="banner-img wow fadeInUp"
                  data-wow-delay="0.2s"
                  data-wow-duration="1s"
                >
                  <ImageWithBasePath
                    src="assets/img/banner/banner-03.png"
                    className="img-fluid banner-image"
                    alt="banner"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/banner-08.png"
          alt="bg"
          className="banner-bg-01"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-09.png"
          alt="bg"
          className="banner-bg-02"
        />
        <ImageWithBasePath
          src="assets/img/bg/banner-10.png"
          alt="bg"
          className="banner-bg-03"
        />
        <div className="video-icon">
          <Link
            to="#"
            data-fancybox=""
            onClick={() => {
              setCurrentIndex(0); // start with the video
              setLightboxOpen(true);
            }}
          >
            <i className="isax isax-play" />
          </Link>
          Play Video
        </div>
      </section>
      {/* /Home Banner */}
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

export default BannerSection;
