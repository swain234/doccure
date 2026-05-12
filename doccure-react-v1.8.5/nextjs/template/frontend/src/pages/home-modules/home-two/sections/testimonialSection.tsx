import ImageWithBasePath from "../../../../components/image-with-base-path";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";

import "swiper/css";

const TestimonialSection = () => {
  return (
    <>
      {/* Testimonial Section */}
      <section className="section testimonial-section-two">
        <div className="container-fluid">
          {/* Section Header */}
          <div className="section-header section-header-two">
            <div className="section-sub-title">
              <ImageWithBasePath
                src="assets/img/icons/section-icon.svg"
                alt="icon"
              />
              Client Reviews
            </div>
            <h2 className="section-title mb-0">
              What Our Patients <span>Say About Us</span>
            </h2>
          </div>
          {/* Section Header End */}

          <Swiper
            className="testimonial-slider-two"
            modules={[FreeMode]}
            freeMode={true}
            centeredSlides={true}
            slidesPerView={"auto"}   // behaves like variableWidth
            speed={2000}
            loop={true}
            spaceBetween={24}
            allowTouchMove={true}
            breakpoints={{
              768: {
                slidesPerView: 2,
                centeredSlides: true,
                freeMode: false, // matches slick behavior
              },
              992: {
                slidesPerView: 3,
                centeredSlides: true,
                freeMode: true,
              },
            }}
          >
            {/* --- Slide 1 --- */}
            <SwiperSlide className="testimonial-item-two">
              <div className="testimonial-author-img">
                <ImageWithBasePath
                  src="assets/img/patients/patient22.jpg"
                  className="rounded-circle"
                  alt="patient"
                />
              </div>
              <div className="quote-icon">
                <ImageWithBasePath
                  src="assets/img/icons/quote-icon-01.svg"
                  alt="quote"
                />
              </div>
              <div className="testimonial-content">
                <p className="description">
                   The emergency department responded promptly and efficiently when I arrived with severe pain. The doctors didn’t rush and made sure I understood. Best healthcare experiences 
                </p>
              </div>
              <div className="testimonial-author-info">
                <div>
                  <h3 className="custom-title">Daniel Carter</h3>
                  <p className="author-location">Dallas, CA</p>
                </div>
                <div className="rating">
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled" />
                </div>
              </div>
            </SwiperSlide>

            {/* --- Slide 2 --- */}
            <SwiperSlide className="testimonial-item-two">
              <div className="testimonial-author-img">
                <ImageWithBasePath
                  src="assets/img/patients/patient25.jpg"
                  className="rounded-circle"
                  alt="patient"
                />
              </div>
              <div className="quote-icon">
                <ImageWithBasePath
                  src="assets/img/icons/quote-icon-01.svg"
                  alt="quote"
                />
              </div>
              <div className="testimonial-content">
                <p className="description">
                   The care I received at this hospital was exceptional. The doctors explained everything clearly, the nurses were incredibly kind, and the facilities were spotless. I felt safe, supported, and genuinely cared for throughout my stay. Truly one of the best healthcare experiences. 
                </p>
              </div>
              <div className="testimonial-author-info">
                <div>
                  <h3 className="custom-title">Jeni Adams</h3>
                  <p className="author-location">Los Boston, USA</p>
                </div>
                <div className="rating">
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled" />
                </div>
              </div>
            </SwiperSlide>

            {/* --- Slide 3 --- */}
            <SwiperSlide className="testimonial-item-two">
              <div className="testimonial-author-img">
                <ImageWithBasePath
                  src="assets/img/patients/patient24.jpg"
                  className="rounded-circle"
                  alt="patient"
                />
              </div>
              <div className="quote-icon">
                <ImageWithBasePath
                  src="assets/img/icons/quote-icon-01.svg"
                  alt="quote"
                />
              </div>
              <div className="testimonial-content">
                <p className="description">
                   Exceptional service and a friendly atmosphere. The staff is knowledgeable and truly cares about their patients health, ensuring every visit is enjoyable. 
                </p>
              </div>
              <div className="testimonial-author-info">
                <div>
                  <h3 className="custom-title">Mike Smith</h3>
                  <p className="author-location">San Francisco, CA</p>
                </div>
                <div className="rating">
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled" />
                </div>
              </div>
            </SwiperSlide>

            {/* --- Slide 4 --- */}
            <SwiperSlide className="testimonial-item-two">
              <div className="testimonial-author-img">
                <ImageWithBasePath
                  src="assets/img/patients/patient27.jpg"
                  className="rounded-circle"
                  alt="patient"
                />
              </div>
              <div className="quote-icon">
                <ImageWithBasePath
                  src="assets/img/icons/quote-icon-01.svg"
                  alt="quote"
                />
              </div>
              <div className="testimonial-content">
                <p className="description">
                   Exceptional service and a friendly atmosphere. The staff is knowledgeable and truly cares about their patients health, ensuring every visit is enjoyable. 
                </p>
              </div>
              <div className="testimonial-author-info">
                <div>
                  <h3 className="custom-title">Mark Andrew</h3>
                  <p className="author-location">San Francisco, CA</p>
                </div>
                <div className="rating">
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled" />
                </div>
              </div>
            </SwiperSlide>

            {/* --- Slide 5 --- */}
            <SwiperSlide className="testimonial-item-two">
              <div className="testimonial-author-img">
                <ImageWithBasePath
                  src="assets/img/patients/patient25.jpg"
                  className="rounded-circle"
                  alt="patient"
                />
              </div>
              <div className="quote-icon">
                <ImageWithBasePath
                  src="assets/img/icons/quote-icon-01.svg"
                  alt="quote"
                />
              </div>
              <div className="testimonial-content">
                <p className="description">
                  The care I received at this hospital was exceptional. The doctors explained everything clearly, the nurses were incredibly kind, and the facilities were spotless. I felt safe, supported, and genuinely cared for throughout my stay. Truly one of the best healthcare experiences. 
                </p>
              </div>
              <div className="testimonial-author-info">
                <div>
                  <h3 className="custom-title">Jeni Adams</h3>
                  <p className="author-location">Los Boston, USA</p>
                </div>
                <div className="rating">
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled" />
                </div>
              </div>
            </SwiperSlide>

            {/* --- Slide 6 --- */}
            <SwiperSlide className="testimonial-item-two">
              <div className="testimonial-author-img">
                <ImageWithBasePath
                  src="assets/img/patients/patient24.jpg"
                  className="rounded-circle"
                  alt="patient"
                />
              </div>
              <div className="quote-icon">
                <ImageWithBasePath
                  src="assets/img/icons/quote-icon-01.svg"
                  alt="quote"
                />
              </div>
              <div className="testimonial-content">
                <p className="description">
                   Exceptional service and a friendly atmosphere. The staff is knowledgeable and truly cares about their patients health, ensuring every visit is enjoyable. 
                </p>
              </div>
              <div className="testimonial-author-info">
                <div>
                  <h3 className="custom-title">Mike Smith</h3>
                  <p className="author-location">San Francisco, CA</p>
                </div>
                <div className="rating">
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled me-1" />
                  <i className="fa-solid fa-star filled" />
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>
      {/* Testimonial Section End */}
    </>
  );
};

export default TestimonialSection;
