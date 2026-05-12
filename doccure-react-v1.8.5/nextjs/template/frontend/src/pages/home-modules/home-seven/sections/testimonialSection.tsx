import ImageWithBasePath from "@/components/image-with-base-path";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useRef } from "react";

const TestimonialSection = () => {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false, // arrows handled externally
    vertical: true,
    verticalSwiping: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          autoplay: false,
          vertical: false,
          verticalSwiping: false,
        },
      },
    ],
  };

  return (
    <>
      {/* Testimonial Section */}
      <section className="testimonial-section-seven section">
        <div className="container">
          <div className="section-header section-header-seven text-center">
            <div className="section-sub-title">Clients Testimonials</div>
            <h2 className="section-title">
              What people say <span>about us worldwide</span>
            </h2>
          </div>
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="testimonial-image">
                <ImageWithBasePath
                  src="assets/img/reviews/testimonial.jpg"
                  alt="reviews"
                  className="img-fluid"
                />
                <div className="testimonial-reviews">
                  <h3>
                    <span>4.9</span>K+
                  </h3>
                  <p>Client Reviews</p>
                </div>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="slider-content">
                <Slider
                  ref={sliderRef}
                  className="testimonial-slider-seven"
                  {...settings}
                >
                  <div className="slider-item">
                    {/* Testimonial Item */}
                    <div className="testimonial-item-seven">
                      <div className="testimonial-info">
                        <div className="rating">
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled" />
                        </div>
                        <div className="quote-icon">
                          <ImageWithBasePath
                            src="assets/img/icons/quote-icon-03.svg"
                            alt="quote"
                            className="img-fluid"
                          />
                        </div>
                      </div>
                      <div className="testimonial-content">
                        <p className="sub-title">
                          Exceptional cardiology care with precise diagnosis,
                          advanced treatment options, and compassionate support
                          throughout the journey. The team ensures timely
                          monitoring, clear communication, and personalized
                          guidance for every patient. Modern facilities, expert
                          cardiologists, and seamless follow-ups create a
                          reassuring experience.
                        </p>
                      </div>
                      <div className="testimonial-author-info">
                        <div className="testimonial-author-img">
                          <ImageWithBasePath
                            src="assets/img/patients/patient20.jpg"
                            className="rounded-circle"
                            alt="patient"
                          />
                        </div>
                        <div>
                          <p className="author-name">Lauren Parker</p>
                          <p className="author-location">Seattle, WA</p>
                        </div>
                      </div>
                    </div>
                    {/* Testimonial Item End */}
                  </div>
                  <div className="slider-item">
                    {/* Testimonial Item */}
                    <div className="testimonial-item-seven">
                      <div className="testimonial-info">
                        <div className="rating">
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled" />
                        </div>
                        <div className="quote-icon">
                          <ImageWithBasePath
                            src="assets/img/icons/quote-icon-03.svg"
                            alt="quote"
                            className="img-fluid"
                          />
                        </div>
                      </div>
                      <div className="testimonial-content">
                        <p className="sub-title">
                          Outstanding cardiology services marked by expert
                          evaluation, accurate testing, and personalized
                          treatment plans. The medical team is knowledgeable,
                          attentive, and committed to patient well-being.
                          State-of-the-art equipment and a calm, supportive
                          environment make every visit comfortable.
                        </p>
                      </div>
                      <div className="testimonial-author-info">
                        <div className="testimonial-author-img">
                          <ImageWithBasePath
                            src="assets/img/patients/patient24.jpg"
                            className="rounded-circle"
                            alt="patient"
                          />
                        </div>
                        <div>
                          <p className="author-name">Michael Adams</p>
                          <p className="author-location">Chicago, IL</p>
                        </div>
                      </div>
                    </div>
                    {/* Testimonial Item End */}
                  </div>
                  <div className="slider-item">
                    {/* Testimonial Item */}
                    <div className="testimonial-item-seven">
                      <div className="testimonial-info">
                        <div className="rating">
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled me-1" />
                          <i className="fa-solid fa-star filled" />
                        </div>
                        <div className="quote-icon">
                          <ImageWithBasePath
                            src="assets/img/icons/quote-icon-03.svg"
                            alt="quote"
                            className="img-fluid"
                          />
                        </div>
                      </div>
                      <div className="testimonial-content">
                        <p className="sub-title">
                          Exceptional cardiology care with precise diagnosis,
                          advanced treatment options, and compassionate support
                          throughout the journey. The team ensures timely
                          monitoring, clear communication, and personalized
                          guidance for every patient. Modern facilities, expert
                          cardiologists, and seamless follow-ups create a
                          reassuring experience.
                        </p>
                      </div>
                      <div className="testimonial-author-info">
                        <div className="testimonial-author-img">
                          <ImageWithBasePath
                            src="assets/img/patients/patient26.jpg"
                            className="rounded-circle"
                            alt="patient"
                          />
                        </div>
                        <div>
                          <p className="author-name">Lauren Parker</p>
                          <p className="author-location">Seattle, WA</p>
                        </div>
                      </div>
                    </div>
                    {/* Testimonial Item End */}
                  </div>
                </Slider>
                <div className="arrow-icon">
                  <div
                    className="testimonial-prev"
                    onClick={() => sliderRef.current?.slickPrev()}
                  >
                    <i className="isax isax-arrow-up-2" />
                  </div>
                  <div
                    className="testimonial-next"
                    onClick={() => sliderRef.current?.slickNext()}
                  >
                    <i className="isax isax-arrow-down-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/circle-bg.png"
          alt="bg"
          className="testimonial-bg-01"
        />
        <ImageWithBasePath
          src="assets/img/bg/testimonial-bg-02.png"
          alt="bg"
          className="testimonial-bg-02"
        />
      </section>
      {/* Testimonial Section End */}
    </>
  );
};

export default TestimonialSection;
