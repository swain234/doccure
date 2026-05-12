"use client";
import "bootstrap-daterangepicker/daterangepicker.css";
import { all_routes } from "@/routes/all_routes";
import ImageWithBasePath from "@/components/image-with-base-path";
import Link from "next/link";

const Booking1Component = () => {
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
                  <li className="breadcrumb-item active">Booking</li>
                </ol>
                <h2 className="breadcrumb-title">Booking</h2>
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
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="booking-doc-info">
                    <Link href={all_routes.doctorProfile1} className="booking-doc-img">
                      <ImageWithBasePath
                        src="assets/img/doctors/doctor-thumb-02.jpg"
                        alt="User Image"
                      />
                    </Link>
                    <div className="booking-info">
                      <h4>
                        <Link href={all_routes.doctorProfile1}>Dr. Darren Elder</Link>
                      </h4>
                      <div className="rating">
                        <i className="fas fa-star filled" />
                        <i className="fas fa-star filled" />
                        <i className="fas fa-star filled" />
                        <i className="fas fa-star filled" />
                        <i className="fas fa-star" />
                        <span className="d-inline-block average-rating">35</span>
                      </div>
                      <p className="text-muted mb-0">
                        <i className="fas fa-map-marker-alt" /> Newyork, USA
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-12 col-sm-4 col-md-6">
                  <h4 className="mb-1">11 November 2023</h4>
                  <p className="text-muted">Monday</p>
                </div>
                <div className="col-12 col-sm-8 col-md-6 text-sm-end">
                  <div className="bookingrange btn btn-white btn-sm mb-3">
                    <i className="far fa-calendar-alt me-2" />
                    <span />
                    <i className="fas fa-chevron-down ms-2" />
                  </div>
                </div>
              </div>
              {/* Schedule Widget */}
              <div className="card booking-schedule schedule-widget">
                {/* Schedule Header */}
                <div className="schedule-header">
                  <div className="row">
                    <div className="col-md-12">
                      {/* Day Slot */}
                      <div className="day-slot">
                        <ul>
                          <li className="left-arrow">
                            <Link href="javascript:void(0)">
                              <i className="fa fa-chevron-left" />
                            </Link>
                          </li>
                          <li>
                            <span>Mon</span>
                            <span className="slot-date">
                              11 Nov <small className="slot-year">2023</small>
                            </span>
                          </li>
                          <li>
                            <span>Tue</span>
                            <span className="slot-date">
                              12 Nov <small className="slot-year">2023</small>
                            </span>
                          </li>
                          <li>
                            <span>Wed</span>
                            <span className="slot-date">
                              13 Nov <small className="slot-year">2023</small>
                            </span>
                          </li>
                          <li>
                            <span>Thu</span>
                            <span className="slot-date">
                              14 Nov <small className="slot-year">2023</small>
                            </span>
                          </li>
                          <li>
                            <span>Fri</span>
                            <span className="slot-date">
                              15 Nov <small className="slot-year">2023</small>
                            </span>
                          </li>
                          <li>
                            <span>Sat</span>
                            <span className="slot-date">
                              16 Nov <small className="slot-year">2023</small>
                            </span>
                          </li>
                          <li>
                            <span>Sun</span>
                            <span className="slot-date">
                              17 Nov <small className="slot-year">2023</small>
                            </span>
                          </li>
                          <li className="right-arrow">
                            <Link href="javascript:void(0)">
                              <i className="fa fa-chevron-right" />
                            </Link>
                          </li>
                        </ul>
                      </div>
                      {/* /Day Slot */}
                    </div>
                  </div>
                </div>
                {/* /Schedule Header */}
                {/* Schedule Content */}
                <div className="schedule-cont">
                  <div className="row">
                    <div className="col-md-12">
                      {/* Time Slot */}
                      <div className="time-slot">
                        <ul className="clearfix">
                          <li>
                            <Link className="timing" href="#">
                              <span>9:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>10:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>11:00</span> <span>AM</span>
                            </Link>
                          </li>
                          <li>
                            <Link className="timing" href="#">
                              <span>9:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>10:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>11:00</span> <span>AM</span>
                            </Link>
                          </li>
                          <li>
                            <Link className="timing" href="#">
                              <span>9:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>10:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>11:00</span> <span>AM</span>
                            </Link>
                          </li>
                          <li>
                            <Link className="timing" href="#">
                              <span>9:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>10:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>11:00</span> <span>AM</span>
                            </Link>
                          </li>
                          <li>
                            <Link className="timing" href="#">
                              <span>9:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing selected" href="#">
                              <span>10:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>11:00</span> <span>AM</span>
                            </Link>
                          </li>
                          <li>
                            <Link className="timing" href="#">
                              <span>9:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>10:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>11:00</span> <span>AM</span>
                            </Link>
                          </li>
                          <li>
                            <Link className="timing" href="#">
                              <span>9:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>10:00</span> <span>AM</span>
                            </Link>
                            <Link className="timing" href="#">
                              <span>11:00</span> <span>AM</span>
                            </Link>
                          </li>
                        </ul>
                      </div>
                      {/* /Time Slot */}
                    </div>
                  </div>
                </div>
                {/* /Schedule Content */}
              </div>
              {/* /Schedule Widget */}
              {/* Submit Section */}
              <div className="submit-section proceed-btn text-end mb-0">
                <Link href={all_routes.checkout} className="btn btn-primary submit-btn">
                  Proceed to Pay
                </Link>
              </div>
              {/* /Submit Section */}
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
    </>

  );
};

export default Booking1Component;
