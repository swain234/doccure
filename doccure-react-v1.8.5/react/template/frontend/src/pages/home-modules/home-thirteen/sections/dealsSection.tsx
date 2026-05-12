import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import ImageWithBasePath from "@/components/image-with-base-path";
import { Link } from "react-router";

const DealsSliderThirteen = () => {
  const deals = [
    {
      img: "assets/img/doctors/pills-img-1.png",
      title: "Azithromycin 500mg",
      description: "Antibiotic",
      price: 32,
      oldPrice: 36,
      count: "15 tablets",
      badge: { percent: "-20%", text: "Best Seller", icon: "isax-discount-circle" },
    },
    {
      img: "assets/img/doctors/pills-img-2.png",
      title: "Azithromycin 500mg",
      description: "Antibiotic",
      price: 32,
      oldPrice: 36,
      count: "15 tablets",
      badge: { percent: "-20%", text: "Trending", icon: "isax-crown-1" },
    },
    {
      img: "assets/img/doctors/pills-img-3.png",
      title: "Azithromycin 500mg",
      description: "Antibiotic",
      price: 32,
      oldPrice: 36,
      count: "15 tablets",
      badge: { percent: "-10%" },
    },
    {
      img: "assets/img/doctors/pills-img-4.png",
      title: "Azithromycin 500mg",
      description: "Antibiotic",
      price: 32,
      oldPrice: 36,
      count: "15 tablets",
      badge: { percent: "-25%" },
    },
    {
      img: "assets/img/doctors/pills-img-4.png",
      title: "Azithromycin 500mg",
      description: "Antibiotic",
      price: 32,
      oldPrice: 36,
      count: "15 tablets",
      badge: { percent: "-30%" },
    },
    {
      img: "assets/img/doctors/pills-img-3.png",
      title: "Azithromycin 500mg",
      description: "Antibiotic",
      price: 32,
      oldPrice: 36,
      count: "15 tablets",
      badge: { percent: "-10%", text: "Best Seller", icon: "isax-discount-circle" },
    },
  ];

  return (
    <section className="deals-section-thirteen section">
      <div className="container">
        <div className="section-header section-header-thirteen wow fadeInUp" data-wow-duration="1s">
          <h2 className="section-title">Today’s Best Deals for You</h2>
          <Link to="#" className="btn theme-12-btn">
            View All<i className="isax isax-arrow-right-1 ms-2"></i>
          </Link>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation={{ prevEl: ".services-prev", nextEl: ".services-next" }}
        slidesPerView={4}
        loop={true}
        speed={2000}
        breakpoints={{
          1400: { slidesPerView: 3 },
          1200: { slidesPerView: 3 },
          992: { slidesPerView: 3 },
          768: { slidesPerView: 2 },
          576: { slidesPerView: 2 },
        }}
      >
        {deals.map((deal, idx) => (
          <SwiperSlide key={idx}>
            <div className="deals-item-thirteen">
              <div className="delas-overlay">
                <ImageWithBasePath src={deal.img} alt="deals" className="img-fluid img-1" />
                <div className="delas-badge">
                  <div className="d-flex align-items-center gap-2">
                    <span className="percent">{deal.badge.percent}</span>
                    {deal.badge.text && (
                      <span className="text">
                        <i className={`isax ${deal.badge.icon} me-1`}></i>
                        {deal.badge.text}
                      </span>
                    )}
                  </div>
                  <button className="favorite">
                    <i className="isax isax-heart"></i>
                  </button>
                </div>
              </div>
              <div className="deals-content">
                <div className="title">
                  <h3 className="custom-title">
                    <Link to="#">{deal.title}</Link>
                  </h3>
                  <p className="description">{deal.description}</p>
                </div>
                <div className="price-item">
                  <h4 className="count-price">
                    ${deal.price}
                    <span>${deal.oldPrice}</span>
                  </h4>
                  <span className="count">{deal.count}</span>
                </div>
              </div>
              <div className="deals-footer">
                <Link to="#" className="btn theme-12-btn">
                  <i className="isax isax-shopping-cart ms-2"></i>Add to Cart
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default DealsSliderThirteen;
