import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import ImageWithBasePath from "@/components/image-with-base-path";
import Link from "next/link";

const ServicesSliderEight = () => {
  return (
    <div className="services">
      {/* Slider */}
      <div className="service-slider-eight">
        <Swiper
          modules={[Navigation]}
          loop
          speed={2000}
          centeredSlides
          navigation={{
            prevEl: ".services-prev",
            nextEl: ".services-next",
          }}
          breakpoints={{
            1400: { slidesPerView: 3 },
            1200: { slidesPerView: 3 },
            992: { slidesPerView: 3 },
            768: {
              slidesPerView: 2,
              centeredSlides: false,
            },
            576: {
              slidesPerView: 1,
              centeredSlides: false,
            },
          }}
        >
          {/* ITEM 1 */}
          <SwiperSlide className="slide-item">
            <div className="services-item-eight wow fadeInUp">
              <div className="services-overlay">
                <ImageWithBasePath
                  src="assets/img/service/services-img-1.jpg"
                  alt="services-img"
                  className="img-fluid img-one"
                />
                <div className="services-icon">
                  <ImageWithBasePath
                    src="assets/img/icons/services-icon-5.svg"
                    alt="service-icon"
                    className="img-fluid"
                  />
                  <Link href="#" className="icon">
                    <i className="isax isax-arrow-right-1"></i>
                  </Link>
                </div>
              </div>
              <div className="services-content">
                <h3 className="custom-title">
                  <Link href="#">Cataract Surgery</Link>
                </h3>
                <p className="description">
                  Laser-assisted cataract removal
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* ITEM 2 */}
          <SwiperSlide className="slide-item">
            <div className="services-item-eight wow fadeInUp">
              <div className="services-overlay">
                <ImageWithBasePath
                  src="assets/img/service/services-img-2.jpg"
                  alt="services-img"
                  className="img-fluid img-one"
                />
                <div className="services-icon">
                  <ImageWithBasePath
                    src="assets/img/icons/services-icon-6.svg"
                    alt="service-icon"
                    className="img-fluid"
                  />
                  <Link href="#" className="icon">
                    <i className="isax isax-arrow-right-1"></i>
                  </Link>
                </div>
              </div>
              <div className="services-content">
                <h3 className="custom-title">
                  <Link href="#">LASIK & Surgery</Link>
                </h3>
                <p className="description">
                  Safe & precise vision correction
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* ITEM 3 */}
          <SwiperSlide className="slide-item">
            <div className="services-item-eight wow fadeInUp">
              <div className="services-overlay">
                <ImageWithBasePath
                  src="assets/img/service/services-img-3.jpg"
                  alt="services-img"
                  className="img-fluid img-one"
                />
                <div className="services-icon">
                  <ImageWithBasePath
                    src="assets/img/icons/services-icon-7.svg"
                    alt="service-icon"
                    className="img-fluid"
                  />
                  <Link href="#" className="icon">
                    <i className="isax isax-arrow-right-1"></i>
                  </Link>
                </div>
              </div>
              <div className="services-content">
                <h3 className="custom-title">
                  <Link href="#">Retina Care</Link>
                </h3>
                <p className="description">
                  Diabetic & retinal disorders
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* ITEM 4 */}
          <SwiperSlide className="slide-item">
            <div className="services-item-eight wow fadeInUp">
              <div className="services-overlay">
                <ImageWithBasePath
                  src="assets/img/service/services-img-1.jpg"
                  alt="services-img"
                  className="img-fluid img-one"
                />
                <div className="services-icon">
                  <ImageWithBasePath
                    src="assets/img/icons/services-icon-5.svg"
                    alt="service-icon"
                    className="img-fluid"
                  />
                  <Link href="#" className="icon">
                    <i className="isax isax-arrow-right-1"></i>
                  </Link>
                </div>
              </div>
              <div className="services-content">
                <h3 className="custom-title">
                  <Link href="#">Cataract Surgery</Link>
                </h3>
                <p className="description">
                  Laser-assisted cataract removal
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* ITEM 5 */}
          <SwiperSlide className="slide-item">
            <div className="services-item-eight wow fadeInUp">
              <div className="services-overlay">
                <ImageWithBasePath
                  src="assets/img/service/services-img-3.jpg"
                  alt="services-img"
                  className="img-fluid img-one"
                />
                <div className="services-icon">
                  <ImageWithBasePath
                    src="assets/img/icons/services-icon-7.svg"
                    alt="service-icon"
                    className="img-fluid"
                  />
                  <Link href="#" className="icon">
                    <i className="isax isax-arrow-right-1"></i>
                  </Link>
                </div>
              </div>
              <div className="services-content">
                <h3 className="custom-title">
                  <Link href="#">Retina Care</Link>
                </h3>
                <p className="description">
                  Diabetic & retinal disorders
                </p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Navigation buttons (MUST be outside Swiper) */}
      <div className="slide-btn">
        <button type="button" className="slick-arrow services-prev">
          <i className="isax isax-arrow-left-2"></i>
        </button>
        <button type="button" className="slick-arrow services-next">
          <i className="isax isax-arrow-right-3"></i>
        </button>
      </div>
    </div>
  );
};

export default ServicesSliderEight;
