import Slider from "react-slick";
import ImageWithBasePath from "@/components/image-with-base-path";

const InsurenceLogoSlider: React.FC = () => {
  const logos = [
    "assets/img/icons/insurence-logo-01.svg",
    "assets/img/icons/insurence-logo-02.svg",
    "assets/img/icons/insurence-logo-03.svg",
    "assets/img/icons/insurence-logo-04.svg",
    "assets/img/icons/insurence-logo-05.svg",
    "assets/img/icons/insurence-logo-06.svg",
    "assets/img/icons/insurence-logo-03.svg",
    "assets/img/icons/insurence-logo-04.svg",
  ];

  const settings = {
    infinite: false,
    speed: 2000,
    dots: false,
    arrows: false,
    swipeToSlide: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1300,
        settings: { slidesToShow: 5 },
      },
      {
        breakpoint: 1000,
        settings: { slidesToShow: 5 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 0,
        settings: { slidesToShow: 2 },
      },
    ],
  };

  return (
    <div className="insurence-logo-slider slick-wrapper">
      <Slider {...settings}>
        {logos.map((src, i) => (
          <div key={i} className="insurence-logo">
            <span>
              <ImageWithBasePath src={src} alt="Img" />
            </span>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default InsurenceLogoSlider;
