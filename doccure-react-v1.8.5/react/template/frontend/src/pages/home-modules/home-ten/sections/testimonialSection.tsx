import ImageWithBasePath from "@/components/image-with-base-path"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TestimonialSection = () => {
    const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    vertical: true,
    verticalSwiping: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          vertical: false,
          verticalSwiping: false,
        },
      },
    ],
  };

  return (
   <>
  {/* Testimonial Section */}
  <section className="testimonial-section-ten section">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-lg-7">
          <div
            className="section-header section-header-ten wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="section-sub-title">
              <span className="sec-circle" aria-hidden="true" />
              Why Choose Us
            </div>
            <h2 className="section-title">Stories of Hope &amp; Happiness</h2>
          </div>
          <div className="testimonial-image-ten">
            <ImageWithBasePath
              src="assets/img/reviews/testimonial-02.jpg"
              alt="reviews"
              className="img-fluid"
            />
          </div>
        </div>
        <div className="col-lg-5">
          <Slider {...settings} className="testimonial-slider-ten">
            <div className="slider-item">
              {/* Testimonial Item */}
              <div className="testimonial-item-ten">
                <div className="testimonials-info">
                  <div className="quote-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/quote-icon-04.svg"
                      alt="quote"
                      className="img-fluid"
                    />
                  </div>
                  <div className="rating">
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled" />
                  </div>
                  <div className="testimonial-content">
                    <p>
                      After a long journey filled with doubts, the team stood by
                      us with unwavering kindness and clarity. Their dedication
                      gave us strength, and today we’re blessed.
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
                    </div>
                  </div>
                </div>
              </div>
              {/* Testimonial Item End */}
            </div>
            <div className="slider-item">
              {/* Testimonial Item */}
              <div className="testimonial-item-ten">
                <div className="testimonials-info">
                  <div className="quote-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/quote-icon-04.svg"
                      alt="quote"
                      className="img-fluid"
                    />
                  </div>
                  <div className="rating">
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled" />
                  </div>
                  <div className="testimonial-content">
                    <h3 className="custom-title">A Dream Finally Fulfilled</h3>
                    <p>
                      After years of uncertainty, the team guided us with
                      patience and compassion. Their support made all the
                      difference, and today we’re holding our little miracle.
                    </p>
                  </div>
                  <div className="testimonial-author-info">
                    <div className="testimonial-author-img">
                      <ImageWithBasePath
                        src="assets/img/patients/patient23.jpg"
                        className="rounded-circle"
                        alt="patient"
                      />
                    </div>
                    <div>
                      <p className="author-name">Elizabeth Clifford</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Testimonial Item End */}
            </div>
            <div className="slider-item">
              {/* Testimonial Item */}
              <div className="testimonial-item-ten">
                <div className="testimonials-info">
                  <div className="quote-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/quote-icon-04.svg"
                      alt="quote"
                      className="img-fluid"
                    />
                  </div>
                  <div className="rating">
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled" />
                  </div>
                  <div className="testimonial-content">
                    <h3 className="custom-title">We finally feel complete</h3>
                    <p>
                      We walked in with worries, but their guidance replaced our
                      fears with hope. Thanks to their constant support and
                      gentle care, our miracle is now a beautiful reality.
                    </p>
                  </div>
                  <div className="testimonial-author-info">
                    <div className="testimonial-author-img">
                      <ImageWithBasePath
                        src="assets/img/patients/patient25.jpg"
                        className="rounded-circle"
                        alt="patient"
                      />
                    </div>
                    <div>
                      <p className="author-name">Catherine Moss</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Testimonial Item End */}
            </div>
            <div className="slider-item">
              {/* Testimonial Item */}
              <div className="testimonial-item-ten">
                <div className="testimonials-info">
                  <div className="quote-icon">
                    <ImageWithBasePath
                      src="assets/img/icons/quote-icon-04.svg"
                      alt="quote"
                      className="img-fluid"
                    />
                  </div>
                  <div className="rating">
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled me-1" />
                    <i className="fa-solid fa-star filled" />
                  </div>
                  <div className="testimonial-content">
                    <p>
                      After a long journey filled with doubts, the team stood by
                      us with unwavering kindness and clarity. Their dedication
                      gave us strength, and today we’re blessed.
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
                    </div>
                  </div>
                </div>
              </div>
              {/* Testimonial Item End */}
            </div>
          </Slider>
        </div>
      </div>
    </div>
    <ImageWithBasePath
      src="assets/img/bg/testimonial-bg-03.png"
      alt="bg"
      className="testimonial-bg-01"
    />
    <ImageWithBasePath
      src="assets/img/bg/testimonial-bg-04.png"
      alt="bg"
      className="testimonial-bg-02"
    />
    <ImageWithBasePath
      src="assets/img/bg/testimonial-bg-05.png"
      alt="bg"
      className="testimonial-bg-02"
    />
  </section>
  {/* Testimonial Section End */}
</>

  )
}

export default TestimonialSection