import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";

const ServicesMarqueeSlider = () => {
  const services = [
    "Laser-Assisted Surgeries",
    "Sterile & Safe Surgical Environment",
    "Advanced Retina & Diabetic Eye Care",
    "Advanced Treatments",
  ];

  return (
    <section className="slider-section-eight wow fadeInUp" data-wow-duration="1s">
      <div
        className="horizontal-slide slide-one bg-dark d-flex"
        data-direction="left"
        data-speed="slow"
      >
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView="auto"
          spaceBetween={8}
          loop
          speed={12000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          freeMode
          allowTouchMove={false}
          className="slide-list d-flex"
        >
          {services.map((text, index) => (
            <SwiperSlide
              key={index}
              className="services-slide"
              style={{ width: "auto" }}
            >
              <h3 className="mb-0">{text}</h3>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ServicesMarqueeSlider;
