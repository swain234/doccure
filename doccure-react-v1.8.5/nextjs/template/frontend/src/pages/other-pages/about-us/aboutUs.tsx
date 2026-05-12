import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";

const AboutUsComponents = () => {
     const settings = {
    dots: false,
    autoplay: false,
    infinite: true,
    speed: 2000,
    variableWidth: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    swipeToSlide: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <div className="row align-items-center inner-banner">
            <div className="col-md-12 col-12 text-center">
              <nav aria-label="breadcrumb" className="page-breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.home}>
                      <i className="isax isax-home-15" />
                    </Link>
                  </li>
                  <li className="breadcrumb-item active">About Us</li>
                </ol>
                <h2 className="breadcrumb-title">About Us</h2>
              </nav>
            </div>
          </div>
        </div>
        <div className="breadcrumb-bg">
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-bg-01.png"
            alt="img"
            className="breadcrumb-bg-01"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-bg-02.png"
            alt="img"
            className="breadcrumb-bg-02"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-icon.png"
            alt="img"
            className="breadcrumb-bg-03"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-icon.png"
            alt="img"
            className="breadcrumb-bg-04"
          />
        </div>
      </div>
      {/* /Breadcrumb */}
      {/* About Us */}
      <section className="about-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="about-img-info">
                <div className="row">
                  <div className="col-md-6">
                    <div className="about-inner-img">
                      <div className="about-img">
                        <ImageWithBasePath
                          src="assets/img/about-img1.jpg"
                          className="img-fluid"
                          alt="about-image"
                        />
                      </div>
                      <div className="about-img">
                        <ImageWithBasePath
                          src="assets/img/about-img2.jpg"
                          className="img-fluid"
                          alt="about-image"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="about-inner-img">
                      <div className="about-box">
                        <h4>Over 25+ Years Experience</h4>
                      </div>
                      <div className="about-img">
                        <ImageWithBasePath
                          src="assets/img/about-img3.jpg"
                          className="img-fluid"
                          alt="about-image"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="section-inner-header about-inner-header">
                <h6>About Our Company</h6>
                <h2>
                  We Are Always Ensure Best Medical Treatment For Your Health
                </h2>
              </div>
              <div className="about-content">
                <div className="about-content-details">
                  <p>
                    At Doccure, we understand the importance of accessible and
                    convenient healthcare. Our mission is to simplify the
                    process of finding and booking appointments with qualified
                    healthcare professionals, ensuring that you receive the care
                    you need when you need it.
                  </p>
                  <p>
                    We envision a world where healthcare is easily accessible to
                    everyone. Whether you're seeking routine check-ups,
                    specialized consultations, or emergency care, we strive to
                    connect you with the right medical professionals
                    effortlessly.
                  </p>
                </div>
                <div className="about-contact">
                  <div className="about-contact-icon">
                    <span>
                      <i className="isax isax-call-calling5" />
                    </span>
                  </div>
                  <div className="about-contact-text">
                    <p>Need Emergency?</p>
                    <h4>+1 315 369 5943</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /About Us */}
      {/* Why Choose Us */}
      <section className="why-choose-section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-inner-header text-center">
                <h2>Why Choose Us</h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card why-choose-card w-100">
                <div className="card-body">
                  <div className="why-choose-icon">
                    <span>
                      <ImageWithBasePath
                        src="assets/img/icons/choose-01.svg"
                        alt="choose-image"
                      />
                    </span>
                  </div>
                  <div className="why-choose-content">
                    <h4>Qualified Staff of Doctors</h4>
                    <p>
                      Our platform exclusively partners with highly qualified
                      doctors who bring expertise &amp; commitment to delivering
                      top-notch healthcare.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card why-choose-card w-100">
                <div className="card-body">
                  <div className="why-choose-icon">
                    <span>
                      <ImageWithBasePath
                        src="assets/img/icons/choose-02.svg"
                        alt="choose-image"
                      />
                    </span>
                  </div>
                  <div className="why-choose-content">
                    <h4>24 Hours Service</h4>
                    <p>
                      Experience the healthcare access with our 24/7 service.
                      Whether it's day or night, you can find &amp; book
                      appointments.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card why-choose-card w-100">
                <div className="card-body">
                  <div className="why-choose-icon">
                    <span>
                      <ImageWithBasePath
                        src="assets/img/icons/choose-03.svg"
                        alt="choose-image"
                      />
                    </span>
                  </div>
                  <div className="why-choose-content">
                    <h4>Quality Lab Services</h4>
                    <p>
                      Partnering with accredited labs, your health is our
                      priority, and our quality lab services reflect our
                      dedication to excellence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card why-choose-card w-100">
                <div className="card-body">
                  <div className="why-choose-icon">
                    <span>
                      <ImageWithBasePath
                        src="assets/img/icons/choose-04.svg"
                        alt="choose-image"
                      />
                    </span>
                  </div>
                  <div className="why-choose-content">
                    <h4>Free Consultations</h4>
                    <p>
                      Your well-being is important, and our commitment to
                      providing accessible care begins with a free initial
                      consultation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /Why Choose Us */}
      {/* Way Section */}
      <section className="way-section">
        <div className="container">
          <div className="way-bg">
            <div className="way-shapes-img">
              <div className="way-shapes-left">
                <ImageWithBasePath
                  src="assets/img/shape-06.png"
                  alt="shape-image"
                />
              </div>
              <div className="way-shapes-right">
                <ImageWithBasePath
                  src="assets/img/shape-07.png"
                  alt="shape-image"
                />
              </div>
            </div>
            <div className="row align-items-end">
              <div className="col-lg-7 col-md-12">
                <div className="section-inner-header way-inner-header mb-0">
                  <h2>Be on Your Way to Feeling Better with the Doccure</h2>
                  <p>
                    Be on your way to feeling better as we prioritize your
                    health journey with personalized and accessible services.
                  </p>
                  <Link href={all_routes.contactUs} className="btn btn-primary">
                    Contact With Us
                  </Link>
                </div>
              </div>
              <div className="col-lg-5 col-md-12">
                <div className="way-img">
                  <ImageWithBasePath
                    src="assets/img/way-img.png"
                    className="img-fluid"
                    alt="doctor-way-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /Way Choose Us */}
      {/* Doctors Section */}
      <section className="doctors-section professional-section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-inner-header text-center">
                <h2>Best Doctors</h2>
              </div>
            </div>
          </div>
          <div className="row">
            {/* Doctor Item */}
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="doctor-profile-widget doc-item w-100">
                <div className="doc-pro-img">
                  <Link href={all_routes.doctorProfile1}>
                    <div className="doctor-profile-img">
                      <ImageWithBasePath
                        src="assets/img/doctors/doctor-03.jpg"
                        className="img-fluid"
                        alt="Ruby Perrin"
                      />
                    </div>
                  </Link>
                  <div className="doctor-amount">
                    <span>$200</span>
                  </div>
                </div>
                <div className="doc-content">
                  <div className="doc-pro-info">
                    <div className="doc-pro-name">
                      <Link href={all_routes.doctorProfile1}>
                        Dr. Ruby Perrin
                      </Link>
                      <p>Cardiology</p>
                    </div>
                    <div className="reviews-ratings">
                      <p>
                        <span>
                          <i className="fas fa-star" /> 4.5
                        </span>{" "}
                        (35)
                      </p>
                    </div>
                  </div>
                  <div className="doc-pro-location">
                    <p>
                      <i className="isax isax-location" />
                      Newyork, USA
                    </p>
                    <span className="badge badge-success doc-badge">
                      <i className="fa-solid fa-circle" />
                      Available
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* /Doctor Item */}
            {/* Doctor Item */}
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="doctor-profile-widget doc-item w-100">
                <div className="doc-pro-img">
                  <Link href={all_routes.doctorProfile1}>
                    <div className="doctor-profile-img">
                      <ImageWithBasePath
                        src="assets/img/doctors/doctor-04.jpg"
                        className="img-fluid"
                        alt="Darren Elder"
                      />
                    </div>
                  </Link>
                  <div className="doctor-amount">
                    <span>$360</span>
                  </div>
                </div>
                <div className="doc-content">
                  <div className="doc-pro-info">
                    <div className="doc-pro-name">
                      <Link href={all_routes.doctorProfile1}>
                        Dr. Darren Elder
                      </Link>
                      <p>Neurology</p>
                    </div>
                    <div className="reviews-ratings">
                      <p>
                        <span>
                          <i className="fas fa-star" /> 4.0
                        </span>{" "}
                        (20)
                      </p>
                    </div>
                  </div>
                  <div className="doc-pro-location">
                    <p>
                      <i className="isax isax-location" />
                      Florida, USA
                    </p>
                    <span className="badge badge-success doc-badge">
                      <i className="fa-solid fa-circle" />
                      Available
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* /Doctor Item */}
            {/* Doctor Item */}
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="doctor-profile-widget doc-item w-100">
                <div className="doc-pro-img">
                  <Link href={all_routes.doctorProfile1}>
                    <div className="doctor-profile-img">
                      <ImageWithBasePath
                        src="assets/img/doctors/doctor-05.jpg"
                        className="img-fluid"
                        alt="Sofia Brient"
                      />
                    </div>
                  </Link>
                  <div className="doctor-amount">
                    <span>$450</span>
                  </div>
                </div>
                <div className="doc-content">
                  <div className="doc-pro-info">
                    <div className="doc-pro-name">
                      <Link href={all_routes.doctorProfile1}>
                        Dr. Sofia Brient
                      </Link>
                      <p>Urology</p>
                    </div>
                    <div className="reviews-ratings">
                      <p>
                        <span>
                          <i className="fas fa-star" /> 4.5
                        </span>{" "}
                        (30)
                      </p>
                    </div>
                  </div>
                  <div className="doc-pro-location">
                    <p>
                      <i className="isax isax-location" />
                      Georgia, USA
                    </p>
                    <span className="badge badge-danger doc-badge">
                      <i className="fa-solid fa-circle" />
                      Unavailable
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* /Doctor Item */}
            {/* Doctor Item */}
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="doctor-profile-widget doc-item w-100">
                <div className="doc-pro-img">
                  <Link href={all_routes.doctorProfile1}>
                    <div className="doctor-profile-img">
                      <ImageWithBasePath
                        src="assets/img/doctors/doctor-02.jpg"
                        className="img-fluid"
                        alt="Paul Richard"
                      />
                    </div>
                  </Link>
                  <div className="doctor-amount">
                    <span>$570</span>
                  </div>
                </div>
                <div className="doc-content">
                  <div className="doc-pro-info">
                    <div className="doc-pro-name">
                      <Link href={all_routes.doctorProfile1}>
                        Dr. Paul Richard
                      </Link>
                      <p>Orthopedic</p>
                    </div>
                    <div className="reviews-ratings">
                      <p>
                        <span>
                          <i className="fas fa-star" /> 4.3
                        </span>{" "}
                        (45)
                      </p>
                    </div>
                  </div>
                  <div className="doc-pro-location">
                    <p>
                      <i className="isax isax-location" />
                      Michigan, USA
                    </p>
                    <span className="badge badge-success doc-badge">
                      <i className="fa-solid fa-circle" />
                      Available
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* /Doctor Item */}
          </div>
        </div>
      </section>
      {/* /Doctors Section */}
      {/* Testimonial Section */}
      <section className="testimonial-section">
        <div className="testimonial-shape-img">
          <div className="testimonial-shape-left">
            <ImageWithBasePath
              src="assets/img/shape-04.png"
              alt="shape-image"
            />
          </div>
          <div className="testimonial-shape-right">
            <ImageWithBasePath
              src="assets/img/shape-05.png"
              alt="shape-image"
            />
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <Slider {...settings} className="testimonial-slider slick">
                <div className="testimonial-grid">
                  <div className="testimonial-info">
                    <div className="testimonial-img">
                      <ImageWithBasePath
                        src="assets/img/clients/client-01.jpg"
                        className="img-fluid"
                        alt="client-image"
                      />
                    </div>
                    <div className="testimonial-content">
                      <div className="section-inner-header testimonial-header">
                        <h6>Testimonials</h6>
                        <h2>What Our Client Says</h2>
                      </div>
                      <div className="testimonial-details">
                        <p>
                          Doccure exceeded my expectations in healthcare. The
                          seamless booking process, coupled with the expertise
                          of the doctors, made my experience exceptional. Their
                          commitment to quality care and convenience truly sets
                          them apart. I highly recommend Doccure for anyone
                          seeking reliable and accessible healthcare services..
                        </p>
                        <h6>
                          <span>John Doe</span> New York
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-grid">
                  <div className="testimonial-info">
                    <div className="testimonial-img">
                      <ImageWithBasePath
                        src="assets/img/clients/client-02.jpg"
                        className="img-fluid"
                        alt="client-image"
                      />
                    </div>
                    <div className="testimonial-content">
                      <div className="section-inner-header testimonial-header">
                        <h6>Testimonials</h6>
                        <h2>What Our Client Says</h2>
                      </div>
                      <div className="testimonial-details">
                        <p>
                          Doccure exceeded my expectations in healthcare. The
                          seamless booking process, coupled with the expertise
                          of the doctors, made my experience exceptional. Their
                          commitment to quality care and convenience truly sets
                          them apart. I highly recommend Doccure for anyone
                          seeking reliable and accessible healthcare services..
                        </p>
                        <h6>
                          <span>Amanda Warren</span> Florida
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-grid">
                  <div className="testimonial-info">
                    <div className="testimonial-img">
                      <ImageWithBasePath
                        src="assets/img/clients/client-03.jpg"
                        className="img-fluid"
                        alt="client-image"
                      />
                    </div>
                    <div className="testimonial-content">
                      <div className="section-inner-header testimonial-header">
                        <h6>Testimonials</h6>
                        <h2>What Our Client Says</h2>
                      </div>
                      <div className="testimonial-details">
                        <p>
                          Doccure exceeded my expectations in healthcare. The
                          seamless booking process, coupled with the expertise
                          of the doctors, made my experience exceptional. Their
                          commitment to quality care and convenience truly sets
                          them apart. I highly recommend Doccure for anyone
                          seeking reliable and accessible healthcare services..
                        </p>
                        <h6>
                          <span>Betty Carlson</span> Georgia
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-grid">
                  <div className="testimonial-info">
                    <div className="testimonial-img">
                      <ImageWithBasePath
                        src="assets/img/clients/client-04.jpg"
                        className="img-fluid"
                        alt="client-image"
                      />
                    </div>
                    <div className="testimonial-content">
                      <div className="section-inner-header testimonial-header">
                        <h6>Testimonials</h6>
                        <h2>What Our Client Says</h2>
                      </div>
                      <div className="testimonial-details">
                        <p>
                          Doccure exceeded my expectations in healthcare. The
                          seamless booking process, coupled with the expertise
                          of the doctors, made my experience exceptional. Their
                          commitment to quality care and convenience truly sets
                          them apart. I highly recommend Doccure for anyone
                          seeking reliable and accessible healthcare services..
                        </p>
                        <h6>
                          <span>Veronica</span> California
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="testimonial-grid">
                  <div className="testimonial-info">
                    <div className="testimonial-img">
                      <ImageWithBasePath
                        src="assets/img/clients/client-05.jpg"
                        className="img-fluid"
                        alt="client-image"
                      />
                    </div>
                    <div className="testimonial-content">
                      <div className="section-inner-header testimonial-header">
                        <h6>Testimonials</h6>
                        <h2>What Our Client Says</h2>
                      </div>
                      <div className="testimonial-details">
                        <p>
                          Doccure exceeded my expectations in healthcare. The
                          seamless booking process, coupled with the expertise
                          of the doctors, made my experience exceptional. Their
                          commitment to quality care and convenience truly sets
                          them apart. I highly recommend Doccure for anyone
                          seeking reliable and accessible healthcare services..
                        </p>
                        <h6>
                          <span>Richard</span> Michigan
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
              </Slider>
            </div>
          </div>
        </div>
      </section>
      {/* /Testimonial Section */}
      {/* FAQ Section */}
      <section className="faq-section faq-section-inner">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="section-inner-header text-center">
                <h6>Get Your Answer</h6>
                <h2>Frequently Asked Questions</h2>
              </div>
            </div>
          </div>
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12">
              <div className="faq-img">
                <ImageWithBasePath
                  src="assets/img/faq-img.png"
                  className="img-fluid"
                  alt="img"
                />
                <div className="faq-patients-count">
                  <div className="faq-smile-img">
                    <ImageWithBasePath
                      src="assets/img/icons/smiling-icon.svg"
                      alt="icon"
                    />
                  </div>
                  <div className="faq-patients-content">
                    <h4>
                      <span className="count-digit">95</span>k+
                    </h4>
                    <p>Happy Patients</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="faq-info">
                <div className="accordion" id="accordionExample">
                  {/* FAQ Item */}
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingOne">
                      <Link
                        href="javascript:void(0)"
                        className="accordion-button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseOne"
                        aria-expanded="true"
                        aria-controls="collapseOne"
                      >
                        How do I book an appointment?
                      </Link>
                    </h2>
                    <div
                      id="collapseOne"
                      className="accordion-collapse collapse show"
                      aria-labelledby="headingOne"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <div className="accordion-content">
                          <p>
                            Yes, simply visit our website and log in or create
                            an account. Search for a doctor based on
                            specialization, location, or availability &amp;
                            confirm your booking.{" "}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /FAQ Item */}
                  {/* FAQ Item */}
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingTwo">
                      <Link
                        href="javascript:void(0)"
                        className="accordion-button collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseTwo"
                        aria-expanded="false"
                        aria-controls="collapseTwo"
                      >
                        Can i make an Appointment Online with White Plains
                        Hospital Kendi?
                      </Link>
                    </h2>
                    <div
                      id="collapseTwo"
                      className="accordion-collapse collapse"
                      aria-labelledby="headingTwo"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <div className="accordion-content">
                          <p>
                            Yes, simply visit our website and log in or create
                            an account. Search for a doctor based on
                            specialization, location, or availability &amp;
                            confirm your booking.{" "}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /FAQ Item */}
                  {/* FAQ Item */}
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingThree">
                      <Link
                        href="javascript:void(0)"
                        className="accordion-button collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseThree"
                        aria-expanded="false"
                        aria-controls="collapseThree"
                      >
                        Is my personal information secure?
                      </Link>
                    </h2>
                    <div
                      id="collapseThree"
                      className="accordion-collapse collapse"
                      aria-labelledby="headingThree"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <div className="accordion-content">
                          <p>
                            Yes, simply visit our website and log in or create
                            an account. Search for a doctor based on
                            specialization, location, or availability &amp;
                            confirm your booking.{" "}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /FAQ Item */}
                  {/* FAQ Item */}
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingFour">
                      <Link
                        href="javascript:void(0)"
                        className="accordion-button collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseFour"
                        aria-expanded="false"
                        aria-controls="collapseFour"
                      >
                        Can I cancel or reschedule my appointment?
                      </Link>
                    </h2>
                    <div
                      id="collapseFour"
                      className="accordion-collapse collapse"
                      aria-labelledby="headingFour"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <div className="accordion-content">
                          <p>
                            Yes, simply visit our website and log in or create
                            an account. Search for a doctor based on
                            specialization, location, or availability &amp;
                            confirm your booking.{" "}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /FAQ Item */}
                  {/* FAQ Item */}
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingFive">
                      <Link
                        href="javascript:void(0)"
                        className="accordion-button collapsed"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapseFive"
                        aria-expanded="false"
                        aria-controls="collapseFive"
                      >
                        How do I find a specific doctor or specialist?
                      </Link>
                    </h2>
                    <div
                      id="collapseFive"
                      className="accordion-collapse collapse"
                      aria-labelledby="headingFive"
                      data-bs-parent="#accordionExample"
                    >
                      <div className="accordion-body">
                        <div className="accordion-content">
                          <p>
                            Yes, simply visit our website and log in or create
                            an account. Search for a doctor based on
                            specialization, location, or availability &amp;
                            confirm your booking.{" "}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /FAQ Item */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /FAQ Section */}
    </>
  );
};

export default AboutUsComponents;
