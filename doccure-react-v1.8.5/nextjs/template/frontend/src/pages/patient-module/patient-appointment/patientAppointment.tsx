import PredefinedDatePicker from "@/components/common-date-range-picker/PredefinedDatePicker"
import PatientSidebar from "@/components/custom-sidebar/patientSidebar"
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import { useEffect, useRef, useState } from "react"
import AppointmentModal from "./modal/appointmentModal"
import Link from "next/link"

const PatientAppointmentComponent = () => {
    const [open, setOpen] = useState(false);
  
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const toggleRef = useRef<HTMLAnchorElement | null>(null);
  
    // Close on outside click
    useEffect(() => {
      const handleOutsideClick = (event: MouseEvent) => {
        if (
          wrapperRef.current &&
          !wrapperRef.current.contains(event.target as Node) &&
          toggleRef.current &&
          !toggleRef.current.contains(event.target as Node)
        ) {
          setOpen(false);
        }
      };
  
      document.addEventListener("click", handleOutsideClick);
      return () => document.removeEventListener("click", handleOutsideClick);
    }, []);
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
            <div className="content doctor-content">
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
                                <h3>Appointments</h3>
                                <ul className="header-list-btns">
                                    <li>
                                        <div className="input-block dash-search-input">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Search"
                                            />
                                            <span className="search-icon">
                                                <i className="isax isax-search-normal" />
                                            </span>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="view-icons">
                                            <Link href={all_routes.patientAppointments} className="active">
                                                <i className="isax isax-grid-7" />
                                            </Link>
                                        </div>
                                    </li>
                                    <li>
                                        <div className="view-icons">
                                            <Link href={all_routes.patientAppointmentsGrid}>
                                                <i className="fa-solid fa-th" />
                                            </Link>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="appointment-tab-head">
                                <div className="appointment-tabs">
                                    <ul
                                        className="nav nav-pills inner-tab "
                                        id="pills-tab"
                                        role="tablist"
                                    >
                                        <li className="nav-item" role="presentation">
                                            <button
                                                className="nav-link active"
                                                id="pills-upcoming-tab"
                                                data-bs-toggle="pill"
                                                data-bs-target="#pills-upcoming"
                                                type="button"
                                                role="tab"
                                                aria-controls="pills-upcoming"
                                                aria-selected="false"
                                            >
                                                Upcoming<span>21</span>
                                            </button>
                                        </li>
                                        <li className="nav-item" role="presentation">
                                            <button
                                                className="nav-link"
                                                id="pills-cancel-tab"
                                                data-bs-toggle="pill"
                                                data-bs-target="#pills-cancel"
                                                type="button"
                                                role="tab"
                                                aria-controls="pills-cancel"
                                                aria-selected="true"
                                            >
                                                Cancelled<span>16</span>
                                            </button>
                                        </li>
                                        <li className="nav-item" role="presentation">
                                            <button
                                                className="nav-link"
                                                id="pills-complete-tab"
                                                data-bs-toggle="pill"
                                                data-bs-target="#pills-complete"
                                                type="button"
                                                role="tab"
                                                aria-controls="pills-complete"
                                                aria-selected="true"
                                            >
                                                Completed<span>214</span>
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                                <div className="filter-head">
                                    <PredefinedDatePicker />
                                    <div
                                        ref={wrapperRef}
                                        className={`form-sorts dropdown ${open ? "table-filter-show" : ""
                                            }`}
                                    >
                                        <Link
                                            href="#"
                                            ref={toggleRef}
                                            id="table-filter"
                                            className="dropdown-toggle"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                setOpen((prev) => !prev);
                                            }}
                                        >
                                            <i className="isax isax-filter me-2" />
                                            Filter By
                                        </Link>
                                        {open && (
                                            <div
                                                className="filter-dropdown-menu"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <div className="filter-set-view">
                                                    <div className="accordion" id="accordionExample">
                                                        <div className="filter-set-content">
                                                            <div className="filter-set-content-head">
                                                                <Link
                                                                    href="#"
                                                                    data-bs-toggle="collapse"
                                                                    data-bs-target="#collapseTwo"
                                                                    aria-expanded="false"
                                                                    aria-controls="collapseTwo"
                                                                >
                                                                    Name
                                                                    <i className="fa-solid fa-chevron-right" />
                                                                </Link>
                                                            </div>
                                                            <div
                                                                className="filter-set-contents accordion-collapse collapse show"
                                                                id="collapseTwo"
                                                                data-bs-parent="#accordionExample"
                                                            >
                                                                <ul>
                                                                    <li>
                                                                        <div className="input-block dash-search-input w-100">
                                                                            <input
                                                                                type="text"
                                                                                className="form-control"
                                                                                placeholder="Search"
                                                                            />
                                                                            <span className="search-icon">
                                                                                <i className="fa-solid fa-magnifying-glass" />
                                                                            </span>
                                                                        </div>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="filter-set-content">
                                                            <div className="filter-set-content-head">
                                                                <Link
                                                                    href="#"
                                                                    data-bs-toggle="collapse"
                                                                    data-bs-target="#collapseOne"
                                                                    aria-expanded="true"
                                                                    aria-controls="collapseOne"
                                                                >
                                                                    Appointment Type
                                                                    <i className="fa-solid fa-chevron-right" />
                                                                </Link>
                                                            </div>
                                                            <div
                                                                className="filter-set-contents accordion-collapse collapse show"
                                                                id="collapseOne"
                                                                data-bs-parent="#accordionExample"
                                                            >
                                                                <ul>
                                                                    <li>
                                                                        <div className="filter-checks">
                                                                            <label className="checkboxs">
                                                                                <input type="checkbox" defaultChecked />
                                                                                <span className="checkmarks" />
                                                                                <span className="check-title">
                                                                                    All Type
                                                                                </span>
                                                                            </label>
                                                                        </div>
                                                                    </li>
                                                                    <li>
                                                                        <div className="filter-checks">
                                                                            <label className="checkboxs">
                                                                                <input type="checkbox" />
                                                                                <span className="checkmarks" />
                                                                                <span className="check-title">
                                                                                    Video Call
                                                                                </span>
                                                                            </label>
                                                                        </div>
                                                                    </li>
                                                                    <li>
                                                                        <div className="filter-checks">
                                                                            <label className="checkboxs">
                                                                                <input type="checkbox" />
                                                                                <span className="checkmarks" />
                                                                                <span className="check-title">
                                                                                    Audio Call
                                                                                </span>
                                                                            </label>
                                                                        </div>
                                                                    </li>
                                                                    <li>
                                                                        <div className="filter-checks">
                                                                            <label className="checkboxs">
                                                                                <input type="checkbox" />
                                                                                <span className="checkmarks" />
                                                                                <span className="check-title">
                                                                                    Chat
                                                                                </span>
                                                                            </label>
                                                                        </div>
                                                                    </li>
                                                                    <li>
                                                                        <div className="filter-checks">
                                                                            <label className="checkboxs">
                                                                                <input type="checkbox" />
                                                                                <span className="checkmarks" />
                                                                                <span className="check-title">
                                                                                    Direct Visit
                                                                                </span>
                                                                            </label>
                                                                        </div>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                        <div className="filter-set-content">
                                                            <div className="filter-set-content-head">
                                                                <Link
                                                                    href="#"
                                                                    data-bs-toggle="collapse"
                                                                    data-bs-target="#collapseThree"
                                                                    aria-expanded="false"
                                                                    aria-controls="collapseThree"
                                                                >
                                                                    Visit Type
                                                                    <i className="fa-solid fa-chevron-right" />
                                                                </Link>
                                                            </div>
                                                            <div
                                                                className="filter-set-contents accordion-collapse collapse show"
                                                                id="collapseThree"
                                                                data-bs-parent="#accordionExample"
                                                            >
                                                                <ul>
                                                                    <li>
                                                                        <div className="filter-checks">
                                                                            <label className="checkboxs">
                                                                                <input type="checkbox" defaultChecked />
                                                                                <span className="checkmarks" />
                                                                                <span className="check-title">
                                                                                    All Visit
                                                                                </span>
                                                                            </label>
                                                                        </div>
                                                                    </li>
                                                                    <li>
                                                                        <div className="filter-checks">
                                                                            <label className="checkboxs">
                                                                                <input type="checkbox" />
                                                                                <span className="checkmarks" />
                                                                                <span className="check-title">
                                                                                    General
                                                                                </span>
                                                                            </label>
                                                                        </div>
                                                                    </li>
                                                                    <li>
                                                                        <div className="filter-checks">
                                                                            <label className="checkboxs">
                                                                                <input type="checkbox" />
                                                                                <span className="checkmarks" />
                                                                                <span className="check-title">
                                                                                    Consultation
                                                                                </span>
                                                                            </label>
                                                                        </div>
                                                                    </li>
                                                                    <li>
                                                                        <div className="filter-checks">
                                                                            <label className="checkboxs">
                                                                                <input type="checkbox" />
                                                                                <span className="checkmarks" />
                                                                                <span className="check-title">
                                                                                    Follow-up
                                                                                </span>
                                                                            </label>
                                                                        </div>
                                                                    </li>
                                                                    <li>
                                                                        <div className="filter-checks">
                                                                            <label className="checkboxs">
                                                                                <input type="checkbox" />
                                                                                <span className="checkmarks" />
                                                                                <span className="check-title">
                                                                                    Direct Visit
                                                                                </span>
                                                                            </label>
                                                                        </div>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="filter-reset-btns">
                                                        <Link
                                                            href={all_routes.patientAppointments}
                                                            className="btn btn-light"
                                                        >
                                                            Reset
                                                        </Link>
                                                        <Link
                                                            href={all_routes.patientAppointments}
                                                            className="btn btn-primary"
                                                        >
                                                            Filter Now
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="tab-content appointment-tab-content">
                                <div
                                    className="tab-pane fade show active"
                                    id="pills-upcoming"
                                    role="tabpanel"
                                    aria-labelledby="pills-upcoming-tab"
                                >
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientUpcomingAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-21.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0001</p>
                                                        <h6>
                                                            <Link href={all_routes.patientUpcomingAppointments}>
                                                                Dr Edalin
                                                            </Link>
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
                                                    <li>Video Call</li>
                                                </ul>
                                            </li>
                                            <li className="mail-info-patient">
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
                                            </li>
                                            <li className="appointment-action">
                                                <ul>
                                                    <li>
                                                        <Link href={all_routes.patientUpcomingAppointments}>
                                                            <i className="isax isax-eye4" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-messages-25" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-close-circle5" />
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link href="#" className="btn btn-md btn-primary-gradient">
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Attend
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientUpcomingAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-13.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0002</p>
                                                        <h6>
                                                            <Link href={all_routes.patientUpcomingAppointments}>
                                                                Dr.Shanta
                                                            </Link>
                                                            <span className="badge new-tag">New</span>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    05 Nov 2024 11.50 AM
                                                </p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>General Visit</li>
                                                    <li>Audio Call</li>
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
                                                        +1 832 891 8403
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-action">
                                                <ul>
                                                    <li>
                                                        <Link href={all_routes.patientUpcomingAppointments}>
                                                            <i className="isax isax-eye4" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-messages-25" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-close-circle5" />
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link href="#" className="btn btn-md btn-primary-gradient">
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Attend
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientUpcomingAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-14.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0003</p>
                                                        <h6>
                                                            <Link href={all_routes.patientUpcomingAppointments}>
                                                                Dr.John
                                                            </Link>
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
                                                        <Link href={all_routes.patientUpcomingAppointments}>
                                                            <i className="isax isax-eye4" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-messages-25" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-close-circle5" />
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link href="#" className="btn btn-md btn-primary-gradient">
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Attend
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientUpcomingAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-15.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0004</p>
                                                        <h6>
                                                            <Link href={all_routes.patientUpcomingAppointments}>
                                                                Dr.Susan
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    18 Oct 2024 12.20 PM
                                                </p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>General Visit</li>
                                                    <li>Direct Visit</li>
                                                </ul>
                                            </li>
                                            <li className="mail-info-patient">
                                                <ul>
                                                    <li>
                                                        <i className="isax isax-sms5" />
                                                        susan@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 584 920 7183
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-action">
                                                <ul>
                                                    <li>
                                                        <Link href={all_routes.patientUpcomingAppointments}>
                                                            <i className="isax isax-eye4" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-messages-25" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-close-circle5" />
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link href="#" className="btn btn-md btn-primary-gradient">
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Attend
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientUpcomingAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-16.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0005</p>
                                                        <h6>
                                                            <Link href={all_routes.patientUpcomingAppointments}>
                                                                Dr.Juliet
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    10 Oct 2024 11.30 AM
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
                                                        juliet@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 059 327 6729
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-action">
                                                <ul>
                                                    <li>
                                                        <Link href={all_routes.patientUpcomingAppointments}>
                                                            <i className="isax isax-eye4" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-messages-25" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-close-circle5" />
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link href="#" className="btn btn-md btn-primary-gradient">
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Attend
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientUpcomingAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-17.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0006</p>
                                                        <h6>
                                                            <Link href={all_routes.patientUpcomingAppointments}>
                                                                Dr.Joseph
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    26 Sep 2024 10.20 AM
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
                                                        joseph@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 278 402 7103
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-action">
                                                <ul>
                                                    <li>
                                                        <Link href={all_routes.patientUpcomingAppointments}>
                                                            <i className="isax isax-eye4" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-messages-25" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-close-circle5" />
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link href="#" className="btn btn-md btn-primary-gradient">
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Attend
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientUpcomingAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-18.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0007</p>
                                                        <h6>
                                                            <Link href={all_routes.patientUpcomingAppointments}>
                                                                Dr.Victoria
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    14 Sep 2024 08.10 AM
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
                                                        victoria@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 638 278 0249
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-action">
                                                <ul>
                                                    <li>
                                                        <Link href={all_routes.patientUpcomingAppointments}>
                                                            <i className="isax isax-eye4" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-messages-25" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-close-circle5" />
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link href="#" className="btn btn-md btn-primary-gradient">
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Attend
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientUpcomingAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-19.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0008</p>
                                                        <h6>
                                                            <Link href={all_routes.patientUpcomingAppointments}>
                                                                Dr.Benjamin
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    03 Sep 2024 06.00 PM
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
                                                        benjamin@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 261 039 1873
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-action">
                                                <ul>
                                                    <li>
                                                        <Link href={all_routes.patientUpcomingAppointments}>
                                                            <i className="isax isax-eye4" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-messages-25" />
                                                        </Link>
                                                    </li>
                                                    <li>
                                                        <Link href="#">
                                                            <i className="isax isax-close-circle5" />
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link href="#" className="btn btn-md btn-primary-gradient">
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Attend
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Pagination */}
                                    <div className="pagination dashboard-pagination">
                                        <ul>
                                            <li>
                                                <Link href="#" className="page-link prev">
                                                    Prev
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link">
                                                    1
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link active">
                                                    2
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link">
                                                    3
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link">
                                                    4
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link next">
                                                    Next
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Pagination */}
                                </div>
                                <div
                                    className="tab-pane fade"
                                    id="pills-cancel"
                                    role="tabpanel"
                                    aria-labelledby="pills-cancel-tab"
                                >
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCancelAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-21.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt00011</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCancelAppointments}>
                                                                Dr Edalin
                                                            </Link>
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
                                                    <li>Video Call</li>
                                                </ul>
                                            </li>
                                            <li className="mail-info-patient">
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
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link
                                                    href={all_routes.patientCancelAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Reschedule
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCancelAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-13.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0002</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCancelAppointments}>
                                                                Dr.Shanta
                                                            </Link>
                                                            <span className="badge new-tag">New</span>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    05 Nov 2024 11.50 AM
                                                </p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>General Visit</li>
                                                    <li>Audio Call</li>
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
                                                        +1 832 891 8403
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link
                                                    href={all_routes.patientCancelAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Reschedule
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCancelAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-14.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0003</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCancelAppointments}>
                                                                Dr.John
                                                            </Link>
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
                                            <li className="appointment-detail-btn">
                                                <Link
                                                    href={all_routes.patientCancelAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Reschedule
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCancelAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-15.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0004</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCancelAppointments}>
                                                                Dr.Susan
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    18 Oct 2024 12.20 PM
                                                </p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>General Visit</li>
                                                    <li>Direct Visit</li>
                                                </ul>
                                            </li>
                                            <li className="mail-info-patient">
                                                <ul>
                                                    <li>
                                                        <i className="isax isax-sms5" />
                                                        susan@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 584 920 7183
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link
                                                    href={all_routes.patientCancelAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Reschedule
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCancelAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-16.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0005</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCancelAppointments}>
                                                                Dr.Juliet
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    10 Oct 2024 11.30 AM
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
                                                        juliet@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 059 327 6729
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link
                                                    href={all_routes.patientCancelAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Reschedule
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCancelAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-17.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0006</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCancelAppointments}>
                                                                Dr.Joseph
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    26 Sep 2024 10.20 AM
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
                                                        joseph@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 278 402 7103
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link
                                                    href={all_routes.patientCancelAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Reschedule
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCancelAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-18.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0007</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCancelAppointments}>
                                                                Dr.Victoria
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    14 Sep 2024 08.10 AM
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
                                                        victoria@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 059 327 6729
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link
                                                    href={all_routes.patientCancelAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Reschedule
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCancelAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-19.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0008</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCancelAppointments}>
                                                                Dr.Benjamin
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    03 Sep 2024 06.00 PM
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
                                                        benjamin@example.com
                                                    </li>
                                                    <li>
                                                        <i className="isax isax-call5" />
                                                        +1 261 039 1873
                                                    </li>
                                                </ul>
                                            </li>
                                            <li className="appointment-detail-btn">
                                                <Link
                                                    href={all_routes.patientCancelAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    <i className="isax isax-calendar-tick5 me-1" />
                                                    Reschedule
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Pagination */}
                                    <div className="pagination dashboard-pagination">
                                        <ul>
                                            <li>
                                                <Link href="#" className="page-link prev">
                                                    Prev
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link">
                                                    1
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link active">
                                                    2
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link">
                                                    3
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link">
                                                    4
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link">
                                                    ...
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link next">
                                                    Next
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Pagination */}
                                </div>
                                <div
                                    className="tab-pane fade"
                                    id="pills-complete"
                                    role="tabpanel"
                                    aria-labelledby="pills-complete-tab"
                                >
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCompletedAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-21.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0001</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCompletedAppointments}>
                                                                Dr Edalin
                                                            </Link>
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
                                                    <li>Video Call</li>
                                                </ul>
                                            </li>
                                            <li>
                                                <Link
                                                    href="#"
                                                    className="text-decoration-underline"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#add_review"
                                                >
                                                    Add Review
                                                </Link>
                                            </li>
                                            <li className="appointment-detail-btn d-flex align-items-center gap-3 flex-wrap">
                                                <Link href={all_routes.mapGrid} className="btn btn-md btn-dark">
                                                    Book Again
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                                <Link
                                                    href={all_routes.patientCompletedAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    View Details
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCompletedAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-13.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0002</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCompletedAppointments}>
                                                                Dr.Shanta
                                                            </Link>
                                                            <span className="badge new-tag">New</span>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    05 Nov 2024 11.50 AM
                                                </p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>General Visit</li>
                                                    <li>Audio Call</li>
                                                </ul>
                                            </li>
                                            <li>
                                                <Link
                                                    href="#"
                                                    className="text-decoration-underline"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#view_review"
                                                >
                                                    View Review
                                                </Link>
                                            </li>
                                            <li className="appointment-detail-btn d-flex align-items-center gap-3 flex-wrap">
                                                <Link href={all_routes.mapGrid} className="btn btn-md btn-dark">
                                                    Book Again
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                                <Link
                                                    href={all_routes.patientCompletedAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    View Details
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCompletedAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-14.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0003</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCompletedAppointments}>
                                                                Dr.John
                                                            </Link>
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
                                            <li>
                                                <Link
                                                    href="#"
                                                    className="text-decoration-underline"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#view_review"
                                                >
                                                    View Review
                                                </Link>
                                            </li>
                                            <li className="appointment-detail-btn d-flex align-items-center gap-3 flex-wrap">
                                                <Link href={all_routes.mapGrid} className="btn btn-md btn-dark">
                                                    Book Again
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                                <Link
                                                    href={all_routes.patientCompletedAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    View Details
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCompletedAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-15.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0004</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCompletedAppointments}>
                                                                Dr.Susan
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    18 Oct 2024 12.20 PM
                                                </p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>General Visit</li>
                                                    <li>Direct Visit</li>
                                                </ul>
                                            </li>
                                            <li>
                                                <Link
                                                    href="#"
                                                    className="text-decoration-underline"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#view_review"
                                                >
                                                    View Review
                                                </Link>
                                            </li>
                                            <li className="appointment-detail-btn d-flex align-items-center gap-3 flex-wrap">
                                                <Link href={all_routes.mapGrid} className="btn btn-md btn-dark">
                                                    Book Again
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                                <Link
                                                    href={all_routes.patientCompletedAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    View Details
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCompletedAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-16.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0005</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCompletedAppointments}>
                                                                Dr.Juliet
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    10 Oct 2024 11.30 AM
                                                </p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>General Visit</li>
                                                    <li>Chat</li>
                                                </ul>
                                            </li>
                                            <li>
                                                <Link
                                                    href="#"
                                                    className="text-decoration-underline"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#view_review"
                                                >
                                                    View Review
                                                </Link>
                                            </li>
                                            <li className="appointment-detail-btn d-flex align-items-center gap-3 flex-wrap">
                                                <Link href={all_routes.mapGrid} className="btn btn-md btn-dark">
                                                    Book Again
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                                <Link
                                                    href={all_routes.patientCompletedAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    View Details
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCompletedAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-17.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0006</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCompletedAppointments}>
                                                                Dr.Joseph
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    26 Sep 2024 10.20 AM
                                                </p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>General Visit</li>
                                                    <li>Chat</li>
                                                </ul>
                                            </li>
                                            <li>
                                                <Link
                                                    href="#"
                                                    className="text-decoration-underline"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#view_review"
                                                >
                                                    View Review
                                                </Link>
                                            </li>
                                            <li className="appointment-detail-btn d-flex align-items-center gap-3 flex-wrap">
                                                <Link href={all_routes.mapGrid} className="btn btn-md btn-dark">
                                                    Book Again
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                                <Link
                                                    href={all_routes.patientCompletedAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    View Details
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCompletedAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-18.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0007</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCompletedAppointments}>
                                                                Dr.Victoria
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    14 Sep 2024 08.10 AM
                                                </p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>General Visit</li>
                                                    <li>Chat</li>
                                                </ul>
                                            </li>
                                            <li>
                                                <Link
                                                    href="#"
                                                    className="text-decoration-underline"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#view_review"
                                                >
                                                    View Review
                                                </Link>
                                            </li>
                                            <li className="appointment-detail-btn d-flex align-items-center gap-3 flex-wrap">
                                                <Link href={all_routes.mapGrid} className="btn btn-md btn-dark">
                                                    Book Again
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                                <Link
                                                    href={all_routes.patientCompletedAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    View Details
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Appointment List */}
                                    <div className="appointment-wrap">
                                        <ul>
                                            <li>
                                                <div className="patinet-information">
                                                    <Link href={all_routes.patientCompletedAppointments}>
                                                        <ImageWithBasePath
                                                            src="assets/img/doctors/doctor-thumb-19.jpg"
                                                            alt="User Image"
                                                        />
                                                    </Link>
                                                    <div className="patient-info">
                                                        <p>#Apt0008</p>
                                                        <h6>
                                                            <Link href={all_routes.patientCompletedAppointments}>
                                                                Dr.Benjamin
                                                            </Link>
                                                        </h6>
                                                    </div>
                                                </div>
                                            </li>
                                            <li className="appointment-info">
                                                <p>
                                                    <i className="isax isax-clock5" />
                                                    03 Sep 2024 06.00 PM
                                                </p>
                                                <ul className="d-flex apponitment-types">
                                                    <li>General Visit</li>
                                                    <li>Video Call</li>
                                                </ul>
                                            </li>
                                            <li>
                                                <Link
                                                    href="#"
                                                    className="text-decoration-underline"
                                                    data-bs-toggle="modal"
                                                    data-bs-target="#view_review"
                                                >
                                                    View Review
                                                </Link>
                                            </li>
                                            <li className="appointment-detail-btn d-flex align-items-center gap-3 flex-wrap">
                                                <Link href={all_routes.mapGrid} className="btn btn-md btn-dark">
                                                    Book Again
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                                <Link
                                                    href={all_routes.patientCompletedAppointments}
                                                    className="btn btn-md btn-primary-gradient"
                                                >
                                                    View Details
                                                    <i className="isax isax-arrow-right-3 ms-1" />
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Appointment List */}
                                    {/* Pagination */}
                                    <div className="pagination dashboard-pagination">
                                        <ul>
                                            <li>
                                                <Link href="#" className="page-link prev">
                                                    Prev
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link">
                                                    1
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link active">
                                                    2
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link">
                                                    3
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link">
                                                    4
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="#" className="page-link next">
                                                    Next
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                    {/* /Pagination */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* /Page Content */}
            <AppointmentModal />
        </>


    )
}

export default PatientAppointmentComponent