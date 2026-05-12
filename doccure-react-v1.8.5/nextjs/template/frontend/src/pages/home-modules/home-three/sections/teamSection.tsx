import ImageWithBasePath from "@/components/image-with-base-path"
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
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
   <>
  {/* Team Section */}
  <section className="team-section-three section">
    <div className="container">
      <div
        className="section-header section-header-three text-center aos"
        data-aos="fade-up"
      >
        <div className="title">
          <i className="fa-solid fa-circle" />
          Team Members
        </div>
        <h2 className="section-title"> Meet Our Expert Team </h2>
        <p className="subtitle">
          Highly qualified, experienced dental professionals dedicated to your
          care
        </p>
      </div>
      {/* start row */}
      <div className="row justify-content-center g-4">
        {/* Item 1 */}
        <div className="col-xl-3 col-lg-4 col-sm-6">
          <div className="team-item-three">
            <div className="team-overley">
              <ImageWithBasePath
                src="assets/img/team/team-img-1.png"
                alt="team-img-1"
                className="img-fluid img-1"
              />
              <p className="date">08 Years Experience</p>
              <Link href="#" className="icons">
                <i className="isax isax-arrow-up-34" />
              </Link>
            </div>
            <div className="team-details">
              <h3 className="custom-title author-name">
                <Link href="#">Dr. Sophia Nguyen</Link>
              </h3>
              <p className="author-dest">Pediatric Dentistry</p>
            </div>
          </div>
        </div>
        {/* Item 2 */}
        <div className="col-xl-3 col-lg-4 col-sm-6">
          <div className="team-item-three">
            <div className="team-overley">
              <ImageWithBasePath
                src="assets/img/team/team-img-2.png"
                alt="team-img-1"
                className="img-fluid img-1"
              />
              <p className="date">12 Years Experience</p>
              <Link href="#" className="icons">
                <i className="isax isax-arrow-up-34" />
              </Link>
            </div>
            <div className="team-details">
              <h3 className="custom-title author-name">
                <Link href="#">Dr. Lucas Evans</Link>
              </h3>
              <p className="author-dest">General Dentistry</p>
            </div>
          </div>
        </div>
        {/* Item 3 */}
        <div className="col-xl-3 col-lg-4 col-sm-6">
          <div className="team-item-three">
            <div className="team-overley">
              <ImageWithBasePath
                src="assets/img/team/team-img-3.png"
                alt="team-img-1"
                className="img-fluid img-1"
              />
              <p className="date">05 Years Experience</p>
              <Link href="#" className="icons">
                <i className="isax isax-arrow-up-34" />
              </Link>
            </div>
            <div className="team-details">
              <h3 className="custom-title author-name">
                <Link href="#">Dr. Ethan Brown</Link>
              </h3>
              <p className="author-dest">Braces &amp; Aligners Specialist</p>
            </div>
          </div>
        </div>
        {/* Item 4 */}
        <div className="col-xl-3 col-lg-4 col-sm-6">
          <div className="team-item-three">
            <div className="team-overley">
              <ImageWithBasePath
                src="assets/img/team/team-img-4.png"
                alt="team-img-1"
                className="img-fluid img-1"
              />
              <p className="date">15 Years Experience</p>
              <Link href="#" className="icons">
                <i className="isax isax-arrow-up-34" />
              </Link>
            </div>
            <div className="team-details">
              <h3 className="custom-title author-name">
                <Link href="#">Dr. Emily Carter</Link>
              </h3>
              <p className="author-dest">Dental Implants</p>
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
      {/* Hospital Section */}
      <div className="partner-item-three">
        {/* start row */}
        <div className="row align-items-center justify-content-center justify-content-xxl-start g-4">
          <div className="col-xl-4">
            <h4 className="title">
              Worked with World's{" "}
              <span className="d-block">Famous Hospitals &amp; Doctors</span>
            </h4>
          </div>
          <div className="col-xl-8">
            <Slider {...settings} className="hospital-img hospital-slider-four">
              <div className="slide-item">
                <ImageWithBasePath
                  src="assets/img/hospital/hospital-img-1.png"
                  alt="hospital-img-1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="slide-item">
                <ImageWithBasePath
                  src="assets/img/hospital/hospital-img-2.png"
                  alt="hospital-img-1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="slide-item">
                <ImageWithBasePath
                  src="assets/img/hospital/hospital-img-3.png"
                  alt="hospital-img-1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="slide-item">
                <ImageWithBasePath
                  src="assets/img/hospital/hospital-img-4.png"
                  alt="hospital-img-1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="slide-item">
                <ImageWithBasePath
                  src="assets/img/hospital/hospital-img-5.png"
                  alt="hospital-img-1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="slide-item">
                <ImageWithBasePath
                  src="assets/img/hospital/hospital-img-6.png"
                  alt="hospital-img-1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="slide-item">
                <ImageWithBasePath
                  src="assets/img/hospital/hospital-img-3.png"
                  alt="hospital-img-1"
                  className="img-fluid img-1"
                />
              </div>
            </Slider>
          </div>
        </div>
        {/* end row */}
      </div>
      {/* /Hospital Section */}
    </div>
    <ImageWithBasePath
      src="assets/img/icons/service-element-1.svg"
      alt="service-element-1"
      className="img-fluid element-1"
    />
  </section>
  {/* /Team Choose Section */}
</>

  )
}

export default TeamSection