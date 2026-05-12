import CommonDatePicker from "@/components/common-date-picker/commonDatePicker";
import PatientSidebar from "@/components/custom-sidebar/patientSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";



const MedicalDetailsComponent = () => {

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
                  <li className="breadcrumb-item active">Vitals</li>
                </ol>
                <h2 className="breadcrumb-title">Vitals</h2>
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
                <h3>Vitals</h3>
              </div>
              <div className="dashboard-card w-100 medical-details-item">
                <div className="dashboard-card-head medical-detail-head">
                  <div className="header-title">
                    <h6>Latest Updated Vitals</h6>
                  </div>
                  <div className="latest-update">
                    <p>
                      <i className="isax isax-calendar-tick5 me-2" />
                      Last update on : 24Mar 2023
                    </p>
                  </div>
                </div>
                <div className="dashboard-card-body">
                  <div className="row row-gap-3">
                    <div className="col-xl-2 col-lg-4 col-md-6">
                      <div className="health-records icon-red mb-0">
                        <span>
                          <i className="fa-solid fa-syringe" />
                          Blood Pressure
                        </span>
                        <h3>100 mg/dl</h3>
                      </div>
                    </div>
                    <div className="col-xl-2 col-lg-4 col-md-6">
                      <div className="health-records icon-orange mb-0">
                        <span>
                          <i className="fa-solid fa-heart" />
                          Heart Rate
                        </span>
                        <h3>140 Bpm</h3>
                      </div>
                    </div>
                    <div className="col-xl-2 col-lg-4 col-md-6">
                      <div className="health-records icon-dark-blue mb-0">
                        <span>
                          <i className="fa-solid fa-notes-medical" />
                          Glucose Level
                        </span>
                        <h3>70 - 90</h3>
                      </div>
                    </div>
                    <div className="col-xl-2 col-lg-4 col-md-6">
                      <div className="health-records icon-amber mb-0">
                        <span>
                          <i className="fa-solid fa-temperature-high" />
                          Body Temprature
                        </span>
                        <h3>37.5 C</h3>
                      </div>
                    </div>
                    <div className="col-xl-2 col-lg-4 col-md-6">
                      <div className="health-records icon-purple mb-0">
                        <span>
                          <i className="fa-solid fa-user-pen" />
                          BMI{" "}
                        </span>
                        <h3>20.1 kg/m2</h3>
                      </div>
                    </div>
                    <div className="col-xl-2 col-lg-4 col-md-6">
                      <div className="health-records icon-blue mb-0">
                        <span>
                          <i className="fa-solid fa-highlighter" />
                          SPo2
                        </span>
                        <h3>96%</h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dashboard-header border-0 m-0">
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
                <Link
                  href="#add-med-record"
                  className="btn btn-md btn-primary-gradient rounded-pill"
                  data-bs-toggle="modal"
                >
                  Add Vitals
                </Link>
              </div>
              <div className="row">
                <div className="col-md-12">
                  <div className="custom-table">
                    <div className="table-responsive">
                      <table className="table table-center mb-0">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Patient Name</th>
                            <th>BMI</th>
                            <th>Heart Rate</th>
                            <th>FBC Status</th>
                            <th>Weight</th>
                            <th>Added on</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <Link
                                className="link-primary"
                                href="#"
                                data-bs-toggle="modal"
                                data-bs-target="#med-detail"
                              >
                                #MD1236
                              </Link>
                            </td>
                            <td>
                              <h2 className="table-avatar">
                                <Link
                                  href={all_routes.patientProfileSettings}
                                  className="avatar avatar-sm me-2"
                                >
                                  <ImageWithBasePath
                                    className="avatar-img rounded-3"
                                    src="assets/img/doctors-dashboard/profile-06.jpg"
                                    alt="User Image"
                                  />
                                </Link>
                                <Link href={all_routes.doctorProfile1}>Hendrita Kearns</Link>
                              </h2>
                            </td>
                            <td>23.5</td>
                            <td>89</td>
                            <td>140</td>
                            <td>74Kg</td>
                            <td>22 Mar 2024</td>
                            <td>
                              <div className="action-item">
                                <Link
                                  href="#"
                                  data-bs-toggle="modal"
                                  data-bs-target="#med-detail"
                                >
                                  <i className="isax isax-link-2" />
                                </Link>
                                <Link
                                  href="#"
                                  data-bs-toggle="modal"
                                  data-bs-target="#edit-med-record"
                                >
                                  <i className="isax isax-edit-2" />
                                </Link>
                                <Link
                                  href="#"
                                  data-bs-toggle="modal"
                                  data-bs-target="#delete_modal"
                                >
                                  <i className="isax isax-trash" />
                                </Link>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}

      {/* Add Medical Detail */}
      <div className="modal fade custom-modals" id="add-med-record">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add Vitals</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <form>
              <div className="modal-body pb-0">
                <div className="timing-modal">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          BMI <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Heart Rate <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Weight <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          FBC <span className="text-danger">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="mb-3">
                        <label className="col-form-label">
                          Date <span className="text-danger">*</span>
                        </label>
                        <CommonDatePicker />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <div className="modal-btn text-end">
                  <Link
                    href="#"
                    className="btn btn-md btn-dark rounded-pill"
                    data-bs-toggle="modal"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-md btn-primary-gradient rounded-pill"
                  >
                    Add Details
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* /Add Medical Detail */}
      {/* Edit Medical Detail */}
      <div className="modal fade custom-modals" id="edit-med-record">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Edit Medical Details</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <form>
              <div className="modal-body">
                <div className="timing-modal">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          BMI <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue="20.1 kg/m2"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Heart Rate <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue="140 Bpm"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Weight <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue={300}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          FBC <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue="70 - 90"
                        />
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="mb-3">
                        <label className="col-form-label">
                          Date <span className="text-danger">*</span>
                        </label>
                        <CommonDatePicker />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <div className="modal-btn text-end">
                  <Link
                    href="#"
                    className="btn btn-md btn-dark rounded-pill"
                    data-bs-toggle="modal"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-md btn-primary-gradient rounded-pill"
                  >
                    Save Details
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* /Edit Medical Detail */}
      {/* Medical Detail */}
      <div className="modal fade custom-modals" id="med-detail">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Vital Details</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <form>
              <div className="modal-body pb-0">
                <div className="med-detail-patient">
                  <div className="med-patient">
                    <span>
                      <ImageWithBasePath
                        src="assets/img/doctors-dashboard/profile-06.jpg"
                        alt="Img"
                      />
                    </span>
                    <div className="name-detail">
                      <h5>Hendrita Kearns</h5>
                      <ul>
                        <li>Age : 42 </li>
                        <li>Female</li>
                        <li>AB+ve</li>
                      </ul>
                    </div>
                  </div>
                  <div className="date-cal">
                    <p>
                      <span>
                        <i className="isax isax-calendar-tick5 me-1" />
                        Last Updated
                      </span>
                      24 Mar 2024
                    </p>
                  </div>
                </div>
                <div className="med-detail-item pb-3">
                  <div className="row">
                    <div className="col-md-6 col-lg-4">
                      <div className="health-records icon-red">
                        <span>
                          <i className="fa-solid fa-syringe" />
                          Blood Pressure
                        </span>
                        <h3>100 mg/dl</h3>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                      <div className="health-records icon-orange">
                        <span>
                          <i className="fa-solid fa-heart" />
                          Heart Rate
                        </span>
                        <h3>140 Bpm</h3>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                      <div className="health-records icon-dark-blue">
                        <span>
                          <i className="fa-solid fa-notes-medical" />
                          Glucose Level
                        </span>
                        <h3>70 - 90</h3>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                      <div className="health-records icon-amber mb-0">
                        <span>
                          <i className="fa-solid fa-temperature-high" />
                          Body Temprature
                        </span>
                        <h3>37.5 C</h3>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                      <div className="health-records icon-purple mb-0">
                        <span>
                          <i className="fa-solid fa-user-pen" />
                          BMI{" "}
                        </span>
                        <h3>20 kg/m2</h3>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-4">
                      <div className="health-records icon-blue mb-0">
                        <span>
                          <i className="fa-solid fa-highlighter" />
                          SPo2
                        </span>
                        <h3>96%</h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* /Medical Detail */}
      {/* Delete */}
      <div className="modal fade custom-modals" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-body p-4 text-center">
              <form>
                <span className="del-icon mb-2 mx-auto">
                  <i className="isax isax-trash" />
                </span>
                <h3 className="mb-2">Delete Vital</h3>
                <p className="mb-3">Are you sure you want to delete this vital?</p>
                <div className="d-flex justify-content-center flex-wrap gap-3">
                  <Link
                    href="#"
                    className="btn btn-md btn-dark rounded-pill"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-md btn-primary-gradient rounded-pill"
                  >
                    Yes Delete
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/* /Delete */}
      {/* start offcanvas */}
      <div
        className="offcanvas offcanvas-top search_popup"
        tabIndex={-1}
        id="search_popup"
      >
        <div className="offcanvas-header">
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          >
            <i className="isax isax-close-circle" />
          </button>
        </div>
        <div className="offcanvas-body">
          <div className="support-item-three w-50">
            <input
              type="text"
              className="inpts"
              placeholder="Search Your Keywords"
            />
            <Link href="#" className="submit btn">
              {" "}
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
      </div>
      {/* end offcanvas */}
      {/* start offcanvas */}
      <div
        className="offcanvas offcanvas-offset offcanvas-end support_popup"
        tabIndex={-1}
        id="support_item"
      >
        <div className="offcanvas-header">
          <Link href={all_routes.home}>
            <ImageWithBasePath src="assets/img/logo.svg" alt="logo" className="img-fluid logo" />
          </Link>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          >
            <i className="isax isax-close-circle" />
          </button>
        </div>
        <div className="offcanvas-body">
          {/* Item 1 */}
          <div className="about-popup-item">
            <h3 className="title">About Doccure</h3>
            <p>
              Modern healthcare platform designed to simplify the way patients
              connect with doctors, clinics &amp; medical services.
            </p>
            <div className="about-img d-flex align-items-center gap-2 justify-content-between">
              <Link href="assets/img/banner/about-img-1.jpg" data-fancybox="gallery">
                <ImageWithBasePath
                  src="assets/img/banner/about-img-1.jpg"
                  alt="about-img-1"
                  className="img-fluid"
                />
              </Link>
              <Link href="assets/img/banner/about-img-2.jpg" data-fancybox="gallery">
                <ImageWithBasePath
                  src="assets/img/banner/about-img-2.jpg"
                  alt="about-img-1"
                  className="img-fluid"
                />
              </Link>
              <Link href="assets/img/banner/about-img-3.jpg" data-fancybox="gallery">
                <ImageWithBasePath
                  src="assets/img/banner/about-img-3.jpg"
                  alt="about-img-1"
                  className="img-fluid"
                />
              </Link>
            </div>
          </div>
          {/* Item 2 */}
          <div className="about-popup-item">
            <h3 className="title">Our Locations</h3>
            <div className="loction-item mb-3">
              <h4 className="title">California</h4>
              <p className="location">1250 Sunset, Los Angeles, CA</p>
            </div>
            <div className="loction-item">
              <h4 className="title">Los Angeles</h4>
              <p className="location">669 Boulevard, Los Angeles</p>
            </div>
          </div>
          {/* Item 3 */}
          <div className="about-popup-item">
            <h3 className="title">Contact Information</h3>
            <div className="support-item mb-3">
              <div className="avatar avatar-lg bg-primary rounded-circle">
                <i className="isax isax-messages-3" />
              </div>
              <div>
                <p className="title">General Inquiries</p>
                <h5 className="link">info@example.com</h5>
              </div>
            </div>
            <div className="support-item">
              <div className="avatar avatar-lg bg-primary rounded-circle">
                <i className="isax isax-call-calling" />
              </div>
              <div>
                <p className="title">Emergency Cases</p>
                <h5 className="link">+1 24565 89856</h5>
              </div>
            </div>
          </div>
          {/* Item 3 */}
          <div className="about-popup-item border-0">
            <h3 className="title">Follow Us</h3>
            <ul className="d-flex align-items-center gap-2 social-iyem">
              <li>
                <Link href="#" className="social-icon">
                  <i className="fa-brands fa-facebook" />
                </Link>
              </li>
              <li>
                <Link href="#" className="social-icon">
                  <i className="fa-brands fa-x-twitter" />
                </Link>
              </li>
              <li>
                <Link href="#" className="social-icon">
                  <i className="fa-brands fa-instagram" />
                </Link>
              </li>
              <li>
                <Link href="#" className="social-icon">
                  <i className="fa-brands fa-linkedin" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/offcanvas-bg.png"
          alt="element"
          className="element-01"
        />
      </div>
      {/* end offcanvas */}

    </>

  );
};

export default MedicalDetailsComponent;
