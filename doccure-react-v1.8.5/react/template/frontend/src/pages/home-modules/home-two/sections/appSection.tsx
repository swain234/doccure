import { Link } from "react-router";
import ImageWithBasePath from "../../../../components/image-with-base-path";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const AppSection = () => {
  return (
    <>
      {/* App Section */}
      <section className="app-section-two">
        <div className="container">
<div  className="company-slider-two">
          {/* Company Slider */}
          <Swiper
            modules={[Autoplay]}
            loop={true}
            speed={2000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            slidesPerView={6}
            slidesPerGroup={1}
            spaceBetween={20}
           
            breakpoints={{
              1400: {
                slidesPerView: 6,
              },
              1200: {
                slidesPerView: 4,
              },
              992: {
                slidesPerView: 3,
              },
              768: {
                slidesPerView: 3,
              },
              576: {
                slidesPerView: 3,
              },
              0: {
                slidesPerView: 1,
              },
            }}
          >
            <SwiperSlide>
              <div className="slide-item">
                <ImageWithBasePath src="assets/img/company/company-09.svg" alt="client logo" />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="slide-item">
                <ImageWithBasePath src="assets/img/company/company-10.svg" alt="client logo" />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="slide-item">
                <ImageWithBasePath src="assets/img/company/company-11.svg" alt="client logo" />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="slide-item">
                <ImageWithBasePath src="assets/img/company/company-12.svg" alt="client logo" />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="slide-item">
                <ImageWithBasePath src="assets/img/company/company-13.svg" alt="client logo" />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="slide-item">
                <ImageWithBasePath src="assets/img/company/company-14.svg" alt="client logo" />
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="slide-item">
                <ImageWithBasePath src="assets/img/company/company-11.svg" alt="client logo" />
              </div>
            </SwiperSlide>
          </Swiper>
</div>
          {/* App Content */}
          <div className="app-sec">
            <div className="row align-items-end">
              <div className="col-lg-6">
                <div className="app-content d-flex flex-column justify-content-center">
                  <div
                    className="section-header sec-header-one wow fadeInUp"
                    data-wow-duration="1s"
                  >
                    <p className="sub-title">Working for Your Better Health.</p>
                    <h2 className="section-title">
                      Download the Doccure App today!
                    </h2>
                  </div>

                  <div className="app-imgs wow fadeInUp" data-wow-duration="1s">
                    <Link to="#">
                      <ImageWithBasePath
                        src="assets/img/icons/app-store.svg"
                        alt="apple-icon"
                      />
                    </Link>
                    <Link to="#">
                      <ImageWithBasePath
                        src="assets/img/icons/google-play.svg"
                        alt="google-play"
                      />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-6 wow fadeInUp" data-wow-duration="1s">
                <div className="app-img">
                  <ImageWithBasePath
                    src="assets/img/about/app-01.png"
                    className="img-fluid"
                    alt="app"
                  />
                </div>
              </div>
            </div>

            <ImageWithBasePath
              src="assets/img/bg/app-bg-05.png"
              alt="img"
              className="app-bg-01"
            />
          </div>
        </div>
      </section>
      {/* App Section End */}
    </>
  );
};

export default AppSection;
