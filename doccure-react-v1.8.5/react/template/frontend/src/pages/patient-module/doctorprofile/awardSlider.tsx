import ImageWithBasePath from "@/components/image-with-base-path";
import { useRef } from "react";
import Slider from "react-slick";

const AwardsSlider: React.FC = () => {
  const sliderRef = useRef<Slider | null>(null);
  const GAP = 12; // 12 + 12 = 24px gap between slides (same as Owl)

  const awards = [
    {
      title: "Award Name (2021)",
      text: "evidence based (Dietitians, Physiotherapist, Occupational therapist and Clinical)",
    },
    {
      title: "Award Name (2022)",
      text: "evidence based (Dietitians, Physiotherapist, Occupational therapist and Clinical)",
    },
    {
      title: "Award Name (2023)",
      text: "evidence based (Dietitians, Physiotherapist, Occupational therapist and Clinical)",
    },
    {
      title: "Award Name (2024)",
      text: "evidence based (Dietitians, Physiotherapist, Occupational therapist and Clinical)",
    },
    {
      title: "Award Name (2020)",
      text: "evidence based (Dietitians, Physiotherapist, Occupational therapist and Clinical)",
    },
  ];

  const settings = {
    infinite: false,
    speed: 2000,
    dots: false,
    arrows: false,
    swipeToSlide: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1400, settings: { slidesToShow: 2 } },
      { breakpoint: 1300, settings: { slidesToShow: 2 } },
      { breakpoint: 1000, settings: { slidesToShow: 2 } },
      { breakpoint: 768,  settings: { slidesToShow: 1 } },
      { breakpoint: 0,    settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="doc-information-details" id="awards">
      <div className="detail-title slider-nav d-flex justify-content-between align-items-center">
        <h4>Awards</h4>
      </div>

      <div className="awards-slider">
        <Slider ref={sliderRef} {...settings}>
          {awards.map((a, i) => (
            <div
              key={i}
              className="award-card"
              style={{ padding: `0 ${GAP}px` }} // <-- spacing in script
            >
              <div className="award-card-info me-3">
                <span>
                  <ImageWithBasePath src="assets/img/icons/bookmark-star.svg" alt="Img" />
                </span>
                <h5>{a.title}</h5>
                <p>{a.text}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default AwardsSlider;
