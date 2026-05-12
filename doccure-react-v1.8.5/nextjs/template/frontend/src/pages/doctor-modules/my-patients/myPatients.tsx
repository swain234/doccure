"use client";
import PredefinedDatePicker from "@/components/common-date-range-picker/PredefinedDatePicker";
import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";


const MyPatientsComponent = () => {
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
                    Doctor
                  </li>
                  <li className="breadcrumb-item active">My Patients</li>
                </ol>
                <h2 className="breadcrumb-title">My Patients</h2>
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
              <DoctorSidebar />
              {/* /Profile Sidebar */}
            </div>
            <div className="col-lg-8 col-xl-9">
              <div className="dashboard-header">
                <h3>My Patients</h3>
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
                        Active<span>200</span>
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
                        InActive<span>22</span>
                      </button>
                    </li>
                  </ul>
                </div>
                <div className="filter-head">
                  <PredefinedDatePicker />
                <div
                    ref={wrapperRef}
                    className={`form-sorts dropdown ${
                      open ? "table-filter-show" : ""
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
                              href={all_routes.appointments}
                              className="btn btn-light"
                            >
                              Reset
                            </Link>
                            <Link
                              href={all_routes.appointments}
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
              <div className="tab-content appointment-tab-content grid-patient">
                <div
                  className="tab-pane fade show active"
                  id="pills-upcoming"
                  role="tabpanel"
                  aria-labelledby="pills-upcoming-tab"
                >
                  <div className="row">
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-01.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0001</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Adrian
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 42</li>
                                    <li>Male</li>
                                    <li>AB+</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              11 Nov 2024 10.45 AM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              Alabama, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking <span>27 Feb 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-02.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0002</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Kelly Stevens
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 37</li>
                                    <li>Female</li>
                                    <li>O+</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              05 Nov 2024 11.50 AM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              San Diego, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>20 Mar 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-03.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0003</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Samuel James
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 43</li>
                                    <li>Male</li>
                                    <li>B+</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              27 Oct 2024 09.30 AM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              Chicago, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>12 Mar 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-04.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0004</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Catherine Gracey
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 36</li>
                                    <li>Female</li>
                                    <li>AB-</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              18 Oct 2024 12.20 PM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              Los Angeles, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>27 Feb 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-05.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0005</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Robert Miller
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 38</li>
                                    <li>Male</li>
                                    <li>A+</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              10 Oct 2024 11.30 AM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              Dallas, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>18 Feb 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-06.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0006</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Anderea Kearns
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 40</li>
                                    <li>Female</li>
                                    <li>B-</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              26 Sep 2024 10.20 AM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              San Francisco, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>11 Feb 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-07.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0007</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Peter Anderson
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 30</li>
                                    <li>Male</li>
                                    <li>A-</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              14 Sep 2024 08.10 AM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              Austin, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>25 Jan 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-08.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0008</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Emily Musick
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 32</li>
                                    <li>Female</li>
                                    <li>O-</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              03 Sep 2024 06.00 PM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              Nashville, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>13 Jan 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-01.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0009</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Darrell Tan
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 31</li>
                                    <li>Male</li>
                                    <li>AB+</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              25 Aug 2024 10.45 AM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              San Antonio, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>03 Jan 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    <div className="col-md-12">
                      <div className="loader-item text-center">
                        <Link href="#" className="btn btn-load">
                          Load More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="pills-cancel"
                  role="tabpanel"
                  aria-labelledby="pills-cancel-tab"
                >
                  <div className="row">
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-06.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0006</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Anderea Kearns
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 40</li>
                                    <li>Female</li>
                                    <li>B-</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              26 Sep 2024 10.20 AM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              San Francisco, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>11 Feb 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-01.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0009</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Darrell Tan
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 31</li>
                                    <li>Male</li>
                                    <li>AB+</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              25 Aug 2024 10.45 AM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              San Antonio, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>03 Jan 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link href={all_routes.patientProfile}>
                                  <ImageWithBasePath
                                    src="assets/img/doctors-dashboard/profile-04.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0004</p>
                                  <h6>
                                    <Link href={all_routes.patientProfile}>
                                      Catherine Gracey
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 36</li>
                                    <li>Female</li>
                                    <li>AB-</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="isax isax-clock5" />
                              18 Oct 2024 12.20 PM
                            </p>
                            <p className="mb-0">
                              <i className="isax isax-location5" />
                              Los Angeles, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>27 Feb 2024</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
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
        </div>
      </div>
      {/* /Page Content */}
    </>
  );
};

export default MyPatientsComponent;
