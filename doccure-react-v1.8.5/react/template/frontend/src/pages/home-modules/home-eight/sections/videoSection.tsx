import ImageWithBasePath from "@/components/image-with-base-path";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { LightboxSlide } from "../../../../components/common-lightbox/Lightbox";
import Lightbox from "../../../../components/common-lightbox/Lightbox";

const VideoSectionEight: React.FC = () => {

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
    const buttons = document.querySelectorAll<HTMLButtonElement>(".animate-button");

    buttons.forEach((btn) => {
      const text = btn.getAttribute("data-text") ?? "";
      const container = btn.querySelector<HTMLElement>(".button-text");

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

  }, []);

  return (
    <>
      <section className="video-section-eight">
        <ImageWithBasePath
          src="assets/img/bg/video-8-bg.jpg"
          alt="video-bg"
          className="img-fluid img-1"
        />

        <Link
          to="#"
          data-fancybox=""
        >
          <button
            className="animate-button"
            onClick={() => {
              setCurrentIndex(0); // start with the video
              setLightboxOpen(true);
            }}
            data-text="Play Video Play Video "
          >
            <p className="button-text"></p>

            <span className="button-circle">
              <i className="isax isax-pause"></i>
            </span>
          </button>
        </Link>
      </section>
      {/* Lightbox */}
      <Lightbox
        images={slides}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={() => {}}
      />
    </>
  );
};

export default VideoSectionEight;
