import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link"


const FaqSection = () => {
  return (
   <>
  {/* Start Faq */}
  <section className="faq-section-six section">
    <div className="container">
      <div className="section-header-six text-center">
        <div className="section-sub-title"> FAQ </div>
        <h2 className="section-title">
          Frequently Asked <span className="line-6"> Questions </span>
        </h2>
      </div>
      {/* start row */}
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="faq-support">
            <ImageWithBasePath
              src="assets/img/icons/support-icon.svg"
              alt="choose-img"
              className="img-fluid element-1"
            />
            <h3 className="custom-title">
              We’re here to help with all your pet care concerns.
            </h3>
            <p className="description">
              Our team will respond quickly with the best advice for your furry
              friend.
            </p>
            <Link href="#" className="btn btn-primary theme-5-btn">
              <span>
                Contact Us
                <i className="isax isax-arrow-right-3" />
              </span>
            </Link>
          </div>
          <div className="faq-help">
            {/* Item 1 */}
            <div className="about-popup-item border-0 pb-0 mb-0">
              <div className="support-item">
                <div className="avatar avatar-lg bg-primary rounded-circle flex-shrink-0">
                  <i className="isax isax-call5" />
                </div>
                <div>
                  <p className="title">General Inquiries</p>
                  <h4 className="link">
                    <Link href="">info@example.com</Link>
                  </h4>
                </div>
                <ImageWithBasePath
                  src="assets/img/service/support-img-1.png"
                  alt="support-img-1"
                  className="img-fluid img-1"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="faq-info wow zoomIn" data-wow-duration="1s">
            <div className="accordion" id="faq-details-one">
              {/* FAQ Item */}
              <div className="accordion-item">
                <h3 className="accordion-header" id="headingOne">
                  <Link
                    href="#"
                    className="accordion-button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseOne"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    How do I book an appointment with a doctor?
                  </Link>
                </h3>
                <div
                  id="collapseOne"
                  className="accordion-collapse collapse show"
                  data-bs-parent="#faq-details-one"
                >
                  <div className="accordion-body">
                    <div className="accordion-content">
                      <p>
                        Yes, simply visit our website and log in or create an
                        account. Search for a doctor based on specialization,
                        location, or availability &amp; confirm your booking.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* /FAQ Item */}
              {/* FAQ Item */}
              <div className="accordion-item">
                <h3 className="accordion-header" id="headingTwo">
                  <Link
                    href="#"
                    className="accordion-button collapsed"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo"
                    aria-expanded="false"
                    aria-controls="collapseTwo"
                  >
                    Can I request a specific doctor when booking my appointment?
                  </Link>
                </h3>
                <div
                  id="collapseTwo"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faq-details-one"
                >
                  <div className="accordion-body">
                    <div className="accordion-content">
                      <p>
                        Yes, you can usually request a specific doctor when
                        booking your appointment, though availability may vary
                        based on their schedule.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* /FAQ Item */}
              {/* FAQ Item */}
              <div className="accordion-item">
                <h3 className="accordion-header" id="headingThree">
                  <Link
                    href="#"
                    className="accordion-button collapsed"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseThree"
                    aria-expanded="false"
                    aria-controls="collapseThree"
                  >
                    What should I do if I need to cancel or reschedule my
                    appointment?
                  </Link>
                </h3>
                <div
                  id="collapseThree"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faq-details-one"
                >
                  <div className="accordion-body">
                    <div className="accordion-content">
                      <p>
                        If you need to cancel or reschedule your appointment,
                        contact the doctor as soon as possible to inform them
                        and to reschedule for another available time slot.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* /FAQ Item */}
              {/* FAQ Item */}
              <div className="accordion-item">
                <h3 className="accordion-header" id="headingFour">
                  <Link
                    href="#"
                    className="accordion-button collapsed"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseFour"
                    aria-expanded="false"
                    aria-controls="collapseFour"
                  >
                    What if I'm running late for my appointment?
                  </Link>
                </h3>
                <div
                  id="collapseFour"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faq-details-one"
                >
                  <div className="accordion-body">
                    <div className="accordion-content">
                      <p>
                        If you know you will be late, it's courteous to call the
                        doctor's office and inform them. Depending on their
                        policy and schedule, they may be able to accommodate you
                        or reschedule your appointment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* /FAQ Item */}
              {/* FAQ Item */}
              <div className="accordion-item">
                <h3 className="accordion-header" id="headingFive">
                  <Link
                    href="#"
                    className="accordion-button collapsed"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseFive"
                    aria-expanded="false"
                    aria-controls="collapseFive"
                  >
                    Can I book appointments for family members or dependents?
                  </Link>
                </h3>
                <div
                  id="collapseFive"
                  className="accordion-collapse collapse"
                  data-bs-parent="#faq-details-one"
                >
                  <div className="accordion-body">
                    <div className="accordion-content">
                      <p>
                        Yes, in many cases, you can book appointments for family
                        members or dependents. However, you may need to provide
                        their personal information and consent to do so.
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
      {/* end row */}
    </div>
  </section>
  {/* End Faq */}
</>

  )
}

export default FaqSection