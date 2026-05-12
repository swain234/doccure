"use client";
import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Modal from "./modal/modal";
import Link from "next/link";

const DoctorUpcomingAppointmentComponent = () => {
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
                        <Link href="#">
                          <ImageWithBasePath
                            src="assets/img/doctors-dashboard/profile-02.jpg"
                            alt="User Image"
                          />
                        </Link>
                        <div className="patient-info">
                          <p>#Apt0001</p>
                          <h6>
                            <Link href="#">Kelly Joseph </Link>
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
                        <span className="badge bg-grey me-2">New Patient</span>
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
                        <Link
                          href={all_routes.doctorAppointmentsStart}
                          className="btn btn-secondary"
                        >
                          Start Session
                        </Link>
                      </div>
                    </li>
                  </ul>
                </div>
                {/* /Appointment Detail Card */}
                <div className="recent-appointments">
                  <h5 className="head-text">Recent Appointments</h5>
                  {/* Appointment List */}
                  <div className="appointment-wrap">
                    <ul>
                      <li>
                        <div className="patinet-information">
                          <Link href="#">
                            <ImageWithBasePath
                              src="assets/img/doctors-dashboard/profile-01.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <div className="patient-info">
                            <p>#Apt0001</p>
                            <h6>
                              <Link href="#">Adrian</Link>
                            </h6>
                          </div>
                        </div>
                      </li>
                      <li className="appointment-info">
                        <p>
                          <i className="fa-solid fa-clock" />
                          11 Nov 2024 10.45 AM
                        </p>
                        <ul className="d-flex apponitment-types">
                          <li>General Visit</li>
                          <li>Chat</li>
                        </ul>
                      </li>
                      <li className="mail-info-patient">
                        <ul>
                          <li>
                            <i className="fa-solid fa-envelope" />
                            adran@example.com
                          </li>
                          <li>
                            <i className="fa-solid fa-phone" />
                            +1 504 368 6874
                          </li>
                        </ul>
                      </li>
                      <li className="appointment-action">
                        <ul>
                          <li>
                            <Link href="#">
                              <i className="fa-solid fa-eye" />
                            </Link>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </div>
                  {/* /Appointment List */}
                  {/* Appointment List */}
                  <div className="appointment-wrap">
                    <ul>
                      <li>
                        <div className="patinet-information">
                          <Link href="#">
                            <ImageWithBasePath
                              src="assets/img/doctors-dashboard/profile-03.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <div className="patient-info">
                            <p>#Apt0003</p>
                            <h6>
                              <Link href="#">Samuel</Link>
                            </h6>
                          </div>
                        </div>
                      </li>
                      <li className="appointment-info">
                        <p>
                          <i className="fa-solid fa-clock" />
                          27 Oct 2024 09.30 AM
                        </p>
                        <ul className="d-flex apponitment-types">
                          <li>General Visit</li>
                          <li>Video Call</li>
                        </ul>
                      </li>
                      <li className="mail-info-patient">
                        <ul>
                          <li>
                            <i className="fa-solid fa-envelope" />
                            samuel@example.com
                          </li>
                          <li>
                            <i className="fa-solid fa-phone" />
                            &nbsp;+1 749 104 6291
                          </li>
                        </ul>
                      </li>
                      <li className="appointment-action">
                        <ul>
                          <li>
                            <Link href="#">
                              <i className="fa-solid fa-eye" />
                            </Link>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </div>
                  {/* /Appointment List */}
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

export default DoctorUpcomingAppointmentComponent;
