import ImageWithBasePath from "@/components/image-with-base-path";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const PartnerSection = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
    responsive: [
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
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      {/* Partner Section */}
      <section className="partner-section-ten">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <div className="section-header">
                <h2 className="sub-title">Trusted &amp; Recognized By</h2>
              </div>
              <Slider {...settings} className="partner-slider-ten">
                <div className="partner-item-ten">
                  <ImageWithBasePath
                    src="assets/img/company/company-21.svg"
                    alt="client logo"
                  />
                </div>
                <div className="partner-item-ten">
                  <ImageWithBasePath
                    src="assets/img/company/company-22.svg"
                    alt="client logo"
                  />
                </div>
                <div className="partner-item-ten">
                  <ImageWithBasePath
                    src="assets/img/company/company-23.svg"
                    alt="client logo"
                  />
                </div>
                <div className="partner-item-ten">
                  <ImageWithBasePath
                    src="assets/img/company/company-24.svg"
                    alt="client logo"
                  />
                </div>
                <div className="partner-item-ten">
                  <ImageWithBasePath
                    src="assets/img/company/company-25.svg"
                    alt="client logo"
                  />
                </div>
                <div className="partner-item-ten">
                  <ImageWithBasePath
                    src="assets/img/company/company-23.svg"
                    alt="client logo"
                  />
                </div>
              </Slider>
            </div>
          </div>
        </div>
      </section>
      {/* Partner Section End */}
    </>
  );
};

export default PartnerSection;
