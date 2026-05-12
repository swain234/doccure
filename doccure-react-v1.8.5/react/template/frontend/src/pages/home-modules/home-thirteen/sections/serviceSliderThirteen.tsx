import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const HorizontalSlideThirteen = () => {
  const slidesOne = [
    "Senior Citizen Discount",
    "Diabetes Care Packs",
    "Kids Wellness",
    "Mental Wellness Month",
    "Flash Deal: 48 Hrs Only",
  ];

  const slidesTwo = [
    "Diabetes Care Packs",
    "Kids Wellness",
    "Mental Wellness Month",
    "Flash Deal: 48 Hrs Only",
    "Senior Citizen Discount",
  ];

  const renderSlides = (slides: string[]) =>
    slides.map((title, idx) => (
      <SwiperSlide key={idx} style={{ width: "auto" }}>
        <div className="services-slide">
          <h3>{title}</h3>
        </div>
      </SwiperSlide>
    ));

  return (
    <section className="slider-section slider-section-thirteen wow fadeInUp" data-wow-duration="1s">
      {/* Slide One */}
      <div className="horizontal-slide slide-one slide-thirteen bg-primary d-flex">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={"auto"}
          spaceBetween={16}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
          speed={10000}
          allowTouchMove={false}
        >
          {renderSlides(slidesOne)}
          {renderSlides(slidesOne)}
        </Swiper>
      </div>

      {/* Slide Two */}
      <div className="horizontal-slide slide-two slide-thirteen two d-flex">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={"auto"}
          spaceBetween={16}
          loop={true}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            reverseDirection: true,
            pauseOnMouseEnter: false,
          }}
          speed={10000}
          allowTouchMove={false}
        >
          {renderSlides(slidesTwo)}
          {renderSlides(slidesTwo)}
        </Swiper>
      </div>
    </section>
  );
};

export default HorizontalSlideThirteen;
