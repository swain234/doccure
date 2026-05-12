import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { Link } from "react-router";

const TestimonialSliderThirteen = () => {

  const sliderOne = [
    {
      text: "Exceptional service a atmosphere. The staff is knowledgeable.",
      name: "Wayne Stafford",
      location: "Detroit, MI",
    },
    {
      text: "The entire processfrom placing the order to delivery was seamless.",
      name: "Linda Oatman",
      location: "Minneapolis, MN",
    },
    {
      text: "Every medicine is well-packed, delivered quickly, proper guidance",
      name: "Clarence Johnson",
      location: "Atlanta, GA",
    },
    {
      text: "Authentic products and transparent pricing, they check all the right boxes.",
      name: "Denise Tobin",
      location: "San Antonio, TX",
    },
    {
      text: "The entire processfrom placing the order to delivery was seamless.",
      name: "Linda Oatman",
      location: "Minneapolis, MN",
    },
    {
      text: "Every medicine is well-packed, delivered quickly, proper guidance",
      name: "Clarence Johnson",
      location: "Atlanta, GA",
    },
  ];

  const sliderTwo = [
    {
      text: "Top notch service! Even a query, their support team instantly guided me clearly.",
      name: "Michael Smithz",
      location: "San Francisco, CA",
    },
    {
      text: "Exceptional service with the convenience of home delivery. Truly reliable",
      name: "Rudy Novack",
      location: "Nashville, TN",
    },
    {
      text: "Great service from start to finish. Quick responses and timely delivery.",
      name: "Melissa Walls",
      location: "Dallas, TX",
    },
    {
      text: "A smooth and hassle free experience. Fast delivery & excellent customer care.",
      name: "Walter Donner",
      location: "New York, NY",
    },
    {
      text: "Exceptional service with the convenience of home delivery. Truly reliable",
      name: "Rudy Novack",
      location: "Nashville, TN",
    },
    {
      text: "Great service from start to finish. Quick responses and timely delivery.",
      name: "Melissa Walls",
      location: "Dallas, TX",
    },
  ];

  return (
    <section className="testimonial-section-thirteen section">
      <div className="container">
        <div className="section-header section-header-thirteen">
          <h2 className="section-title">What Our Clients Says About Us</h2>
          <Link to="#" className="btn theme-12-btn">
            View All<i className="isax isax-arrow-right-1 ms-2" />
          </Link>
        </div>
      </div>

      {/* Slider 1 */}
      <Swiper
        modules={[Autoplay, Navigation]}
        loop={true}
        speed={2000}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        centeredSlides={false}
        slidesPerView={3}
        navigation={{
          prevEl: ".services-prev",
          nextEl: ".services-next",
        }}
        breakpoints={{
          1400: { slidesPerView: 3, centeredSlides: false },
          1200: { slidesPerView: 3, centeredSlides: false },
          992: { slidesPerView: 2, centeredSlides: false },
          768: { slidesPerView: 1, centeredSlides: false },
          576: { slidesPerView: 1, centeredSlides: false },
        }}
        className="testimonial-slider-thirteen mb-4"
      >
        {sliderOne.map((item, i) => (
          <SwiperSlide key={i} className="slide-item">
            <div className="testimonial-item-thirteen">
              <p className="description">{item.text}</p>
              <div className="author-details">
                <div className="author-info">
                  <h3 className="author-name">
                    <Link to="#">{item.name}</Link>
                  </h3>
                  <span className="author-location">{item.location}</span>
                </div>
                <div className="rating">
                  <i className="fas fa-star" /><i className="fas fa-star" />
                  <i className="fas fa-star" /><i className="fas fa-star" />
                  <i className="fas fa-star" />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Slider 2 */}
      <Swiper
        modules={[Autoplay]}
        loop={true}
        speed={2000}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        slidesPerView={3}
        centeredSlides={false}
        breakpoints={{
          1400: { slidesPerView: 3, centeredSlides: false },
          1200: { slidesPerView: 3, centeredSlides: false },
          992: { slidesPerView: 2, centeredSlides: false },
          768: { slidesPerView: 1, centeredSlides: false },
          576: { slidesPerView: 1, centeredSlides: false },
        }}
        className="testimonials-slider-thirteen"
      >
        {sliderTwo.map((item, i) => (
          <SwiperSlide key={i} className="slide-item">
            <div className="testimonial-item-thirteen">
              <p className="description">{item.text}</p>
              <div className="author-details">
                <div className="author-info">
                  <h3 className="author-name">
                    <Link to="#">{item.name}</Link>
                  </h3>
                  <span className="author-location">{item.location}</span>
                </div>
                <div className="rating">
                  <i className="fas fa-star" /><i className="fas fa-star" />
                  <i className="fas fa-star" /><i className="fas fa-star" />
                  <i className="fas fa-star" />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default TestimonialSliderThirteen;
