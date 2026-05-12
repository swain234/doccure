import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";

import "swiper/css";

const HorizontalServicesMarquee = () => {
  const rowOne = [
    "Oxygen therapy",
    "ECG & diagnostic coordination",
    "Antibiotic therapy support",
    "Medication administration",
    "IV fluids & injections"
  ];

  const rowTwo = [
    "Recovery after surgery",
    "Physiotherapy coordination",
    "Monitoring during bed rest",
    "Stroke rehabilitation support"
  ];

  return (
    <section className="slider-section slider-section-twelve">
      
      {/* ---------------- Row 1 (scroll left) ---------------- */}
      <Swiper
        modules={[Autoplay, FreeMode]}
        freeMode={true}
        loop={true}
        slidesPerView={"auto"}
        speed={10000}
        allowTouchMove={false}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        className="horizontal-slide slide-one slide-twelve bg-primary d-flex"
      >
        {rowOne.concat(rowOne).map((text, index) => (
          <SwiperSlide key={index} style={{ width: "auto" }}>
            <div className="services-slide">
              <h3>{text}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ---------------- Row 2 (scroll right) ---------------- */}
      <Swiper
        modules={[Autoplay, FreeMode]}
        freeMode={true}
        loop={true}
        slidesPerView={"auto"}
        speed={10000}
        allowTouchMove={false}
        autoplay={{
          delay: 0,
          reverseDirection: true,
          disableOnInteraction: false,
        }}
        className="horizontal-slide slide-two slide-twelve two d-flex"
      >
        {rowTwo.concat(rowTwo).map((text, index) => (
          <SwiperSlide key={index} style={{ width: "auto" }}>
            <div className="services-slide">
              <h3>{text}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
};

export default HorizontalServicesMarquee;
