import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import ImageWithBasePath from "@/components/image-with-base-path";
import { Link } from "react-router";

const BrandSliderThirteen = () => {

  const brands = [
    "assets/img/company/company-thirteen-1.svg",
    "assets/img/company/company-thirteen-2.svg",
    "assets/img/company/company-thirteen-3.svg",
    "assets/img/company/company-thirteen-4.svg",
    "assets/img/company/company-thirteen-5.svg",
    "assets/img/company/company-thirteen-6.svg",
    "assets/img/company/company-thirteen-7.svg",
  ];

  return (
    <section className="brands-section-thirteen section pt-0">
      <div className="container">

        <div className="section-header section-header-thirteen">
          <h2 className="section-title">Shop By Brand</h2>
          <Link to="#" className="btn theme-12-btn">
            View All
            <i className="isax isax-arrow-right-1 ms-2" />
          </Link>
        </div>

        <Swiper
          modules={[Autoplay]}
          loop={true}
          speed={2000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          slidesPerView={6}
          spaceBetween={0}
          breakpoints={{
            1400: { slidesPerView: 6 },
            1200: { slidesPerView: 6 },
            992: { slidesPerView: 5 },
            768: { slidesPerView: 4 },
            0: { slidesPerView: 3 },
          }}
          className="company-slider"
        >
          {brands.map((src, i) => (
            <SwiperSlide key={i} className="slide-item">
              <div className="imgs">
                <ImageWithBasePath src={src} alt="company" className="img-fluid img-1" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
};

export default BrandSliderThirteen;
