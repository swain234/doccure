"use client";
import { useEffect, useRef, useState } from "react";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import CountUp from "react-countup";
import Link from "next/link";

const TestimonialSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Intersection Observer (TypeScript safe)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // run once
        }
      },
      { threshold: 0.2 }
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Slick slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false,
    responsive: [
      { breakpoint: 1400, settings: { slidesToShow: 3 } },
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <>
      {/* Testimonial Section */}
      <section
        className="testimonial-section-one section"
        ref={sectionRef}
      >
        <div className="container">
          {/* Section Header */}
          <div
            className="section-header section-header-one text-center wow slideInLeft"
            data-wow-duration="1s"
          >
            <div className="title">Testimonials</div>

            <h2 className="section-title">
              {isVisible && (
                <CountUp
                  start={0}
                  end={15}
                  duration={2.5}
                  suffix="k"
                />
              )}{" "}
              Users <span className="text-primary">Trust Doccure</span> Worldwide
            </h2>
          </div>

          {/* Testimonial Slider */}
          <Slider {...settings} className="testimonials-slider">
            {[1, 2, 3, 4].map((item) => (
              <div className="slide-item" key={item}>
                <div
                  className="testimonials-item wow zoomOutDown"
                  data-wow-duration="1s"
                >
                  <div className="testimonials-info">
                    <div className="review-star justify-content-between">
                      <div className="rating d-flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <i
                            key={i}
                            className="fa-solid fa-star filled me-1"
                          />
                        ))}
                      </div>
                      <span>
                        <ImageWithBasePath
                          src="assets/img/icons/quote-icon.svg"
                          alt="img"
                        />
                      </span>
                    </div>

                    <div className="testimonial-content">
                      <h3 className="title">Excellent Service</h3>
                      <p className="description">
                        I had a wonderful experience. The staff was friendly
                        and attentive, and the doctor explained everything
                        clearly.
                      </p>
                    </div>

                    <div className="testimonial-author">
                      <Link href="#" className="avatar avatar-lg">
                        <ImageWithBasePath
                          src="assets/img/patients/patient22.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </Link>
                      <div>
                        <p className="author-name">
                          <Link href="#">John Doe</Link>
                        </p>
                        <p className="author-location">United States</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>

          {/* Counter Section */}
          <div className="testimonial-counter">
            <div className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-4">
              <div className="counter-item text-center">
                <h4 className="display-6 success-count">
                  {isVisible && <CountUp end={500} duration={2} />}+
                </h4>
                <p>Doctors Available</p>
              </div>

              <div className="counter-item text-center">
                <h4 className="display-6 secondary-count">
                  {isVisible && <CountUp end={18} duration={2} />}+
                </h4>
                <p>Specialities</p>
              </div>

              <div className="counter-item text-center">
                <h4 className="display-6 purple-count">
                  {isVisible && (
                    <CountUp end={30} duration={2} suffix="K" />
                  )}
                </h4>
                <p>Health Packages</p>
              </div>

              <div className="counter-item text-center">
                <h4 className="display-6 success-count">
                  {isVisible && <CountUp end={100} duration={2} />}+
                </h4>
                <p>Lab Tests</p>
              </div>

              <div className="counter-item text-center">
                <h4 className="display-6 secondary-count">
                  {isVisible && <CountUp end={99} duration={2} />}%
                </h4>
                <p>Happy Patients</p>
              </div>
            </div>
          </div>
          {/* /Counter */}
        </div>
      </section>
    </>
  );
};

export default TestimonialSection;
