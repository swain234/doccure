"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const PartnersSection = () => {
     const settings = {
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
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
  {/* Partners Section */}
  <section className="partner-section-four section pt-0">
    <div className="container">
      <Slider {...settings} className="partner-slider-four">
        <div className="partner-item-four">
          <ImageWithBasePath src="assets/img/hospital/hospital-img-1.png" alt="client logo" />
        </div>
        <div className="partner-item-four">
          <ImageWithBasePath src="assets/img/hospital/hospital-img-2.png" alt="client logo" />
        </div>
        <div className="partner-item-four">
          <ImageWithBasePath src="assets/img/hospital/hospital-img-3.png" alt="client logo" />
        </div>
        <div className="partner-item-four">
          <ImageWithBasePath src="assets/img/hospital/hospital-img-4.png" alt="client logo" />
        </div>
        <div className="partner-item-four">
          <ImageWithBasePath src="assets/img/hospital/hospital-img-5.png" alt="client logo" />
        </div>
        <div className="partner-item-four">
          <ImageWithBasePath src="assets/img/hospital/hospital-img-6.png" alt="client logo" />
        </div>
        <div className="partner-item-four">
          <ImageWithBasePath src="assets/img/hospital/hospital-img-2.png" alt="client logo" />
        </div>
      </Slider>
    </div>
  </section>
  {/* Partners Section End */}
</>

  )
}

export default PartnersSection