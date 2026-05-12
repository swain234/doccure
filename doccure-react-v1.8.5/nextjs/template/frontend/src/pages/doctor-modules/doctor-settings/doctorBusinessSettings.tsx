import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import DoctorSettingsTab from "./doctorSettingsTab";
import { all_routes } from "@/routes/all_routes";
import CommonTimePicker from "@/components/common-time-pickers/CommonTimePicker";
import Link from "next/link";

const DoctorBusinessSettingsComponents = () => {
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
                  <li className="breadcrumb-item active">Doctor Profile</li>
                </ol>
                <h2 className="breadcrumb-title">Doctor Profile</h2>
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
              {/* Profile Settings */}
              <div className="dashboard-header">
                <h3>Profile Settings</h3>
              </div>
              {/* Settings List */}
              <DoctorSettingsTab />
              {/* /Settings List */}
              <div className="dashboard-header border-0 mb-0">
                <h3>Business Hours</h3>
              </div>
              <form>
                <div className="business-wrap">
                  <h4>Select Business days</h4>
                  <ul className="business-nav">
                    <li>
                      <Link
                        href="#"
                        className="tab-link active"
                        data-tab="day-monday"
                      >
                        Monday
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="tab-link active"
                        data-tab="day-tuesday"
                      >
                        Tuesday
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="tab-link active"
                        data-tab="day-wednesday"
                      >
                        Wednesday
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="tab-link active"
                        data-tab="day-thursday"
                      >
                        Thursday
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="#"
                        className="tab-link active"
                        data-tab="day-friday"
                      >
                        Friday
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="tab-link" data-tab="day-saturday">
                        Saturday
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="tab-link" data-tab="day-sunday">
                        Sunday
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="accordions business-info" id="list-accord">
                  {/* Business Hours */}
                  <div
                    className="user-accordion-item tab-items active"
                    id="day-monday"
                  >
                    <Link
                      href="#"
                      className="accordion-wrap"
                      data-bs-toggle="collapse"
                      data-bs-target="#monday"
                    >
                      Monday<span className="edit">Edit</span>
                    </Link>
                    <div
                      className="accordion-collapse collapse show"
                      id="monday"
                      data-bs-parent="#list-accord"
                    >
                      <div className="content-collapse pb-0">
                        <div className="row align-items-center">
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                From <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                                <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                To <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                               <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Business Hours */}
                  {/* Business Hours */}
                  <div
                    className="user-accordion-item tab-items active"
                    id="day-tuesday"
                  >
                    <Link
                      href="#"
                      className="accordion-wrap collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#tuesday"
                    >
                      Tuesday<span className="edit">Edit</span>
                    </Link>
                    <div
                      className="accordion-collapse collapse"
                      id="tuesday"
                      data-bs-parent="#list-accord"
                    >
                      <div className="content-collapse pb-0">
                        <div className="row align-items-center">
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                From <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                               <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                To <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                               <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Business Hours */}
                  {/* Business Hours */}
                  <div
                    className="user-accordion-item tab-items active"
                    id="day-wednesday"
                  >
                    <Link
                      href="#"
                      className="accordion-wrap collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#wednesday"
                    >
                      Wednesday<span className="edit">Edit</span>
                    </Link>
                    <div
                      className="accordion-collapse collapse"
                      id="wednesday"
                      data-bs-parent="#list-accord"
                    >
                      <div className="content-collapse pb-0">
                        <div className="row align-items-center">
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                From <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                              <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                To <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                               <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Business Hours */}
                  {/* Business Hours */}
                  <div
                    className="user-accordion-item tab-items active"
                    id="day-thursday"
                  >
                    <Link
                      href="#"
                      className="accordion-wrap collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#thursday"
                    >
                      Thursday<span className="edit">Edit</span>
                    </Link>
                    <div
                      className="accordion-collapse collapse"
                      id="thursday"
                      data-bs-parent="#list-accord"
                    >
                      <div className="content-collapse pb-0">
                        <div className="row align-items-center">
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                From <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                                <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                To <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                                <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Business Hours */}
                  {/* Business Hours */}
                  <div
                    className="user-accordion-item tab-items active"
                    id="day-friday"
                  >
                    <Link
                      href="#"
                      className="accordion-wrap collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#friday"
                    >
                      Friday<span className="edit">Edit</span>
                    </Link>
                    <div
                      className="accordion-collapse collapse"
                      id="friday"
                      data-bs-parent="#list-accord"
                    >
                      <div className="content-collapse pb-0">
                        <div className="row align-items-center">
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                From <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                               <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                To <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                               <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Business Hours */}
                  {/* Business Hours */}
                  <div
                    className="user-accordion-item tab-items"
                    id="day-saturday"
                  >
                    <Link
                      href="#"
                      className="accordion-wrap collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#saturday"
                    >
                      Saturday<span className="edit">Edit</span>
                    </Link>
                    <div
                      className="accordion-collapse collapse"
                      id="saturday"
                      data-bs-parent="#list-accord"
                    >
                      <div className="content-collapse pb-0">
                        <div className="row align-items-center">
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                From <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                                <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                To <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                               <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Business Hours */}
                  {/* Business Hours */}
                  <div
                    className="user-accordion-item tab-items"
                    id="day-sunday"
                  >
                    <Link
                      href="#"
                      className="accordion-wrap collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target="#sunday"
                    >
                      Sunday<span className="edit">Edit</span>
                    </Link>
                    <div
                      className="accordion-collapse collapse"
                      id="sunday"
                      data-bs-parent="#list-accord"
                    >
                      <div className="content-collapse pb-0">
                        <div className="row align-items-center">
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                From <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                               <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-wrap">
                              <label className="col-form-label">
                                To <span className="text-danger">*</span>
                              </label>
                              <div className="form-icon">
                               <CommonTimePicker />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Business Hours */}
                </div>
                <div className="modal-btn text-end">
                  <Link href="#" className="btn btn-gray">
                    Cancel
                  </Link>
                  <button type="submit" className="btn btn-primary prime-btn">
                    Save Changes
                  </button>
                </div>
              </form>
              {/* /Profile Settings */}
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
    </>
  );
};

export default DoctorBusinessSettingsComponents;
