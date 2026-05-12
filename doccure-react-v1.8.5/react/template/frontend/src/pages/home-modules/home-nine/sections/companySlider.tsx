import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import ImageWithBasePath from "@/components/image-with-base-path";

const companyLogos = [
  "assets/img/company/company-nine-1.svg",
  "assets/img/company/company-nine-2.svg",
  "assets/img/company/company-nine-3.svg",
  "assets/img/company/company-nine-4.svg",
  "assets/img/company/company-nine-5.svg",
  "assets/img/company/company-nine-6.svg",
  "assets/img/company/company-nine-2.svg",
];

const CompanySliderNine = () => {
  return (
    <section
      className="company-section-nine pb-0 section wow fadeOut"
      data-wow-duration="1s"
    >
      <div className="container">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          speed={10000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          slidesPerView={6}
          slidesPerGroup={1}
          spaceBetween={0}
          className="company-slider"
          breakpoints={{
            1400: { slidesPerView: 6 },
            1200: { slidesPerView: 4 },
            992: { slidesPerView: 3 },
            768: { slidesPerView: 2 },
            0: { slidesPerView: 2 },
          }}
        >
          {companyLogos.map((logo, index) => (
            <SwiperSlide key={index} className="slide-item">
              <ImageWithBasePath src={logo} alt="company logo" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default CompanySliderNine;
