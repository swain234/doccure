"use client";
import PatientSidebar from "@/components/custom-sidebar/patientSidebar"
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link";


const PatientAppointment = () => {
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
                                        Patient
                                    </li>
                                    <li className="breadcrumb-item active">Appointments</li>
                                </ol>
                                <h2 className="breadcrumb-title">Appointments</h2>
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
                        {/* Profile Sidebar */}
                        <div className="col-lg-4 col-xl-3 theiaStickySidebar">
                            {/* Profile Sidebar */}
                            <PatientSidebar />
                            {/* /Profile Sidebar */}
                        </div>
                        {/* / Profile Sidebar */}
                        <div className="col-lg-8 col-xl-9">
                            <div className="dashboard-header">
                                <div className="header-back">
                                    <Link href={all_routes.patientAppointments} className="back-arrow">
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
                                                        src="assets/img/doctors-dashboard/doctor-profile-img.jpg"
                                                        alt="User Image"
                                                    />
                                                </Link>
                                                <div className="patient-info">
                                                    <p>#Apt0001</p>
                                                    <h6>
                                                        <Link href="#">Dr Edalin Hendry </Link>
                                                    </h6>
                                                    <div className="mail-info-patient">
                                                        <ul>
                                                            <li>
                                                                <i className="isax isax-sms5" />
                                                                edalin@example.com
                                                            </li>
                                                            <li>
                                                                <i className="isax isax-call5" />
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
                                                    <li>Andrew</li>
                                                </ul>
                                            </div>
                                            <div className="person-info">
                                                <p>Type of Appointment</p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>
                                                        <i className="isax isax-video5 text-indigo" />
                                                        Video Call
                                                    </li>
                                                </ul>
                                            </div>
                                        </li>
                                        <li className="appointment-action">
                                            <div className="detail-badge-info">
                                                <span className="badge bg-red me-2">Cancelled</span>
                                                <Link
                                                    href="#reject_reason"
                                                    className="reject-popup"
                                                    data-bs-toggle="modal"
                                                >
                                                    Reason
                                                </Link>
                                            </div>
                                            <div className="consult-fees">
                                                <h6>Consultation Fees : $200</h6>
                                            </div>
                                            <ul>
                                                <li>
                                                    <Link href="#">
                                                        <i className="isax isax-messages-25" />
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
                                            <h6>Visit Type</h6>
                                            <span>General</span>
                                        </li>
                                        <li>
                                            <div className="detail-badge-info">
                                                <span className="badge bg-soft-red me-2">
                                                    Status : Reschedule
                                                </span>
                                                <Link
                                                    href={all_routes.bookingPopup}
                                                    className="reschedule-btn btn btn-primary-gradient rounded-pill"
                                                >
                                                    Reschedule Appointment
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
                                                            src="assets/img/doctors/doctor-15.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0002</p>
                                                        <h6>
                                                            <Link href="#">Dr.Shanta Nesmith</Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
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
                                                        <i className="isax isax-sms5" />
                                                        shanta@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 504 368 6874
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-action">
                                                <ul>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-eye4" />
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
                                                            src="assets/img/doctors/doctor-thumb-02.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0003</p>
                                                        <h6>
                                                            <Link href="#">Dr.John Ewel</Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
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
                                                        <i className="isax isax-sms5" />
                                                        john@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 749 104 6291
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-action">
                                                <ul>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-eye4" />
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
        </>

    )
}

export default PatientAppointment