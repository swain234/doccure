import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";


const TeamSection = () => {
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
      {/* Team Scetion */}
      <section className="team-section-seven section">
        <div className="container">
          <div className="section-header section-header-seven text-center">
            <div className="section-sub-title">Our Expert Team</div>
            <h2 className="section-title">
              Explore the team cardiology <span>in their Success</span>
            </h2>
          </div>
          <div className="row g-4">
            {/* Doctor Item */}
            <div
              className="col-xl-3 col-md-6 d-flex wow fadeInUp"
              data-wow-delay="0.2s"
              data-wow-duration="1s"
            >
              <div className="team-item-seven flex-fill">
                <Link href={all_routes.doctorProfile1} className="team-img">
                  <ImageWithBasePath
                    src="assets/img/team/team-img-1.png"
                    alt="doctor"
                    className="img-fluid"
                  />
                </Link>
                <div className="team-content">
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorProfile1}>Dr. Karen Perez</Link>
                  </h3>
                  <p>Heart Care Consultant</p>
                </div>
              </div>
            </div>
            {/* Doctor Item End */}
            {/* Doctor Item */}
            <div
              className="col-xl-3 col-md-6 d-flex wow fadeInUp"
              data-wow-delay="0.2s"
              data-wow-duration="1s"
            >
              <div className="team-item-seven flex-fill">
                <Link href={all_routes.doctorProfile1} className="team-img">
                  <ImageWithBasePath
                    src="assets/img/team/team-img-2.png"
                    alt="doctor"
                    className="img-fluid"
                  />
                </Link>
                <div className="team-content">
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorProfile1}>Dr. Brenda Rey</Link>
                  </h3>
                  <p>Cardiac Care Specialist</p>
                </div>
              </div>
            </div>
            {/* Doctor Item End */}
            {/* Doctor Item */}
            <div
              className="col-xl-3 col-md-6 d-flex wow fadeInUp"
              data-wow-delay="0.2s"
              data-wow-duration="1s"
            >
              <div className="team-item-seven flex-fill">
                <Link href={all_routes.doctorProfile1} className="team-img">
                  <ImageWithBasePath
                    src="assets/img/team/team-img-4.png"
                    alt="doctor"
                    className="img-fluid"
                  />
                </Link>
                <div className="team-content">
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorProfile1}>Dr. Emily Chen</Link>
                  </h3>
                  <p>Lead Heart Specialist</p>
                </div>
              </div>
            </div>
            {/* Doctor Item End */}
            {/* Doctor Item */}
            <div
              className="col-xl-3 col-md-6 d-flex wow fadeInUp"
              data-wow-delay="0.2s"
              data-wow-duration="1s"
            >
              <div className="team-item-seven flex-fill">
                <Link href={all_routes.doctorProfile1} className="team-img">
                  <ImageWithBasePath
                    src="assets/img/team/team-img-3.png"
                    alt="doctor"
                    className="img-fluid"
                  />
                </Link>
                <div className="team-content">
                  <h3 className="custom-title">
                    <Link href={all_routes.doctorProfile1}>Dr. Liam Brook</Link>
                  </h3>
                  <p>Cardiac Surgeon</p>
                </div>
              </div>
            </div>
            {/* Doctor Item End */}
          </div>
          <Slider {...settings} className="partner-slider-seven section-top">
            <div className="partner-item-seven">
              <ImageWithBasePath
                src="assets/img/company/company-15.svg"
                alt="client logo"
              />
            </div>
            <div className="partner-item-seven">
              <ImageWithBasePath
                src="assets/img/company/company-16.svg"
                alt="client logo"
              />
            </div>
            <div className="partner-item-seven">
              <ImageWithBasePath
                src="assets/img/company/company-17.svg"
                alt="client logo"
              />
            </div>
            <div className="partner-item-seven">
              <ImageWithBasePath
                src="assets/img/company/company-18.svg"
                alt="client logo"
              />
            </div>
            <div className="partner-item-seven">
              <ImageWithBasePath
                src="assets/img/company/company-19.svg"
                alt="client logo"
              />
            </div>
            <div className="partner-item-seven">
              <ImageWithBasePath
                src="assets/img/company/company-20.svg"
                alt="client logo"
              />
            </div>
            <div className="partner-item-seven">
              <ImageWithBasePath
                src="assets/img/company/company-18.svg"
                alt="client logo"
              />
            </div>
          </Slider>
        </div>
      </section>
      {/* Team Section End */}
    </>
  );
};

export default TeamSection;
