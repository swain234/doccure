import { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ImageWithBasePath from "@/components/image-with-base-path";
import { Link } from "react-router";

const TestimonialSlider = () => {
  const sliderRef = useRef<any>(null);
  const navSliderRef = useRef<any>(null);
  const [navFor, setNavFor] = useState<any>(null);
  const [mainFor, setMainFor] = useState<any>(null);

  const testimonialItems = [
    {
      id: 1,
      name: "John Doe",
      location: "Seattle, Washington",
      description:
        "I've used several labs before, but this one stands out for its efficiency. The technicians were skilled, and the pricing was transparent. I trust them for all my routine health checkups.",
      image: "assets/img/patients/patient27.jpg",
    },
    {
      id: 2,
      name: "Kevin Anderson",
      location: "Seattle, Washington",
      description:
        "My daughter used to be scared of doctor visits, but Dr. Emily made her feel completely at ease. She takes the time to explain everything to parents &amp; gives practical advice.",
      image: "assets/img/patients/patient25.jpg",
    },
    {
      id: 3,
      name: "Jessica Miller",
      location: "Chicago, IL",
      description:
        "Every visit feels personal — the doctors remember our child's history and genuinely care. The online booking remainder system make it so convenient for busy parents like us.",
      image: "assets/img/patients/patient21.jpg",
    },
    {
      id: 4,
      name: "Maria Lopez",
      location: "Austin, TX",
      description:
        "We struggled for months with my son's breathing issues until we met Dr. Williams. She identified the problem right away and set up a treatment plan that's worked beautifully.",
      image: "assets/img/patients/patient26.jpg",
    },
    {
      id: 5,
      name: "Robert Chen",
      location: "San Francisco, CA",
      description:
        "The professionalism and expertise shown by the entire team was exceptional. They made sure to address all my concerns and provided comprehensive care.",
      image: "assets/img/patients/patient24.jpg",
    },
    {
      id: 6,
      name: "Sarah Johnson",
      location: "Boston, MA",
      description:
        "Outstanding experience from start to finish. The staff is welcoming, the facilities are modern, and the doctors are truly dedicated to patient care.",
      image: "assets/img/patients/patient23.jpg",
    },
  ];

  const sliderSettings = {
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    autoplay: false,
    arrows: false,
    variableWidth: true,
    asNavFor: navFor,
  };

  const navSliderSettings = {
    slidesToShow: 5,
    slidesToScroll: 1,
    asNavFor: mainFor,
    dots: false,
    arrows: false,
    focusOnSelect: true,
    centerMode: true,
    centerPadding: "0px",
    infinite: true,
    variableWidth: true,
    speed: 1,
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

  useEffect(() => {
    // set nav targets after refs are attached (avoid reading .current during render)
    setNavFor(navSliderRef.current);
    setMainFor(sliderRef.current);
  }, []);

  return (
    <>
      {/* Testimonials Section Start */}
      <section className="testimonial-section-twelve section">
        <div className="container">
          <div
            className="section-header section-header-twelve text-center wow fadeInUp"
            data-wow-duration="1s"
          >
            <h2 className="section-title">
              Hear From Our <span className="text-primary">Happy Clients</span>
            </h2>
            <p className="description">
              Discover our most trusted &amp; essential test packages to meet
              every individual's needs.
            </p>
          </div>
        </div>
        <div className="testimonials-slider-twelve">
          {/* Main Slider */}
          <Slider
            ref={sliderRef}
            {...sliderSettings}
            className="slider-for nav-center"
          >
            {testimonialItems.map((item) => (
              <div key={item.id} className="slide-item">
                <div className="testimonial-item-twelve">
                  <div className="testimonial-review">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star" />
                    ))}
                  </div>
                  <div className="description">{item.description}</div>
                  <div className="testimonial-author">
                    <div className="testimonial-author-name">
                      <h3 className="author-name">
                        <Link to="#">{item.name}</Link>
                      </h3>
                      <p className="author-location mb-0">{item.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>

          {/* Navigation Slider */}
          <Slider
            ref={navSliderRef}
            {...navSliderSettings}
            className="slider-nav nav-center"
          >
            {testimonialItems.map((item) => (
              <div key={item.id} className="author-img">
                <ImageWithBasePath
                  src={item.image}
                  className="img-fluid"
                  alt={item.name}
                />
              </div>
            ))}
          </Slider>
        </div>

        <ImageWithBasePath
          src="assets/img/icons/testimonial-icon-1.svg"
          alt="icon"
          className="img-fluid testimonial-icon-1"
        />
        <ImageWithBasePath
          src="assets/img/icons/testimonial-icon-1.svg"
          alt="icon"
          className="img-fluid testimonial-icon-2"
        />
        <ImageWithBasePath
          src="assets/img/bg/testimonial-bg-12.png"
          alt="icon"
          className="img-fluid testimonial-icon-3"
        />
      </section>
      {/* Testimonials Section End */}
    </>
  );
};

export default TestimonialSlider;
