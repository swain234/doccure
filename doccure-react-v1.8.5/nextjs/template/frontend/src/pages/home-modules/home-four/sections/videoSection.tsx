"use client";
import type { LightboxSlide } from "@/components/common-lightbox/Lightbox";
import Lightbox from "@/components/common-lightbox/Lightbox";
import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
const VideoSection = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  // Track scroll position of THIS section
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Slides can be images or videos
  const slides: LightboxSlide[] = [
    {
      type: "video",
      src: "https://www.youtube.com/embed/xPPLbEFbCAo?autoplay=1",
      alt: "About Video",
    },
  ];
    const width = useTransform(scrollYProgress, [0, 1], ['80%', '100%']);
  return (
    <>
      {/* Video Section */}
      <motion.section
      ref={ref}
      style={{ width }}
      className="video-section mx-auto section">
    
        <div className="container">
          <div className="video-content">
            <Link
              href="#"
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
      </motion.section>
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
