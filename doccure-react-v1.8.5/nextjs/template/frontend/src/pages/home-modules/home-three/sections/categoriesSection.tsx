import ImageWithBasePath from "@/components/image-with-base-path";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import Link from "next/link";

const CategoriesSection = () => {

  return (
    <>
      {/* Categories Section */}
      <section className="categories-section-three section">
        <div className="container">
          <div className="section-header section-header-three text-center">
            <div className="title">
              <i className="fa-solid fa-circle" />
              Popular Categories
            </div>
            <h2 className="section-title"> Advanced Dental Services </h2>
            <p className="subtitle">
              Comprehensive dental treatments tailored to your needs, delivered
              with expertise and care
            </p>
          </div>
        </div>
        <div className="container-fluid">
          <Swiper
            modules={[Autoplay]}
            speed={2000}
            loop={true}
            autoplay={{
              delay: 3000, // you can adjust (slick autoplay default feel)
              disableOnInteraction: false,
            }}
            slidesPerView={5}
            spaceBetween={20}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              576: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              992: {
                slidesPerView: 2,
              },
              1200: {
                slidesPerView: 3,
              },
              1400: {
                slidesPerView: 4,
              },
              1600: {
                slidesPerView: 5,
              },
            }}
            className="categories-slider"
          >
            <SwiperSlide>
              <div className="slider-item">
                <div className="category-item-three">
                  <ImageWithBasePath
                    src="assets/img/category/service-img-1.jpg"
                    alt="category-1"
                    className="img-fluid img-1"
                  />
                  <div className="category-content">
                    <div className="category-icon">
                      <ImageWithBasePath
                        src="assets/img/icons/category-icon-1.svg"
                        alt="category-1"
                        className="img-fluid icon-1"
                      />
                    </div>
                    <h3 className="custom-title">Orthodontics</h3>
                    <p className="description">
                      Specialty focused on correcting misaligned teeth &amp;
                      jaws
                    </p>
                  </div>
                  <div className="category-btn">
                    <Link href="#" className="btn btn-white">
                      View More
                      <i className="isax isax-arrow-up-34" />
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slider-item">
                <div className="category-item-three">
                  <ImageWithBasePath
                    src="assets/img/category/service-img-2.png"
                    alt="category-1"
                    className="img-fluid img-1"
                  />
                  <div className="category-content">
                    <div className="category-icon">
                      <ImageWithBasePath
                        src="assets/img/icons/category-icon-2.svg"
                        alt="category-1"
                        className="img-fluid icon-1"
                      />
                    </div>
                    <h3 className="custom-title">Root Canal</h3>
                    <p className="description">
                      Removes infected pulp, cleans the tooth’s interior, and
                      seals it.
                    </p>
                  </div>
                  <div className="category-btn">
                    <Link href="#" className="btn btn-white">
                      View More
                      <i className="isax isax-arrow-up-34" />
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slider-item">
                <div className="category-item-three">
                  <ImageWithBasePath
                    src="assets/img/category/service-img-3.png"
                    alt="category-1"
                    className="img-fluid img-1"
                  />
                  <div className="category-content">
                    <div className="category-icon">
                      <ImageWithBasePath
                        src="assets/img/icons/category-icon-3.svg"
                        alt="category-1"
                        className="img-fluid icon-1"
                      />
                    </div>
                    <h3 className="custom-title">Dental Implants</h3>
                    <p className="description">
                      Permanent replacement procedure titanium surgically.
                    </p>
                  </div>
                  <div className="category-btn">
                    <Link href="#" className="btn btn-white">
                      View More
                      <i className="isax isax-arrow-up-34" />
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slider-item">
                <div className="category-item-three">
                  <ImageWithBasePath
                    src="assets/img/category/service-img-4.jpg"
                    alt="category-1"
                    className="img-fluid img-1"
                  />
                  <div className="category-content">
                    <div className="category-icon">
                      <ImageWithBasePath
                        src="assets/img/icons/category-icon-4.svg"
                        alt="category-1"
                        className="img-fluid icon-1"
                      />
                    </div>
                    <h3 className="custom-title">Pediatric Dentistry</h3>
                    <p className="description">
                      Specialized care for children focusing oral health &amp;
                      growth
                    </p>
                  </div>
                  <div className="category-btn">
                    <Link href="#" className="btn btn-white">
                      View More
                      <i className="isax isax-arrow-up-34" />
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slider-item">
                <div className="category-item-three">
                  <ImageWithBasePath
                    src="assets/img/category/service-img-5.jpg"
                    alt="category-1"
                    className="img-fluid img-1"
                  />
                  <div className="category-content">
                    <div className="category-icon">
                      <ImageWithBasePath
                        src="assets/img/icons/category-icon-1.svg"
                        alt="category-1"
                        className="img-fluid icon-1"
                      />
                    </div>
                    <h3 className="custom-title">Pediatric Dentistry</h3>
                    <p className="description">
                      Specialized care for children focusing oral health &amp;
                      growth
                    </p>
                  </div>
                  <div className="category-btn">
                    <Link href="#" className="btn btn-white">
                      View More
                      <i className="isax isax-arrow-up-34" />
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="slider-item">
                <div className="category-item-three">
                  <ImageWithBasePath
                    src="assets/img/category/service-img-6.jpg"
                    alt="category-1"
                    className="img-fluid img-1"
                  />
                  <div className="category-content">
                    <div className="category-icon">
                      <ImageWithBasePath
                        src="assets/img/icons/category-icon-1.svg"
                        alt="category-1"
                        className="img-fluid icon-1"
                      />
                    </div>
                    <h3 className="custom-title">Pediatric Dentistry</h3>
                    <p className="description">
                      Specialized care for children focusing oral health &amp;
                      growth
                    </p>
                  </div>
                  <div className="category-btn">
                    <Link href="#" className="btn btn-white">
                      View More
                      <i className="isax isax-arrow-up-34" />
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>
      {/* /Categories Section */}
    </>
  );
};

export default CategoriesSection;
