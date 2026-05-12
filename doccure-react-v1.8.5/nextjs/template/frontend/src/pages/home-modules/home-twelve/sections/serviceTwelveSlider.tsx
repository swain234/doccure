import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import ImageWithBasePath from "@/components/image-with-base-path";
import Link from "next/link";

const ServicesTwelveSlider = () => {
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    if (!swiperRef.current) return;
    const swiper = swiperRef.current.swiper;

    swiper.navigation.init();
    swiper.navigation.update();
  }, []);

  return (
    <Swiper
      ref={swiperRef}
      modules={[Navigation]}
      speed={2000}
      loop={true}
      slidesPerView={3}
    //   centeredSlides={true}
      className="services-twelve-slider"
      breakpoints={{
        1400: { slidesPerView: 3, centeredSlides: false },
        1200: { slidesPerView: 3, centeredSlides: false },
        992:  { slidesPerView: 2, centeredSlides: false },
        768:  { slidesPerView: 2, centeredSlides: false },
        576:  { slidesPerView: 1, centeredSlides: false }
      }}
    >

      {/* ---------- Slide 1 ---------- */}
      <SwiperSlide>
        <div className="slide-item">
          <div className="services-item-twelve">
            <div className="services-title">
              <h3 className="custom-title">Blood Tests</h3>
              <Link href="#" className="btn btn-primary btn-icon">
                <i className="isax isax-arrow-right-1" />
              </Link>
            </div>

            <div className="services-content">
              <p className="description">
                Comprehensive blood investigations including CBC, lipid profile, liver
              </p>
              <div className="tags">
                <span className="badge-icon">CBC</span>
                <span className="badge-icon">Lipid Profile</span>
                <span className="badge-icon">LFT</span>
              </div>
            </div>

            <div className="services-footer">
              <div className="icon">
                <ImageWithBasePath src="assets/img/icons/services-twelve-one.svg" className="img-fluid icon-1" />
              </div>
              <div className="price">
                <span>Starts From</span>
                <h4 className="amount">$90.00</h4>
              </div>
            </div>

            <div className="services-img">
              <ImageWithBasePath src="assets/img/service/services-img-six.jpg" className="img-fluid img-1" />
            </div>
          </div>
        </div>
      </SwiperSlide>

      {/* ---------- Slide 2 ---------- */}
      <SwiperSlide>
        <div className="slide-item">
          <div className="services-item-twelve">
            <div className="services-title">
              <h3 className="custom-title">Urine Tests</h3>
              <Link href="#" className="btn btn-primary btn-icon">
                <i className="isax isax-arrow-right-1" />
              </Link>
            </div>

            <div className="services-content">
              <p className="description">Analysis of urinalysis and urine culture</p>
              <div className="tags">
                <span className="badge-icon">Urinalysis</span>
                <span className="badge-icon">Urine Culture</span>
              </div>
            </div>

            <div className="services-footer">
              <div className="icon">
                <ImageWithBasePath src="assets/img/icons/services-twelve-two.svg" className="img-fluid icon-1" />
              </div>
              <div className="price">
                <span>Starts From</span>
                <h4 className="amount">$50.00</h4>
              </div>
            </div>

            <div className="services-img">
              <ImageWithBasePath src="assets/img/service/services-img-six.jpg" className="img-fluid img-1" />
            </div>
          </div>
        </div>
      </SwiperSlide>

      {/* ---------- Slide 3 ---------- */}
      <SwiperSlide>
        <div className="slide-item">
          <div className="services-item-twelve">
            <div className="services-title">
              <h3 className="custom-title">Imaging Studies</h3>
              <Link href="#" className="btn btn-primary btn-icon">
                <i className="isax isax-arrow-right-1" />
              </Link>
            </div>

            <div className="services-content">
              <p className="description">Diagnostic imaging such as X-rays and MRIs</p>
              <div className="tags">
                <span className="badge-icon">X-ray</span>
                <span className="badge-icon">MRI</span>
                <span className="badge-icon">CT Scan</span>
              </div>
            </div>

            <div className="services-footer">
              <div className="icon">
                <ImageWithBasePath src="assets/img/icons/services-twelve-three.svg" className="img-fluid icon-1" />
              </div>
              <div className="price">
                <span>Starts From</span>
                <h4 className="amount">$90.00</h4>
              </div>
            </div>

            <div className="services-img">
              <ImageWithBasePath src="assets/img/service/services-img-six.jpg" className="img-fluid img-1" />
            </div>
          </div>
        </div>
      </SwiperSlide>

      {/* ---------- Slide 4 ---------- */}
      <SwiperSlide>
        <div className="slide-item">
          <div className="services-item-twelve">
            <div className="services-info">
              <div className="services-title">
                <h3 className="custom-title">Cardiac Tests</h3>
                <Link href="#" className="btn btn-primary btn-icon">
                  <i className="isax isax-arrow-right-1" />
                </Link>
              </div>

              <div className="services-content">
                <p className="description">
                  Heart health assessments including ECG and echocardiogram
                </p>
                <div className="tags">
                  <span className="badge-icon">ECG</span>
                  <span className="badge-icon">Echocardiogram</span>
                </div>
              </div>
            </div>

            <div className="services-footer">
              <div className="icon">
                <ImageWithBasePath src="assets/img/icons/services-twelve-four.svg" className="img-fluid icon-1" />
              </div>
              <div className="price">
                <span>Starts From</span>
                <h4 className="amount">$80.00</h4>
              </div>
            </div>

            <div className="services-img">
              <ImageWithBasePath src="assets/img/service/services-img-six.jpg" className="img-fluid img-1" />
            </div>
          </div>
        </div>
      </SwiperSlide>

      {/* ---------- Slide 5 ---------- */}
      <SwiperSlide>
        <div className="slide-item">
          <div className="services-item-twelve">
            <div className="services-info">
              <div className="services-title">
                <h3 className="custom-title">Urine Tests</h3>
                <Link href="#" className="btn btn-primary btn-icon">
                  <i className="isax isax-arrow-right-1" />
                </Link>
              </div>

              <div className="services-content">
                <p className="description">
                Analysis of urinalysis and urine culture
                </p>
                <div className="tags">
                  <span className="badge-icon">Urinalysis</span>
                  <span className="badge-icon">Urine Culture</span>
                </div>
              </div>
            </div>

            <div className="services-footer">
              <div className="icon">
                <ImageWithBasePath src="assets/img/icons/services-twelve-five.svg" className="img-fluid icon-1" />
              </div>
              <div className="price">
                <span>Starts From</span>
                <h4 className="amount">$40.00</h4>
              </div>
            </div>

            <div className="services-img">
              <ImageWithBasePath src="assets/img/service/services-img-six.jpg" className="img-fluid img-1" />
            </div>
          </div>
        </div>
      </SwiperSlide>

      {/* ---------- Slide 6 ---------- */}
      <SwiperSlide>
        <div className="slide-item">
          <div className="services-item-twelve">
            <div className="services-info">
              <div className="services-title">
                <h3 className="custom-title">Allergy Tests</h3>
                <Link href="#" className="btn btn-primary btn-icon">
                  <i className="isax isax-arrow-right-1" />
                </Link>
              </div>

              <div className="services-content">
                <p className="description">
                  Identifying allergic reactions through skin or blood tests
                </p>
                <div className="tags">
                  <span className="badge-icon">Skin Prick Test</span>
                  <span className="badge-icon">Skin Prick Test</span>
                </div>
              </div>
            </div>

            <div className="services-footer">
              <div className="icon">
                <ImageWithBasePath src="assets/img/icons/services-twelve-two.svg" className="img-fluid icon-1" />
              </div>
              <div className="price">
                <span>Starts From</span>
                <h4 className="amount">$60.00</h4>
              </div>
            </div>

            <div className="services-img">
              <ImageWithBasePath src="assets/img/service/services-img-six.jpg" className="img-fluid img-1" />
            </div>
          </div>
        </div>
      </SwiperSlide>

    </Swiper>
  );
};

export default ServicesTwelveSlider;
