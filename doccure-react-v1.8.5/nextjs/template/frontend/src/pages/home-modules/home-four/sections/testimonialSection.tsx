"use client";

import ImageWithBasePath from "@/components/image-with-base-path";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const TestimonialSection = () => {
  return (
    <>
      {/* Testimonial Section */}
      <section className="testimonial-section-four section">
        <div className="container-fluid">
          <div className="section-header section-header-four text-center">
            <div className="section-sub-title">Our Reviews</div>
            <h2 className="section-title">
              What Parents Say <span>About Our Care</span>
            </h2>
          </div>

          <Swiper
  loop={true}
  slidesPerView="auto"
  spaceBetween={30}
  loopAdditionalSlides={2}
  autoplay={{
    delay: 3000,
    disableOnInteraction: false,
  }}
  breakpoints={{
    0: {
      slidesPerView: 1,
      loop: false,
      autoplay: false,
    },
    768: {
      slidesPerView: 1,
      loop: false,
      autoplay: false,
    },
    992: {
      slidesPerView: 2,
      loop: true,
      loopAdditionalSlides: 1,
      autoplay: {
        delay: 3000,
      },
    },
  }}
  className="testimonial-slider-four"
>

            {/* Slide 1 */}
            <SwiperSlide className="slider-item">
              <div className="testimonial-item-four">
                <div className="testimonial-author-img">
                  <ImageWithBasePath
                    src="assets/img/patients/patient20.jpg"
                    className="rounded-circle"
                    alt="patient"
                  />
                </div>
                <div>
                  <div className="quote-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/quote-icon-02.svg"
                      alt="quote"
                    />
                  </div>
                  <div className="testimonial-content">
                    <p className="description">
                      Every visit feels personal — the doctors remember our
                      child’s history and genuinely care. The online booking
                      remainder system make it so convenient for busy parents
                      like us.
                    </p>
                  </div>
                  <div className="testimonial-author-info">
                    <p className="author-name">Jessica Miller</p>
                    <p className="author-location">Seattle, WA</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 2 */}
            <SwiperSlide className="slider-item">
              <div className="testimonial-item-four">
                <div className="testimonial-author-img">
                  <ImageWithBasePath
                    src="assets/img/patients/patient22.jpg"
                    className="rounded-circle"
                    alt="patient"
                  />
                </div>
                <div>
                  <div className="quote-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/quote-icon-02.svg"
                      alt="quote"
                    />
                  </div>
                  <div className="testimonial-content">
                    <p className="description">
                      My daughter used to be scared of doctor visits, but Dr.
                      Emily made her feel completely at ease. She takes the time
                      to explain everything to parents &amp; gives practical
                      advice.
                    </p>
                  </div>
                  <div className="testimonial-author-info">
                    <p className="author-name">Maria Lopez</p>
                    <p className="author-location">Austin, TX</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 3 */}
            <SwiperSlide className="slider-item">
              <div className="testimonial-item-four">
                <div className="testimonial-author-img">
                  <ImageWithBasePath
                    src="assets/img/patients/patient24.jpg"
                    className="rounded-circle"
                    alt="patient"
                  />
                </div>
                <div>
                  <div className="quote-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/quote-icon-02.svg"
                      alt="quote"
                    />
                  </div>
                  <div className="testimonial-content">
                    <p className="description">
                      We struggled for months with my son’s breathing issues
                      until we met Dr. Williams. She identified the problem right
                      away and set up a treatment plan that’s worked beautifully
                    </p>
                  </div>
                  <div className="testimonial-author-info">
                    <p className="author-name">Kevin Anderson</p>
                    <p className="author-location">Chicago, IL</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        <ImageWithBasePath
          src="assets/img/bg/testimonial-bg-01.png"
          alt="bg"
          className="testimonial-bg"
        />
      </section>
      {/* Testimonial Section End */}
    </>
  );
};

export default TestimonialSection;
