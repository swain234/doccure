
"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import ImageWithBasePath from "@/components/image-with-base-path";

const CompanySliderEight = () => {
  const companies = [
    "company-01.svg",
    "company-02.svg",
    "company-03.svg",
    "company-04.svg",
    "company-05.svg",
    "company-06.svg",
    "company-07.svg",
  ];

  return (
    <div className="company-section company-section-eight wow fadeOut" data-wow-duration="1s">
      <div className="container">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={6}
          loop
          speed={2000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          breakpoints={{
            1400: { slidesPerView: 6 },
            1200: { slidesPerView: 5 },
            992: { slidesPerView: 4 },
            768: { slidesPerView: 3 },
          }}
          className="company-slider"
        >
          {companies.map((img, index) => (
            <SwiperSlide key={index} className="slide-item">
              <ImageWithBasePath src={`assets/img/company/${img}`} alt="img" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default CompanySliderEight;
