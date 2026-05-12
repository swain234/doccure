import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import ImageWithBasePath from "@/components/image-with-base-path";
import { Link } from "react-router";

const TeamSliderTwelve = () => {

  const swiperRef = useRef<any>(null);

  const slides = [
    { img: "assets/img/team/team-lab-1.png", name: "Diana Williams", role: "Venipuncturist" },
    { img: "assets/img/team/team-lab-2.png", name: "Andrew Iniesta", role: "Venipuncturist" },
    { img: "assets/img/team/team-lab-3.png", name: "George Pearson", role: "Phlebotomist" },
    { img: "assets/img/team/team-lab-4.png", name: "Jannie Morales", role: "Microbiologist" },
    { img: "assets/img/team/team-lab-5.png", name: "Paul Miller", role: "Technician" },
    { img: "assets/img/team/team-lab-3.png", name: "Mark Bowman", role: "Technician" },
    { img: "assets/img/team/team-lab-4.png", name: "Jannie Morales", role: "Microbiologist" },
    { img: "assets/img/team/team-lab-2.png", name: "Andrew Iniesta", role: "Venipuncturist" },
  ];

  return (
    <div className="team-slider-twelve-wrapper">

      <Swiper
        modules={[Navigation]}
        onSwiper={(swiper) => (swiperRef.current = swiper)}

        loop={true}
        speed={2000}

        observer={true}
        observeParents={true}

        slidesPerView={4}

        breakpoints={{
          1400: { slidesPerView: 4, centeredSlides: false },
          1200: { slidesPerView: 4, centeredSlides: false },
          992:  { slidesPerView: 3, centeredSlides: false },
          768:  { slidesPerView: 2, centeredSlides: false },
          567:  { slidesPerView: 2, centeredSlides: false },
        }}

        className="team-slider-twelve-swiper"
      >
        {slides.map((s, i) => (
          <SwiperSlide key={i}>
            <div className="slide-item">
              <div className="team-item-twelve">
                <div className="team-overlay">
                  <ImageWithBasePath
                    src={s.img}
                    alt="team"
                    className="img-fluid img-one"
                  />
                </div>

                <div className="team-content">
                  <h3 className="custom-title">
                    <Link to="#">{s.name}</Link>
                  </h3>
                  <p className="team-name">{s.role}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TeamSliderTwelve;
