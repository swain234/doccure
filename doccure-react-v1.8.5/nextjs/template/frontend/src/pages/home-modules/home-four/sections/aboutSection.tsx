"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link";



const AboutSection = () => {
  return (
   <>
  {/* About Section */}
  <section className="about-section-four section">
    <div className="container">
      <div className="row align-items-center">
        {/* About Image */}
        <div className="col-lg-6">
          <div className="about-img-four">
            <div className="about-img-01">
              <ImageWithBasePath
                src="assets/img/about/about-01.jpg"
                className="img-fluid"
                alt="about"
              />
            </div>
            <div className="about-img-02">
              <ImageWithBasePath
                src="assets/img/about/about-02.jpg"
                className="img-fluid"
                alt="about"
              />
            </div>
            <h2>
              <span>12+</span> YEARS OF EXPERIENCE
            </h2>
          </div>
        </div>
        {/* About Image End */}
        {/* About Content */}
        <div className="col-lg-6">
          <div className="about-content-four">
            <div className="section-header section-header-four section-white">
              <div className="section-sub-title">About Us</div>
              <h2 className="section-title">
                We Understand That Each Child Is Unique &amp; Their{" "}
                <span className="text-secondary">Health Journey.</span>
              </h2>
              <p>
                We believe that every child deserves personalized,
                compassionate, and expert medical care. Our mission is to
                support your child’s growth, health, and happiness.
              </p>
            </div>
            <div
              className="mission-item-four wow fadeInUp"
              data-wow-delay="0.2s"
              data-wow-duration="1s"
            >
              <div className="mission-icon">
                <ImageWithBasePath
                  src="assets/img/icons/mission-01.svg"
                  alt="mission"
                  className="img-fluid"
                />
              </div>
              <div>
                <h3 className="custom-title">Our Mission</h3>
                <p>
                  To nurture healthy, happy, and confident children by combining
                  medical excellence with empathy and understanding.
                </p>
              </div>
              <ImageWithBasePath
                src="assets/img/bg/mission-bg.png"
                alt="bg"
                className="mission-bg"
              />
            </div>
            <div className="row g-3">
              <div className="col-md-6">
                <ul className="about-list">
                  <li>Transparent Communication</li>
                  <li>Child-friendly environment for visits</li>
                </ul>
              </div>
              <div className="col-md-6">
                <ul className="about-list">
                  <li>Compassionate care for childrens</li>
                  <li>Easy online and in-person consultation</li>
                </ul>
              </div>
            </div>
            <Link href={all_routes.aboutUs} className="btn btn-white">
              More About Us
              <i className="isax isax-arrow-right-1 ms-2" />
            </Link>
          </div>
        </div>
        {/* About Content End */}
      </div>
    </div>
    <ImageWithBasePath src="assets/img/bg/about-bg-01.png" alt="bg" className="about-bg-01" />
    <ImageWithBasePath src="assets/img/bg/about-bg-02.png" alt="bg" className="about-bg-02" />
    <ImageWithBasePath src="assets/img/bg/about-bg-03.png" alt="bg" className="about-bg-03" />
  </section>
  {/* About Section End */}
</>

  )
}

export default AboutSection