import ImageWithBasePath from "@/components/image-with-base-path"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TestimonialSection = () => {
     const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: true,
    autoplay: true,
    arrows: false,
    variableWidth: true,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          variableWidth: false,
          centerMode: false,
        },
      },
    ],
  };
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
      <Slider {...settings} className="testimonial-slider-four">
        <div className="slider-item">
          {/* Testimonial Item */}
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
                <ImageWithBasePath src="assets/img/icons/quote-icon-02.svg" alt="quote" />
              </div>
              <div className="testimonial-content">
                <p className="description">
                  Every visit feels personal — the doctors remember our child’s
                  history and genuinely care. The online booking remainder
                  system make it so convenient for busy parents like us.
                </p>
              </div>
              <div className="testimonial-author-info">
                <p className="author-name">Jessica Miller</p>
                <p className="author-location">Seattle, WA</p>
              </div>
            </div>
          </div>
          {/* Testimonial Item End */}
        </div>
        <div className="slider-item">
          {/* Testimonial Item */}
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
                <ImageWithBasePath src="assets/img/icons/quote-icon-02.svg" alt="quote" />
              </div>
              <div className="testimonial-content">
                <p className="description">
                  My daughter used to be scared of doctor visits, but Dr. Emily
                  made her feel completely at ease. She takes the time to
                  explain everything to parents &amp; gives practical advice.
                </p>
              </div>
              <div className="testimonial-author-info">
                <p className="author-name">Maria Lopez</p>
                <p className="author-location">Austin, TX</p>
              </div>
            </div>
          </div>
          {/* Testimonial Item End */}
        </div>
        <div className="slider-item">
          {/* Testimonial Item */}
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
                <ImageWithBasePath src="assets/img/icons/quote-icon-02.svg" alt="quote" />
              </div>
              <div className="testimonial-content">
                <p className="description">
                  We struggled for months with my son’s breathing issues until
                  we met Dr. Williams. She identified the problem right away and
                  set up a treatment plan that’s worked beautifully
                </p>
              </div>
              <div className="testimonial-author-info">
                <p className="author-name">Kevin Anderson</p>
                <p className="author-location">Chicago, IL</p>
              </div>
            </div>
          </div>
          {/* Testimonial Item End */}
        </div>
      </Slider>
    </div>
    <ImageWithBasePath
      src="assets/img/bg/testimonial-bg-01.png"
      alt="bg"
      className="testimonial-bg"
    />
  </section>
  {/* Testimonial Section End */}
</>

  )
}

export default TestimonialSection