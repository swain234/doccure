import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import ImageWithBasePath from "@/components/image-with-base-path";
import { Link } from "react-router";

const TeamSliderNine = () => {

  const teamMembers = [
    {
      img: "assets/img/team/team-nine-1.jpg",
      exp: "4+ Years Experience",
      name: "Chloe Anderson",
      role: "Maternity Nurse",
    },
    {
      img: "assets/img/team/team-nine-2.jpg",
      exp: "6+ Years Experience",
      name: "Michael Adams",
      role: "Physiotherapy",
    },
    {
      img: "assets/img/team/team-nine-3.jpg",
      exp: "2+ Years Experience",
      name: "Grace Lewis",
      role: "Home Care Nurse",
    },
    {
      img: "assets/img/team/team-nine-4.jpg",
      exp: "1+ Years Experience",
      name: "Madison Wright",
      role: "Assisted Living Caregiver",
    },
    {
      img: "assets/img/team/team-nine-5.jpg",
      exp: "5+ Years Experience",
      name: "Aiden Roberts",
      role: "Oncology Nurse",
    },
    {
      img: "assets/img/team/team-nine-6.jpg",
      exp: "3+ Years Experience",
      name: "Matthew Clark",
      role: "Dementia Caregiver",
    },
  ];

  return (
    <div className="team-slider-wrapper">
      <Swiper
        modules={[Navigation]}
        speed={2000}
        loop={true}
        navigation={false} 
        breakpoints={{
          1400: { slidesPerView: 4 },
          1200: { slidesPerView: 4 },
          992: { slidesPerView: 3, centeredSlides: false },
          768: { slidesPerView: 2, centeredSlides: false },
          567: { slidesPerView: 2, centeredSlides: false },
        }}
        className="team-slider-nine"
      >
        {teamMembers.map((item, index) => (
          <SwiperSlide key={index} className="slide-item">
            <div className="team-item-nine wow fadeInUp" data-wow-duration="1s">
              <div className="team-overlay">
                <ImageWithBasePath src={item.img} alt="team" className="img-fluid img-one" />
                <span className="team-exp">{item.exp}</span>

                <div className="team-content">
                  <h3 className="custom-title">
                    <Link to="#">{item.name}</Link>
                  </h3>
                  <p className="team-name">{item.role}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TeamSliderNine;
