"use client";
import CommonDatePicker from "@/components/common-date-picker/commonDatePicker";
import CommonSelect from "@/components/common-select/commonSelect";
import CommonTimePicker from "@/components/common-time-pickers/CommonTimePicker";
import ImageWithBasePath from "@/components/image-with-base-path";
import { Category } from "@/core/data/json/selectOption";
import Link from "next/link";

const FaqSection = () => {
  return (
    <>
      {/* FAQ Scetion */}
      <section className="faq-section-four section">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <div className="section-header section-header-four">
                <div className="section-sub-title">Our Faq’s</div>
                <h2 className="section-title">
                  Frequently Asked <span>Questions</span>
                </h2>
              </div>
              <div className="accordion faq-accordion" id="faq-details">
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
                      What age group do you provide care for?
                    </Link>
                  </h3>
                  <div
                    id="collapseOne"
                    className="accordion-collapse collapse show"
                    aria-labelledby="headingOne"
                    data-bs-parent="#faq-details"
                  >
                    <div className="accordion-body">
                      <div className="accordion-content">
                        <p>
                          Regular checkups are recommended every few months
                          during infancy, then once a year for older children.
                          These visits help monitor growth, development, and
                          vaccinations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* FAQ Item End */}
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
                      How often should my child visit a pediatrician?
                    </Link>
                  </h3>
                  <div
                    id="collapseTwo"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingTwo"
                    data-bs-parent="#faq-details"
                  >
                    <div className="accordion-body">
                      <div className="accordion-content">
                        <p>
                          Regular checkups are recommended every few months
                          during infancy, then once a year for older children.
                          These visits help monitor growth, development, and
                          vaccinations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* FAQ Item End */}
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
                      Can I book an online consultation?
                    </Link>
                  </h3>
                  <div
                    id="collapseThree"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingThree"
                    data-bs-parent="#faq-details"
                  >
                    <div className="accordion-body">
                      <div className="accordion-content">
                        <p>
                          Regular checkups are recommended every few months
                          during infancy, then once a year for older children.
                          These visits help monitor growth, development, and
                          vaccinations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* FAQ Item End */}
                {/* FAQ Item */}
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingFour">
                    <Link
                      href="#"
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseFour"
                      aria-expanded="false"
                      aria-controls="collapseFour"
                    >
                      Do you offer vaccinations at your clinic?
                    </Link>
                  </h2>
                  <div
                    id="collapseFour"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingFour"
                    data-bs-parent="#faq-details"
                  >
                    <div className="accordion-body">
                      <div className="accordion-content">
                        <p>
                          Regular checkups are recommended every few months
                          during infancy, then once a year for older children.
                          These visits help monitor growth, development, and
                          vaccinations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* FAQ Item End */}
                {/* FAQ Item */}
                <div className="accordion-item">
                  <h2 className="accordion-header" id="headingFive">
                    <Link
                      href="#"
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseFive"
                      aria-expanded="false"
                      aria-controls="collapseFive"
                    >
                      Do you offer any Consultation Procedures?
                    </Link>
                  </h2>
                  <div
                    id="collapseFive"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingFive"
                    data-bs-parent="#faq-details"
                  >
                    <div className="accordion-body">
                      <div className="accordion-content">
                        <p>
                          Regular checkups are recommended every few months
                          during infancy, then once a year for older children.
                          These visits help monitor growth, development, and
                          vaccinations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* FAQ Item End */}
              </div>
            </div>
            <div className="col-lg-5">
              <div className="appointment-form">
                <div className="appointment-content">
                  <h3>Need help? We’re just call away.</h3>
                  <div className="form-wrap">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Name"
                    />
                  </div>
                  <div className="form-wrap">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email"
                    />
                  </div>
                  <div className="form-wrap">
                    <CommonSelect
                      options={Category}
                      className="select select-four"
                      defaultValue={Category[0]}
                    />
                  </div>
                  <div className="form-wrap">
                    <div className="form-icon">
                      <CommonDatePicker placeholder="dd/mm/yyyy" />
                    </div>
                  </div>
                  <div className="form-wrap">
                    <div className="form-icon">
                      <CommonTimePicker />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary w-100">
                    Make an Appointment
                  </button>
                  <ImageWithBasePath
                    src="assets/img/bg/appointment-bg.png"
                    alt="bg"
                    className="appointment-bg-01"
                  />
                </div>
                <ImageWithBasePath
                  src="assets/img/bg/appointment-bg-02.png"
                  alt="bg"
                  className="appointment-bg-02"
                />
              </div>
            </div>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/faq-bg-01.png"
          alt="bg"
          className="faq-bg-01"
        />
        <ImageWithBasePath
          src="assets/img/bg/about-bg-03.png"
          alt="bg"
          className="faq-bg-02"
        />
      </section>
      {/* FAQ Scetion End */}
    </>
  );
};

export default FaqSection;
