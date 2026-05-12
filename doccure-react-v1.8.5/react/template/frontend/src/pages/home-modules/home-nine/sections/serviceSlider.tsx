import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const servicesOne = [
  "ECG & diagnostic coordination",
  "Antibiotic therapy support",
  "Medication administration",
  "IV fluids & injections",
  "Oxygen therapy",
];

const servicesTwo = [
  "Recovery after surgery",
  "Physiotherapy coordination",
  "Stroke rehabilitation support",
  "Palliative & End-of-life care",
];

const SliderSectionNine = () => {
  return (
    <section className="slider-section-nine wow fadeInUp" data-wow-duration="1s">
      {/* Slider One - Moves LEFT */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={16}
        slidesPerView="auto"
        loop={true}
        speed={15000}
        autoplay={{ 
          delay: 0, 
          disableOnInteraction: false, 
          reverseDirection: false
        }}
        className="horizontal-slide slide-one slide-nine bg-primary d-flex"
      >
        {servicesOne.map((service, index) => (
          <SwiperSlide key={index} className="services-slide" style={{ width: "auto" }}>
            <h3>{service}</h3>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Slider Two - Moves RIGHT */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={16}
        slidesPerView="auto"
        loop={true}
        speed={15000}
        autoplay={{ 
          delay: 0, 
          disableOnInteraction: false, 
          reverseDirection: true
        }}
        className="horizontal-slide slide-two slide-nine-two bg-dark d-flex"
      >
        {servicesTwo.map((service, index) => (
          <SwiperSlide key={index} className="services-slide" style={{ width: "auto" }}>
            <h3>{service}</h3>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default SliderSectionNine;
