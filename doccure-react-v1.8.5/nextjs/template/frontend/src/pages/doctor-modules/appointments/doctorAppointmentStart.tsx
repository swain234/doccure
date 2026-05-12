"use client";
import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Modal from "./modal/modal";
import CommonTagInputs from "@/components/common-tag-input/commonTagInputs";
import { useState } from "react";
import { Type } from "@/core/data/json/selectOption";
import MedicationSection from "./medicationSection";
import Link from "next/link";

const DoctorAppointmentStartComponent = () => {
  const [tags, setTags] = useState<string[]>(["Skin Allergy"]);
  const handleTagsChange = (newTags: string[]) => {
    setTags(newTags);
  };
  const [tags2, setTags2] = useState<string[]>([
    "Hemoglobin A1c (HbA1c)",
    "Liver Function Tests (LFTs)",
  ]);
  const handleTagsChange2 = (newTags: string[]) => {
    setTags2(newTags);
  };
  const [tags3, setTags3] = useState<string[]>([
    "Fever",
    "Headache",
    "Stomach Pain",
  ]);
  const handleTagsChange3 = (newTags: string[]) => {
    setTags3(newTags);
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
                  <li className="breadcrumb-item" aria-current="page">
                    Doctor
                  </li>
                  <li className="breadcrumb-item active">
                    Appointment Details
                  </li>
                </ol>
                <h2 className="breadcrumb-title">Appointment Details</h2>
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
      {/* Page Content */}
      <div className="content">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-xl-3 theiaStickySidebar">
              {/* Profile Sidebar */}
              <DoctorSidebar />
              {/* /Profile Sidebar */}
            </div>
            <div className="col-lg-8 col-xl-9">
              <div className="dashboard-header">
                <div className="header-back">
                  <Link href={all_routes.appointments} className="back-arrow">
                    <i className="fa-solid fa-arrow-left" />
                  </Link>
                  <h3>Appointment Details</h3>
                </div>
              </div>
              <div className="appointment-details-wrap">
                {/* Appointment Detail Card */}
                <div className="appointment-wrap appointment-detail-card">
                  <ul>
                    <li>
                      <div className="patinet-information">
                        <Link href={all_routes.patientProfile}>
                          <ImageWithBasePath
                            src="assets/img/doctors-dashboard/profile-02.jpg"
                            alt="User Image"
                          />
                        </Link>
                        <div className="patient-info">
                          <p>#Apt0001</p>
                          <h6>
                            <Link href={all_routes.patientProfile}>
                              Kelly Joseph{" "}
                            </Link>
                          </h6>
                          <div className="mail-info-patient">
                            <ul>
                              <li>
                                <i className="fa-solid fa-envelope" />
                                kelly@example.com
                              </li>
                              <li>
                                <i className="fa-solid fa-phone" />
                                +1 504 368 6874
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </li>
                    <li className="appointment-info">
                      <div className="person-info">
                        <p>Person with patient</p>
                        <ul className="d-flex apponitment-types">
                          <li>Andrew (45)</li>
                        </ul>
                      </div>
                      <div className="person-info">
                        <p>Type of Appointment</p>
                        <ul className="d-flex apponitment-types">
                          <li>
                            <i className="fa-solid fa-hospital text-green" />
                            Direct Visit
                          </li>
                        </ul>
                      </div>
                    </li>
                    <li className="appointment-action">
                      <div className="detail-badge-info">
                        <span className="badge bg-yellow">Upcoming</span>
                      </div>
                      <div className="consult-fees">
                        <h6>Consultation Fees : $200</h6>
                      </div>
                      <ul>
                        <li>
                          <Link href="#">
                            <i className="fa-solid fa-comments" />
                          </Link>
                        </li>
                        <li>
                          <Link href="#">
                            <i className="fa-solid fa-xmark" />
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                  <ul className="detail-card-bottom-info">
                    <li>
                      <h6>Appointment Date &amp; Time</h6>
                      <span>22 Jul 2023 - 12:00 pm</span>
                    </li>
                    <li>
                      <h6>Clinic Location</h6>
                      <span>Adrian’s Dentistry</span>
                    </li>
                    <li>
                      <h6>Location</h6>
                      <span>Newyork, United States</span>
                    </li>
                    <li>
                      <h6>Visit Type</h6>
                      <span>General</span>
                    </li>
                    <li>
                      <div className="start-btn">
                        <Link href="#" className="btn btn-secondary">
                          Inprogress
                        </Link>
                      </div>
                    </li>
                  </ul>
                </div>
                {/* /Appointment Detail Card */}
                <div className="create-appointment-details">
                  <div className="session-end-head">
                    <h6>
                      <span>Session Ends in</span>08M:00S
                    </h6>
                  </div>
                  <h5 className="head-text">Create Appointment Details</h5>
                  <div className="create-details-card">
                    <div className="create-details-card-head">
                      <div className="card-title-text">
                        <h5>Patient Information</h5>
                      </div>
                      <div className="patient-info-box">
                        <div className="row">
                          <div className="col-xl-3 col-md-6">
                            <ul className="info-list">
                              <li>Age / Gender</li>
                              <li>
                                <h6>28 Years / Female</h6>
                              </li>
                            </ul>
                          </div>
                          <div className="col-xl-3 col-md-6">
                            <ul className="info-list">
                              <li>Address</li>
                              <li>
                                <h6>Newyork, United States</h6>
                              </li>
                            </ul>
                          </div>
                          <div className="col-xl-3 col-md-6">
                            <ul className="info-list">
                              <li>Blood Group</li>
                              <li>
                                <h6>O+ve</h6>
                              </li>
                            </ul>
                          </div>
                          <div className="col-xl-3 col-md-6">
                            <ul className="info-list">
                              <li>No of Visit</li>
                              <li>
                                <h6>0</h6>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="create-details-card-body">
                      <form>
                        <div className="start-appointment-set">
                          <div className="form-bg-title">
                            <h5>Vitals</h5>
                          </div>
                          <div className="row">
                            <div className="col-xl-3 col-md-6">
                              <div className="input-block input-block-new">
                                <label className="form-label">Temprature</label>
                                <div className="input-text-field">
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Eg : 97.8"
                                  />
                                  <span className="input-group-text">F</span>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-3 col-md-6">
                              <div className="input-block input-block-new">
                                <label className="form-label">Pulse</label>
                                <div className="input-text-field">
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="454"
                                  />
                                  <span className="input-group-text">mmHg</span>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-3 col-md-6">
                              <div className="input-block input-block-new">
                                <label className="form-label">
                                  Respiratory Rate
                                </label>
                                <div className="input-text-field">
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Eg : 97.8"
                                  />
                                  <span className="input-group-text">rpm</span>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-3 col-md-6">
                              <div className="input-block input-block-new">
                                <label className="form-label">SPO2</label>
                                <div className="input-text-field">
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Eg : 98"
                                  />
                                  <span className="input-group-text">%</span>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-3 col-md-6">
                              <div className="input-block input-block-new">
                                <label className="form-label">Height</label>
                                <div className="input-text-field">
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Eg : 97.8"
                                  />
                                  <span className="input-group-text">cm</span>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-3 col-md-6">
                              <div className="input-block input-block-new">
                                <label className="form-label">Weight</label>
                                <div className="input-text-field">
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Eg : 97.8"
                                  />
                                  <span className="input-group-text">Kg</span>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-3 col-md-6">
                              <div className="input-block input-block-new">
                                <label className="form-label">Waist</label>
                                <div className="input-text-field">
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Eg : 97.8"
                                  />
                                  <span className="input-group-text">cm</span>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-3 col-md-6">
                              <div className="input-block input-block-new">
                                <label className="form-label">BSA</label>
                                <div className="input-text-field">
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Eg : 54"
                                  />
                                  <span className="input-group-text">M</span>
                                </div>
                              </div>
                            </div>
                            <div className="col-xl-3 col-md-6">
                              <div className="input-block input-block-new">
                                <label className="form-label">BMI</label>
                                <div className="input-text-field">
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Eg : 454"
                                  />
                                  <span className="input-group-text">
                                    kg/cm
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="start-appointment-set">
                          <div className="form-bg-title">
                            <h5>Previous Medical History</h5>
                          </div>
                          <div className="row">
                            <div className="col-md-12">
                              <div className="input-block input-block-new">
                                <textarea
                                  className="form-control"
                                  rows={3}
                                  defaultValue={""}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="start-appointment-set">
                          <div className="form-bg-title">
                            <h5>Clinical Notes</h5>
                          </div>
                          <div className="row">
                            <div className="col-md-12">
                              <div className="input-block input-block-new">
                                <textarea className="form-control"></textarea>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="start-appointment-set">
                          <div className="form-bg-title">
                            <h5>Clinical Notes</h5>
                          </div>
                          <div className="row">
                            <div className="col-md-12">
                              <div className="input-block input-block-new">
                                <CommonTagInputs
                                  initialTags={tags}
                                  onTagsChange={handleTagsChange}
                                />
                                <Link href="#" className="input-text save-btn">
                                  Save
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="start-appointment-set">
                          <div className="form-bg-title">
                            <h5>Laboratory Tests</h5>
                          </div>
                          <div className="row">
                            <div className="col-md-12">
                              <div className="input-block input-block-new">
                                <CommonTagInputs
                                  initialTags={tags2}
                                  onTagsChange={handleTagsChange2}
                                />
                                <Link href="#" className="input-text save-btn">
                                  Save
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="start-appointment-set">
                          <div className="form-bg-title">
                            <h5>Complaints</h5>
                          </div>
                          <div className="row">
                            <div className="col-md-12">
                              <div className="input-block input-block-new">
                                <CommonTagInputs
                                  initialTags={tags3}
                                  onTagsChange={handleTagsChange3}
                                />
                                <Link href="#" className="input-text save-btn">
                                  Save
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="start-appointment-set">
                          <div className="form-bg-title">
                            <h5>Diagonosis</h5>
                          </div>
                          <div className="row">
                            <div className="col-md-12">
                              <div className="input-block input-block-new">
                                <div className="input-field-set">
                                  <label className="form-label">Fever</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Diagnosis"
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="col-md-12">
                              <div className="input-block input-block-new">
                                <div className="input-field-set">
                                  <label className="form-label">Headache</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Diagnosis"
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="col-md-12">
                              <div className="input-block input-block-new">
                                <div className="input-field-set">
                                  <label className="form-label">
                                    Stomach Pain
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Diagnosis"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                       <MedicationSection Type={Type} />
                        <div className="start-appointment-set">
                          <div className="form-bg-title">
                            <h5>Advice</h5>
                          </div>
                          <div className="row">
                            <div className="col-md-12">
                              <div className="input-block input-block-new">
                                <textarea
                                  className="form-control"
                                  rows={3}
                                  defaultValue={""}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="start-appointment-set">
                          <div className="form-bg-title">
                            <h5>Follow Up</h5>
                          </div>
                          <div className="row">
                            <div className="col-md-12">
                              <div className="input-block input-block-new">
                                <textarea
                                  className="form-control"
                                  rows={3}
                                  defaultValue={""}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-12">
                          <div className="form-set-button">
                            <button className="btn btn-light" type="button">
                              Cancel
                            </button>
                            <button
                              className="btn btn-primary"
                              type="button"
                              data-bs-toggle="modal"
                              data-bs-target="#end_session"
                            >
                              Save &amp; End Appointment
                            </button>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
      <Modal />
    </>
  );
};

export default DoctorAppointmentStartComponent;
