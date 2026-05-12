import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Modal from "./modal/modal";
import Link from "next/link";

const DoctorRequestComponent = () => {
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
                  <li className="breadcrumb-item active">Requests</li>
                </ol>
                <h2 className="breadcrumb-title">Requests</h2>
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
      <div className="content doctor-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-xl-3 theiaStickySidebar">
              {/* Profile Sidebar */}
              <DoctorSidebar/>
              {/* /Profile Sidebar */}
            </div>
            <div className="col-lg-8 col-xl-9">
              <div className="dashboard-header">
                <h3>Requests</h3>
                <ul>
                  <li>
                    <div className="dropdown header-dropdown">
                      <Link
                        className="dropdown-toggle nav-tog"
                        data-bs-toggle="dropdown"
                        href="#"
                      >
                        Last 7 Days
                      </Link>
                      <div className="dropdown-menu dropdown-menu-end">
                        <Link
                          href="#"
                          className="dropdown-item"
                        >
                          Today
                        </Link>
                        <Link
                          href="#"
                          className="dropdown-item"
                        >
                          This Month
                        </Link>
                        <Link
                          href="#"
                          className="dropdown-item"
                        >
                          Last 7 Days
                        </Link>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              {/* Request List */}
              <div className="appointment-wrap">
                <ul>
                  <li>
                    <div className="patinet-information">
                      <Link href={all_routes.patientProfileSettings}>
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-01.jpg"
                          alt="User Image"
                        />
                      </Link>
                      <div className="patient-info">
                        <p>#Apt0001</p>
                        <h6>
                          <Link href={all_routes.patientProfileSettings}>Adrian</Link>
                          <span className="badge new-tag">New</span>
                        </h6>
                      </div>
                    </div>
                  </li>
                  <li className="appointment-info">
                    <p>
                      <i className="isax isax-clock5" />
                      11 Nov 2024 10.45 AM
                    </p>
                    <p className="md-text">General Visit</p>
                  </li>
                  <li className="appointment-type">
                    <p className="md-text">Type of Appointment</p>
                    <p>
                      <i className="isax isax-video5 text-blue" />
                      Video Call
                    </p>
                  </li>
                  <li>
                    <ul className="request-action">
                      <li>
                        <Link
                          href="#"
                          className="accept-link"
                          data-bs-toggle="modal"
                          data-bs-target="#accept_appointment"
                        >
                          <i className="fa-solid fa-check" />
                          Accept
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="reject-link"
                          data-bs-toggle="modal"
                          data-bs-target="#cancel_appointment"
                        >
                          <i className="fa-solid fa-xmark" />
                          Reject
                        </Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
              {/* /Request List */}
              {/* Request List */}
              <div className="appointment-wrap">
                <ul>
                  <li>
                    <div className="patinet-information">
                      <Link href={all_routes.patientProfileSettings}>
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-02.jpg"
                          alt="User Image"
                        />
                      </Link>
                      <div className="patient-info">
                        <p>#Apt0002</p>
                        <h6>
                          <Link href={all_routes.patientProfileSettings}>Kelly</Link>
                        </h6>
                      </div>
                    </div>
                  </li>
                  <li className="appointment-info">
                    <p>
                      <i className="isax isax-clock5" />
                      10 Nov 2024 02.00 PM
                    </p>
                    <p className="md-text">General Visit</p>
                  </li>
                  <li className="appointment-type">
                    <p className="md-text">Type of Appointment</p>
                    <p>
                      <i className="isax isax-building5 text-green" />
                      Direct Visit{" "}
                      <i
                        className="fa-solid fa-circle-info"
                        data-bs-toggle="tooltip"
                        title="Clinic Location Sofia’s Clinic"
                      />
                    </p>
                  </li>
                  <li>
                    <ul className="request-action">
                      <li>
                        <Link
                          href="#"
                          className="accept-link"
                          data-bs-toggle="modal"
                          data-bs-target="#accept_appointment"
                        >
                          <i className="fa-solid fa-check" />
                          Accept
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="reject-link"
                          data-bs-toggle="modal"
                          data-bs-target="#cancel_appointment"
                        >
                          <i className="fa-solid fa-xmark" />
                          Reject
                        </Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
              {/* /Request List */}
              {/* Request List */}
              <div className="appointment-wrap">
                <ul>
                  <li>
                    <div className="patinet-information">
                      <Link href={all_routes.patientProfileSettings}>
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-03.jpg"
                          alt="User Image"
                        />
                      </Link>
                      <div className="patient-info">
                        <p>#Apt0003</p>
                        <h6>
                          <Link href={all_routes.patientProfileSettings}>Samuel</Link>
                        </h6>
                      </div>
                    </div>
                  </li>
                  <li className="appointment-info">
                    <p>
                      <i className="isax isax-clock5" />
                      08 Nov 2024 08.30 AM
                    </p>
                    <p className="md-text">Consultation for Cardio</p>
                  </li>
                  <li className="appointment-type">
                    <p className="md-text">Type of Appointment</p>
                    <p>
                      <i className="isax isax-call5 text-indigo" />
                      Audio Call
                    </p>
                  </li>
                  <li>
                    <ul className="request-action">
                      <li>
                        <Link
                          href="#"
                          className="accept-link"
                          data-bs-toggle="modal"
                          data-bs-target="#accept_appointment"
                        >
                          <i className="fa-solid fa-check" />
                          Accept
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="reject-link"
                          data-bs-toggle="modal"
                          data-bs-target="#cancel_appointment"
                        >
                          <i className="fa-solid fa-xmark" />
                          Reject
                        </Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
              {/* /Request List */}
              {/* Request List */}
              <div className="appointment-wrap">
                <ul>
                  <li>
                    <div className="patinet-information">
                      <Link href={all_routes.patientProfileSettings}>
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-06.jpg"
                          alt="User Image"
                        />
                      </Link>
                      <div className="patient-info">
                        <p>#Apt0004</p>
                        <h6>
                          <Link href={all_routes.patientProfileSettings}>Anderea</Link>
                        </h6>
                      </div>
                    </div>
                  </li>
                  <li className="appointment-info">
                    <p>
                      <i className="isax isax-clock5" />
                      05 Nov 2024 11.00 AM
                    </p>
                    <p className="md-text">Consultation for Dental</p>
                  </li>
                  <li className="appointment-type">
                    <p className="md-text">Type of Appointment</p>
                    <p>
                      <i className="isax isax-call5 text-indigo" />
                      Audio Call
                    </p>
                  </li>
                  <li>
                    <ul className="request-action">
                      <li>
                        <Link
                          href="#"
                          className="accept-link"
                          data-bs-toggle="modal"
                          data-bs-target="#accept_appointment"
                        >
                          <i className="fa-solid fa-check" />
                          Accept
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="reject-link"
                          data-bs-toggle="modal"
                          data-bs-target="#cancel_appointment"
                        >
                          <i className="fa-solid fa-xmark" />
                          Reject
                        </Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
              {/* /Request List */}
              {/* Request List */}
              <div className="appointment-wrap">
                <ul>
                  <li>
                    <div className="patinet-information">
                      <Link href={all_routes.patientProfileSettings}>
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/profile-05.jpg"
                          alt="User Image"
                        />
                      </Link>
                      <div className="patient-info">
                        <p>#Apt0005</p>
                        <h6>
                          <Link href={all_routes.patientProfileSettings}>Robert</Link>
                        </h6>
                      </div>
                    </div>
                  </li>
                  <li className="appointment-info">
                    <p>
                      <i className="isax isax-clock5" />
                      07 Nov 2024 11.00 AM
                    </p>
                    <p className="md-text">General Visit</p>
                  </li>
                  <li className="appointment-type">
                    <p className="md-text">Type of Appointment</p>
                    <p>
                      <i className="isax isax-call5 text-indigo" />
                      Audio Call
                    </p>
                  </li>
                  <li>
                    <ul className="request-action">
                      <li>
                        <Link
                          href="#"
                          className="accept-link"
                          data-bs-toggle="modal"
                          data-bs-target="#accept_appointment"
                        >
                          <i className="fa-solid fa-check" />
                          Accept
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="#"
                          className="reject-link"
                          data-bs-toggle="modal"
                          data-bs-target="#cancel_appointment"
                        >
                          <i className="fa-solid fa-xmark" />
                          Reject
                        </Link>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
              {/* /Request List */}
              <div className="row">
                <div className="col-md-12">
                  <div className="loader-item text-center">
                    <Link href="#" className="btn btn-load">
                      Load More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
      <Modal/>
    </>
  );
};

export default DoctorRequestComponent;
