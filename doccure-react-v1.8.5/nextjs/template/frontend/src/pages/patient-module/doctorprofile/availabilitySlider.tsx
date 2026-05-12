import Slider from "react-slick";

const AvailabilitySlotsSlider: React.FC = () => {
  const GAP = 12; // 12 + 12 = 24px space between slides

  const slots = [
    { date: "Wed Feb 2024", time: "01:00 - 02:00 PM" },
    { date: "Wed Feb 2024", time: "01:00 - 02:00 PM" },
    { date: "Wed Feb 2024", time: "01:00 - 02:00 PM" },
    { date: "Wed Feb 2024", time: "01:00 - 02:00 PM" },
    { date: "Wed Feb 2024", time: "01:00 - 02:00 PM" },
    { date: "Wed Feb 2024", time: "01:00 - 02:00 PM" },
    { date: "Wed Feb 2024", time: "01:00 - 02:00 PM" },
    { date: "Wed Feb 2024", time: "01:00 - 02:00 PM" },
  ];

  const settings = {
    infinite: false,
    speed: 2000,
    dots: false,
    arrows: false,
    slidesToShow: 5,
    slidesToScroll: 1,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1400, settings: { slidesToShow: 5 } },
      { breakpoint: 1300, settings: { slidesToShow: 5 } },
      { breakpoint: 1000, settings: { slidesToShow: 5 } },
      { breakpoint: 768,  settings: { slidesToShow: 3 } },
      { breakpoint: 0,    settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <div className="availability-slots-slider">
      <Slider {...settings}>
        {slots.map((slot, i) => (
          <div
            key={i}
            className="availability-date"
            style={{ padding: `0 ${GAP}px` }} // <-- space between slides (script-level)
          >
            <div className="book-date">
              <h6>{slot.date}</h6>
              <span>{slot.time}</span>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default AvailabilitySlotsSlider;
