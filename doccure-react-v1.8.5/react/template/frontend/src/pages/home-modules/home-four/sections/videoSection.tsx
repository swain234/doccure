import type { LightboxSlide } from "@/components/common-lightbox/Lightbox";
import Lightbox from "@/components/common-lightbox/Lightbox";
import { useState } from "react";
import { Link } from "react-router";

const VideoSection = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Slides can be images or videos
  const slides: LightboxSlide[] = [
    {
      type: "video",
      src: "https://www.youtube.com/embed/xPPLbEFbCAo?autoplay=1",
      alt: "About Video",
    },
  ];
  return (
    <>
      {/* Video Section */}
      <section
        className="video-section mx-auto section"
        data-bottom-top="width: 80%;"
        data-top-bottom="width: 100%;"
        data-parallax-background-ratio="0.5"
      >
        <div className="container">
          <div className="video-content">
            <Link
              to="#"
              className="video-icon"
              data-fancybox=""
              onClick={() => {
                setCurrentIndex(0); // start with the video
                setLightboxOpen(true);
              }}
            >
              <i className="isax isax-play" />
              Play
            </Link>
          </div>
        </div>
      </section>
      {/* Video Section End */}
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

export default VideoSection;
