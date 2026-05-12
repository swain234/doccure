"use client";
import Link from "next/link";
import ImageWithBasePath from "../../../../components/image-with-base-path"

const FaqSection = () => {
  return (
    <>
  {/* FAQ Section */}
  <section className="faq-section-one section">
    <div className="container">
      <div
        className="section-header section-header-one text-center wow slideInLeft"
        data-wow-duration="1s"
      >
        <div className="title">FAQ'S</div>
        <h2 className="section-title">
          {" "}
          Your Questions are <span className="text-primary">
            Answered{" "}
          </span>{" "}
        </h2>
      </div>
      <div className="row">
        <div className="col-md-10 mx-auto">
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
    </div>
    <ImageWithBasePath
      src="assets/img/bg/faq-bg.png"
      alt="element"
      className="img-fluid element-01"
    />
    <ImageWithBasePath
      src="assets/img/bg/faq-bg-one.png"
      alt="element"
      className="img-fluid element-02"
    />
  </section>
  {/* /FAQ Section */}
</>

  )
}

export default FaqSection