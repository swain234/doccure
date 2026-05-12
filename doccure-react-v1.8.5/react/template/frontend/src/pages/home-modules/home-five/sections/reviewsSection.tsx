import ImageWithBasePath from "@/components/image-with-base-path"
import { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ReviewsSection = () => {
    const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: false,
    arrows: false, // controlled manually
    responsive: [
      {
        breakpoint: 1400,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 1200,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

   const settings_slider = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
  {/* Start Reviews Section */}
  <section className="review-section-five section">
    <div className="container">
      {/*  start row */}
      <div className="row">
        <div className="col-lg-4">
          <div className="review-img-five">
            <ImageWithBasePath
              src="assets/img/reviews/review-left-img.jpg"
              alt="review-left-img"
              className="img-fluid img-1"
            />
            <div className="review-item">
              <div className="avatar-list-stacked avatar-group-lg">
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath
                    className="border border-white"
                    src="assets/img/doctors/doctor-thumb-22.jpg"
                    alt="img"
                  />
                </span>
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath
                    className="border border-white"
                    src="assets/img/doctors/doctor-thumb-23.jpg"
                    alt="img"
                  />
                </span>
                <span className="avatar avatar-rounded">
                  <ImageWithBasePath
                    className="border border-white"
                    src="assets/img/doctors/doctor-thumb-24.jpg"
                    alt="img"
                  />
                </span>
              </div>
              <div className="count">4.9k</div>
              <p className="description">
                Customer experiences that speak for themselves
              </p>
            </div>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="review-right">
            <div className="section-header section-header-five">
              <div className="section-sub-title">
                {" "}
                <ImageWithBasePath
                  src="assets/img/icons/title-icon1.svg"
                  alt="icon"
                  className="img-fluid img-1"
                />
                CLIENT REVIEWS
              </div>
              <h2 className="section-title">What Our Patients Say About Us</h2>
            </div>
            <div className="slide-btn">
              <button type="button" className="slick-arrow testimonial-prev"  onClick={() => sliderRef.current?.slickPrev()}>
                <i className="isax isax-arrow-left" />
              </button>
              <button type="button" className="slick-arrow testimonial-next"  onClick={() => sliderRef.current?.slickNext()}>
                <i className="isax isax-arrow-right-1" />
              </button>
            </div>
          </div>
          <Slider ref={sliderRef} {...settings} className="testimonial-slider-five">
            {/* testimonial-Item 1 */}
            <div className="slide-item">
              <div className="testimonial-item-five">
                <div className="testimonial-content">
                  <ImageWithBasePath
                    src="assets/img/icons/quatation-icon.svg"
                    alt="quatation"
                    className="img-fluid img-1"
                  />
                  <p className="description">
                    Absolutely amazing with kids. She keeps my children calm and
                    comfortable during every visit. The office is bright, fun,
                    and welcoming, making dental care.
                  </p>
                </div>
                <div className="testimonial-author">
                  <div className="author">
                    <h3 className="custom-title author-name">Gregg Lewis</h3>
                    <p className="author-location">San Diego, CA</p>
                  </div>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
            {/* testimonial-Item 2 */}
            <div className="slide-item">
              <div className="testimonial-item-five">
                <div className="testimonial-content">
                  <ImageWithBasePath
                    src="assets/img/icons/quatation-icon.svg"
                    alt="quatation"
                    className="img-fluid img-1"
                  />
                  <p className="description">
                    Outstanding care combined with a warm, welcoming
                    environment. The team is highly knowledgeable patients,
                    making every visit a positive experience.
                  </p>
                </div>
                <div className="testimonial-author">
                  <div className="author">
                    <h3 className="custom-title author-name">Michael Smith</h3>
                    <p className="author-location">San Francisco, CA</p>
                  </div>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
            {/* testimonial-Item 3 */}
            <div className="slide-item">
              <div className="testimonial-item-five">
                <div className="testimonial-content">
                  <ImageWithBasePath
                    src="assets/img/icons/quatation-icon.svg"
                    alt="quatation"
                    className="img-fluid img-1"
                  />
                  <p className="description">
                    A caring team and a comforting atmosphere. They go above and
                    beyond to make sure every patient feels valued and well
                    cared for truly cares and makes every visit pleasant.
                  </p>
                </div>
                <div className="testimonial-author">
                  <div className="author">
                    <h3 className="custom-title author-name">
                      Stephanie Johnson
                    </h3>
                    <p className="author-location">Los Angeles, CA</p>
                  </div>
                  <div className="review">
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                    <i className="fa-solid fa-star" />
                  </div>
                </div>
              </div>
            </div>
          </Slider>
        </div>
      </div>
      {/*  end row */}
    </div>
    <ImageWithBasePath
      src="assets/img/bg/article-bg-1.png"
      alt="article-bg"
      className="element-1"
    />
    <div className="container">
      <Slider {...settings_slider} className="company-slider company-slider-five">
        <div className="slide-item">
          <ImageWithBasePath src="assets/img/company/company-five-1.svg" alt="img" />
        </div>
        <div className="slide-item">
          <ImageWithBasePath src="assets/img/company/company-five-2.svg" alt="img" />
        </div>
        <div className="slide-item">
          <ImageWithBasePath src="assets/img/company/company-five-3.svg" alt="img" />
        </div>
        <div className="slide-item">
          <ImageWithBasePath src="assets/img/company/company-five-4.svg" alt="img" />
        </div>
        <div className="slide-item">
          <ImageWithBasePath src="assets/img/company/company-five-5.svg" alt="img" />
        </div>
        <div className="slide-item">
          <ImageWithBasePath src="assets/img/company/company-five-6.svg" alt="img" />
        </div>
        <div className="slide-item">
          <ImageWithBasePath src="assets/img/company/company-five-4.svg" alt="img" />
        </div>
      </Slider>
    </div>
  </section>
  {/* End Reviews Section */}
</>

  )
}

export default ReviewsSection