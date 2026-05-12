import ImageWithBasePath from "@/components/image-with-base-path";
import { useEffect, useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TestimonailSection = () => {
   const sliderForRef = useRef<Slider | null>(null);
  const sliderNavRef = useRef<Slider | null>(null);

  const [nav1, setNav1] = useState<Slider | null>(null);
  const [nav2, setNav2] = useState<Slider | null>(null);

  useEffect(() => {
    setNav1(sliderForRef.current);
    setNav2(sliderNavRef.current);
  }, []);

  const sliderForSettings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    asNavFor: nav2 ?? undefined,
  };

  const sliderNavSettings = {
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
    centerMode: true,
    centerPadding: "0px",
    focusOnSelect: true,
    infinite: true,
    variableWidth: true,
    speed: 1,
    asNavFor: nav1 ?? undefined,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <>
      {/* Testimonail Section Start */}
      <section className="testimonial-section-eleven section">
        <div className="container">
          <div
            className="section-header section-header-eleven text-center wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="title">
              <ImageWithBasePath
                src="assets/img/icons/arrow-left.svg"
                alt="arrow"
                className="img-fluid icon-1"
              />
              Testimonials
              <ImageWithBasePath
                src="assets/img/icons/arrow-right.svg"
                alt="arrow"
                className="img-fluid icon-2"
              />
            </div>
            <h2 className="section-title"> Our Testimonials </h2>
          </div>
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="testimonial-left">
                <div className="testimonial-author-slide">
                  <div className="testimonial-inner">
                    <ImageWithBasePath
                      src="assets/img/reviews/author-3.png"
                      alt="author"
                      className="img-fluid author-1"
                    />
                    <div className="icon">
                      <ImageWithBasePath
                        src="assets/img/icons/qutation-icon.png"
                        alt="icon"
                        className="img-fluid icon"
                      />
                    </div>
                  </div>
                </div>
                <ImageWithBasePath
                  src="assets/img/bg/testimonial-img.png"
                  alt="bg"
                  className="img-fluid testimonial-bg"
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="testimonial-slider-eleven">
                <Slider  {...sliderForSettings}
                ref={sliderForRef} className="slider-for nav-center">
                  <div className="testimonial-item-eleven">
                    <div className="rating">
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled" />
                      <span className="ms-2">5.0</span>
                    </div>
                    <div className="testimonial-content">
                      <h3 className="custom-title">
                        Fast &amp; Reliable Reports
                      </h3>
                      <p className="description">
                        “I was initially nervous, but the surgeons patiently
                        explained every step with clarity and reassurance,
                        helping me feel calm and confident. Throughout the
                        entire process, they made sure I was comfortable and
                        well-informed..”
                      </p>
                    </div>
                    <div className="author-name">
                      <h4 className="author">John Doe</h4>
                      <span className="designation">Body Contouring</span>
                    </div>
                  </div>
                  <div className="testimonial-item-eleven">
                    <div className="rating">
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled" />
                      <span className="ms-2">5.0</span>
                    </div>
                    <div className="testimonial-content">
                      <h3 className="custom-title">
                        Natural Results &amp; Professional Care
                      </h3>
                      <p className="description">
                        “I had an amazing experience from consultation to
                        recovery. The surgeon listened carefully to my concerns
                        and delivered results that look completely natural. I
                        feel more confident every day and truly appreciate the
                        professionalism..”
                      </p>
                    </div>
                    <div className="author-name">
                      <h4 className="author">Emily Richardson</h4>
                      <span className="designation">Rhinoplasty</span>
                    </div>
                  </div>
                  <div className="testimonial-item-eleven">
                    <div className="rating">
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled" />
                      <span className="ms-2">5.0</span>
                    </div>
                    <div className="testimonial-content">
                      <h3 className="custom-title">Confidence Restored</h3>
                      <p className="description">
                        “This surgery changed my life in the best way possible.
                        The doctor explained the procedure clearly and made me
                        feel comfortable throughout. The results exceeded my
                        expectations, and my confidence has improved
                        tremendously.”
                      </p>
                    </div>
                    <div className="author-name">
                      <h4 className="author">Michael Joshua</h4>
                      <span className="designation">Gynecomastia Surgery</span>
                    </div>
                  </div>
                  <div className="testimonial-item-eleven">
                    <div className="rating">
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled" />
                      <span className="ms-2">5.0</span>
                    </div>
                    <div className="testimonial-content">
                      <h3 className="custom-title">
                        Exceptional Care &amp; Outstanding Results
                      </h3>
                      <p className="description">
                        “The staff was incredibly supportive, and the surgeon’s
                        attention to detail was exceptional. The results are
                        exactly what I hoped for—balanced and natural. I highly
                        recommend this clinic to anyone considering cosmetic
                        surgery.”
                      </p>
                    </div>
                    <div className="author-name">
                      <h4 className="author">Sophia Daniel</h4>
                      <span className="designation">Liposuction</span>
                    </div>
                  </div>
                  <div className="testimonial-item-eleven">
                    <div className="rating">
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled" />
                      <span className="ms-2">5.0</span>
                    </div>
                    <div className="testimonial-content">
                      <h3 className="custom-title">
                        Subtle &amp; Beautiful Transformation
                      </h3>
                      <p className="description">
                        “I’m extremely happy with my hair transplant results.
                        The process was smooth, recovery was quick, and the
                        outcome looks very natural. The team guided me through
                        every step with care and transparency.”
                      </p>
                    </div>
                    <div className="author-name">
                      <h4 className="author">Daniel Anderson</h4>
                      <span className="designation">Hair Transplant</span>
                    </div>
                  </div>
                  <div className="testimonial-item-eleven">
                    <div className="rating">
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled me-1" />
                      <i className="fa-solid fa-star filled" />
                      <span className="ms-2">5.0</span>
                    </div>
                    <div className="testimonial-content">
                      <h3 className="custom-title">
                        Exceptional Care &amp; Outstanding Results
                      </h3>
                      <p className="description">
                        “The staff was incredibly supportive, and the surgeon’s
                        attention to detail was exceptional. The results are
                        exactly what I hoped for—balanced and natural. I highly
                        recommend this clinic to anyone considering cosmetic
                        surgery.”
                      </p>
                    </div>
                    <div className="author-name">
                      <h4 className="author">Sophia Daniel</h4>
                      <span className="designation">Liposuction</span>
                    </div>
                  </div>
                </Slider>
                <Slider    {...sliderNavSettings}
                ref={sliderNavRef} className="slider-nav nav-center">
                  <div className="author-img">
                    <ImageWithBasePath
                      src="assets/img/patients/patient24.jpg"
                      className="img-fluid"
                      alt="slide-img-1"
                    />
                  </div>
                  <div className="author-img">
                    <ImageWithBasePath
                      src="assets/img/patients/patient26.jpg"
                      className="img-fluid"
                      alt="slide-img-2"
                    />
                  </div>
                  <div className="author-img">
                    <ImageWithBasePath
                      src="assets/img/patients/patient21.jpg"
                      className="img-fluid"
                      alt="slide-img-3"
                    />
                  </div>
                  <div className="author-img">
                    <ImageWithBasePath
                      src="assets/img/patients/patient25.jpg"
                      className="img-fluid"
                      alt="slide-img-4"
                    />
                  </div>
                  <div className="author-img">
                    <ImageWithBasePath
                      src="assets/img/patients/patient27.jpg"
                      className="img-fluid"
                      alt="slide-img-5"
                    />
                  </div>
                  <div className="author-img">
                    <ImageWithBasePath
                      src="assets/img/patients/patient23.jpg"
                      className="img-fluid"
                      alt="slide-img-6"
                    />
                  </div>
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Testimonail Section Start */}
    </>
  );
};

export default TestimonailSection;
