"use client";
import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import Modal from "./modal/modal";
import { clinicOptions } from "@/core/data/json/selectOption";
import SingleSelect from "@/components/multiple-Select/singleSelect";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const AvailableTimingsComponent = () => {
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
                  <li className="breadcrumb-item active">Available Timings</li>
                </ol>
                <h2 className="breadcrumb-title">Available Timings</h2>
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
                <h3>Available Timings</h3>
              </div>
              <div className="appointment-tabs">
                <ul className="nav available-nav">
                  <li className="nav-item" role="presentation">
                    <Link
                      className="nav-link active"
                      href="#"
                      data-bs-toggle="tab"
                      data-bs-target="#general-availability"
                    >
                      General Availability
                    </Link>
                  </li>
                  <li className="nav-item" role="presentation">
                    <Link
                      className="nav-link"
                      href="#"
                      data-bs-toggle="tab"
                      data-bs-target="#clinic-availability"
                    >
                      Clinic Availability
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="tab-content pt-0 timing-content">
                {/* General Availability */}
                <div
                  className="tab-pane fade show active"
                  id="general-availability"
                >
                  <div className="card custom-card">
                    <div className="card-body">
                      <div className="card-header">
                        <h3>Select Available Slots</h3>
                      </div>
                      <div className="available-tab">
                        <label className="form-label">
                          Select Available days
                        </label>
                        <ul className="nav">
                          <li>
                            <Link
                              href="#"
                              className="active"
                              data-bs-toggle="tab"
                              data-bs-target="#monday"
                            >
                              Monday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#tuesday"
                            >
                              Tuesday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#wednesday"
                            >
                              Wednesday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#thursday"
                            >
                              Thursday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#friday"
                            >
                              Friday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#saturday"
                            >
                              Saturday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#sunday"
                            >
                              Sunday
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div className="tab-content pt-0">
                        {/* Slot */}
                        <div className="tab-pane active show" id="monday">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Monday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <ul className="time-slots">
                                <li>
                                  <i className="isax isax-clock" />
                                  09:00 AM
                                </li>
                                <li>
                                  <i className="isax isax-clock" />
                                  09:30 AM
                                </li>
                                <li>
                                  <i className="isax isax-clock" />
                                  10:00 AM
                                </li>
                                <li>
                                  <i className="isax isax-clock" />
                                  10:30 AM
                                </li>
                                <li>
                                  <i className="isax isax-clock" />
                                  11:00 AM
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="tuesday">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Tuesday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="wednesday">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Wednesday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="thursday">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Thursday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="friday">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Friday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="saturday">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Saturday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="sunday">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Sunday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        <div className="form-wrap">
                          <label className="col-form-label">
                            Appointment Fees ($)
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            defaultValue={254}
                          />
                        </div>
                        <div className="modal-btn text-end">
                          <Link
                            href="#"
                            className="btn btn-gray"
                            data-bs-toggle="modal"
                            data-bs-dismiss="modal"
                          >
                            Cancel
                          </Link>
                          <button className="btn btn-primary prime-btn">
                            Save Changes
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /General Availability */}
                {/* Clinic Availability */}
                <div className="tab-pane fade" id="clinic-availability">
                  <div className="clinic-wrap">
                    <h5>Select Clinic</h5>
                    <div className="row">
                      <div className="col-md-6">
                        <SingleSelect
                          options={clinicOptions}
                          placeholder="Select Clinic"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="card custom-card">
                    <div className="card-body">
                      <div className="card-header">
                        <h3>Select Available Slots</h3>
                      </div>
                      <div className="available-tab">
                        <label className="form-label">
                          Select Available days
                        </label>
                        <ul className="nav">
                          <li>
                            <Link
                              href="#"
                              className="active"
                              data-bs-toggle="tab"
                              data-bs-target="#monday-slot"
                            >
                              Monday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#tuesday-slot"
                            >
                              Tuesday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#wednesday-slot"
                            >
                              Wedneday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#thursday-slot"
                            >
                              Thursday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#friday-slot"
                            >
                              Friday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#saturday-slot"
                            >
                              Saturday
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="#"
                              data-bs-toggle="tab"
                              data-bs-target="#sunday-slot"
                            >
                              Sunday
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div className="tab-content pt-0">
                        {/* Slot */}
                        <div className="tab-pane active show" id="monday-slot">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Monday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <ul className="time-slots">
                                <li>
                                  <i className="isax isax-clock" />
                                  09:00 AM
                                </li>
                                <li>
                                  <i className="isax isax-clock" />
                                  09:30 AM
                                </li>
                                <li className="slot-space">Space : 2</li>
                                <li>
                                  <i className="isax isax-clock" />
                                  10:30 AM
                                </li>
                                <li>
                                  <i className="isax isax-clock" />
                                  11:00 AM
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="tuesday-slot">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Tuesday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="wednesday-slot">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Wednesday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="thursday-slot">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Thursday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="friday-slot">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Friday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="saturday-slot">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Saturday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        {/* Slot */}
                        <div className="tab-pane fade" id="sunday-slot">
                          <div className="slot-box">
                            <div className="slot-header">
                              <h5>Sunday</h5>
                              <ul>
                                <li>
                                  <Link
                                    href="#"
                                    className="add-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_slot"
                                  >
                                    Add Slots
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    href="#"
                                    className="del-slot"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_slot"
                                  >
                                    Delete All
                                  </Link>
                                </li>
                              </ul>
                            </div>
                            <div className="slot-body">
                              <p>No Slots Available</p>
                            </div>
                          </div>
                        </div>
                        {/* /Slot */}
                        <div className="form-wrap">
                          <label className="col-form-label">
                            Appointment Fees ($)
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            defaultValue={254}
                          />
                        </div>
                        <div className="modal-btn text-end">
                          <Link
                            href="#"
                            className="btn btn-gray"
                            data-bs-toggle="modal"
                            data-bs-dismiss="modal"
                          >
                            Cancel
                          </Link>
                          <button className="btn btn-primary prime-btn">
                            Save Changes
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /Clinic Availability */}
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

export default AvailableTimingsComponent;
