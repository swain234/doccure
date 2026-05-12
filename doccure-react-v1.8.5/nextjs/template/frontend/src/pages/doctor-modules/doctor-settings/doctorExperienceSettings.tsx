import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import DoctorSettingsTab from "./doctorSettingsTab";
import { all_routes } from "@/routes/all_routes";
import CommonSelect from "@/components/common-select/commonSelect";
import { Employement } from "@/core/data/json/selectOption";
import CommonDatePicker from "@/components/common-date-picker/commonDatePicker";
import ImageWithBasePath from "@/components/image-with-base-path";
import Link from "next/link";

const DoctorExperienceSettingsComponents = () => {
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
                <h3>Experience</h3>
                <ul>
                  <li>
                    <Link
                      href="#"
                      className="btn btn-primary prime-btn add-experiences"
                    >
                      Add New Experience
                    </Link>
                  </li>
                </ul>
              </div>
              <form>
                <div className="accordions experience-infos" id="list-accord">
                  {/* Experience1 Item */}
                  <div className="user-accordion-item">
                    <Link
                      href="#"
                      className="accordion-wrap"
                      data-bs-toggle="collapse"
                      data-bs-target="#experience1"
                    >
                      Experience<span>Delete</span>
                    </Link>
                    <div
                      className="accordion-collapse collapse show"
                      id="experience1"
                      data-bs-parent="#list-accord"
                    >
                      <div className="content-collapse">
                        <div className="add-service-info">
                          <div className="add-info">
                            <div className="row align-items-center">
                              <div className="col-md-12">
                                <div className="form-wrap mb-2">
                                  <div className="change-avatar img-upload">
                                    <div className="profile-img">
                                      <i className="fa-solid fa-file-image" />
                                    </div>
                                    <div className="upload-img">
                                      <h5>Hospital Logo</h5>
                                      <div className="imgs-load d-flex align-items-center">
                                        <div className="change-photo">
                                          Upload New
                                          <input
                                            type="file"
                                            className="upload"
                                          />
                                        </div>
                                        <Link href="#" className="upload-remove">
                                          Remove
                                        </Link>
                                      </div>
                                      <p className="form-text">
                                        Your Image should Below 4 MB, Accepted
                                        format jpg,png,svg
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Title
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Hospital{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Year of Experience{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Location{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Employement{" "}
                                  </label>
                                  <CommonSelect
                                    options={Employement}
                                    className="select"
                                    defaultValue={Employement[0]}
                                  />
                                </div>
                              </div>
                              <div className="col-lg-12">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Job Description{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <textarea
                                    className="form-control"
                                    rows={3}
                                    defaultValue={""}
                                  />
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Start Date{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <div className="form-icon">
                                   <CommonDatePicker placeholder="dd/mm/yyyy" />
                                  </div>
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    End Date{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <div className="form-icon">
                                   <CommonDatePicker placeholder="dd/mm/yyyy" />
                                  </div>
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    &nbsp;
                                  </label>
                                  <div className="form-check">
                                    <label className="form-check-label">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />{" "}
                                      I Currently Working Here
                                    </label>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="text-end">
                            <Link href="#" className="reset more-item">
                              Reset
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Experience1 Item */}
                  {/* Experience1 Item */}
                  <div className="user-accordion-item">
                    <Link
                      href="#"
                      className="collapsed accordion-wrap"
                      data-bs-toggle="collapse"
                      data-bs-target="#experience2"
                    >
                      Hill Medical Hospital, Newcastle (15 Mar 2021 - 24 Jan
                      2023 )<span>Delete</span>
                    </Link>
                    <div
                      className="accordion-collapse collapse"
                      id="experience2"
                      data-bs-parent="#list-accord"
                    >
                      <div className="content-collapse">
                        <div className="add-service-info">
                          <div className="add-info">
                            <div className="row align-items-center">
                              <div className="col-md-12">
                                <div className="form-wrap mb-2">
                                  <div className="change-avatar img-upload">
                                    <div className="profile-img">
                                      <i className="fa-solid fa-file-image" />
                                    </div>
                                    <div className="upload-img">
                                      <h5>Hospital Logo</h5>
                                      <div className="imgs-load d-flex align-items-center">
                                        <div className="change-photo">
                                          Upload New
                                          <input
                                            type="file"
                                            className="upload"
                                          />
                                        </div>
                                        <Link href="#" className="upload-remove">
                                          Remove
                                        </Link>
                                      </div>
                                      <p className="form-text">
                                        Your Image should Below 4 MB, Accepted
                                        format jpg,png,svg
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Title
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Hospital{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Year of Experience{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Location{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Employement{" "}
                                  </label>
                                  <CommonSelect
                                              options={Employement}
                                              className="select"
                                              defaultValue={Employement[0]}
                                            />
                                </div>
                              </div>
                              <div className="col-lg-12">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Job Description{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <textarea
                                    className="form-control"
                                    rows={3}
                                    defaultValue={""}
                                  />
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    Start Date{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <div className="form-icon">
                                 <CommonDatePicker placeholder="dd/mm/yyyy" />
                                  </div>
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    End Date{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <div className="form-icon">
                                   <CommonDatePicker placeholder="dd/mm/yyyy" />
                                  </div>
                                </div>
                              </div>
                              <div className="col-lg-4 col-md-6">
                                <div className="form-wrap">
                                  <label className="col-form-label">
                                    &nbsp;
                                  </label>
                                  <div className="form-check">
                                    <label className="form-check-label">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />{" "}
                                      I Currently Working Here
                                    </label>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="text-end">
                            <Link href="#" className="reset more-item">
                              Reset
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Experience1 Item */}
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

export default DoctorExperienceSettingsComponents;
