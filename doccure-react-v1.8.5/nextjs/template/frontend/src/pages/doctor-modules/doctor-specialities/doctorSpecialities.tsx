"use client";
import CommonSelect from "@/components/common-select/commonSelect";
import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import { Service, Speciality } from "@/core/data/json/selectOption";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";


const DoctorSpecialitiesComponent = () => {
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
                    Spaciality &amp; Services
                  </li>
                </ol>
                <h2 className="breadcrumb-title">Spaciality &amp; Services</h2>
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
                <h3>Speciality &amp; Services</h3>
                <ul>
                  <li>
                    <Link
                      href="#"
                      className="btn btn-primary prime-btn add-speciality"
                    >
                      Add New Speciality
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="accordions" id="list-accord">
                {/* Spaciality Item */}
                <div className="user-accordion-item">
                  <Link
                    href="#"
                    className="accordion-wrap"
                    data-bs-toggle="collapse"
                    data-bs-target="#cardiology"
                  >
                    Cardiology<span>Delete</span>
                  </Link>
                  <div
                    className="accordion-collapse collapse show"
                    id="cardiology"
                    data-bs-parent="#list-accord"
                  >
                    <div className="content-collapse">
                      <div className="add-service-info">
                        <div className="add-info">
                          <div className="row">
                            <div className="col-md-4">
                              <div className="form-wrap">
                                <label className="form-label">
                                  Speciality{" "}
                                  <span className="text-danger">*</span>
                                </label>
                                <CommonSelect
                                  options={Speciality}
                                  className="select"
                                  defaultValue={Speciality[0]}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="row service-cont">
                            <div className="col-md-3">
                              <div className="form-wrap">
                                <label className="form-label">
                                  Service <span className="text-danger">*</span>
                                </label>
                                <CommonSelect
                                  options={Service}
                                  className="select"
                                  defaultValue={Service[0]}
                                />
                              </div>
                            </div>
                            <div className="col-md-2">
                              <div className="form-wrap">
                                <label className="form-label">
                                  Price ($){" "}
                                  <span className="text-danger">*</span>
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="454"
                                />
                              </div>
                            </div>
                            <div className="col-md-7">
                              <div className="d-flex align-items-center">
                                <div className="form-wrap w-100">
                                  <label className="form-label">
                                    About Service
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                                <div className="form-wrap ms-2">
                                  <label className="col-form-label d-block">
                                    &nbsp;
                                  </label>
                                  <Link href="#" className="trash-icon trash">
                                    Delete
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-end">
                          <Link href="#" className="add-serv more-item mb-0">
                            Add New Service
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /Spaciality Item */}
                {/* Spaciality Item */}
                <div className="user-accordion-item">
                  <Link
                    href="#"
                    className="accordion-wrap collapsed"
                    data-bs-toggle="collapse"
                    data-bs-target="#neurology"
                  >
                    Neurology<span>Delete</span>
                  </Link>
                  <div
                    className="accordion-collapse"
                    id="neurology"
                    data-bs-parent="#list-accord"
                  >
                    <div className="content-collapse">
                      <div className="add-service-info">
                        <div className="add-info">
                          <div className="row">
                            <div className="col-md-4">
                              <div className="form-wrap">
                                <label className="form-label">
                                  Speciality{" "}
                                  <span className="text-danger">*</span>
                                </label>
                                <CommonSelect
                                  options={Speciality}
                                  className="select"
                                  defaultValue={Speciality[1]}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="row service-cont">
                            <div className="col-md-3">
                              <div className="form-wrap">
                                <label className="form-label">
                                  Service <span className="text-danger">*</span>
                                </label>
                                <CommonSelect
                                  options={Service}
                                  className="select"
                                  defaultValue={Service[1]}
                                />
                              </div>
                            </div>
                            <div className="col-md-2">
                              <div className="form-wrap">
                                <label className="form-label">
                                  Price ($){" "}
                                  <span className="text-danger">*</span>
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="454"
                                />
                              </div>
                            </div>
                            <div className="col-md-7">
                              <div className="d-flex align-items-center">
                                <div className="form-wrap w-100">
                                  <label className="form-label">
                                    About Service
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                                <div className="form-wrap ms-2">
                                  <label className="col-form-label d-block">
                                    &nbsp;
                                  </label>
                                  <Link href="#" className="trash-icon trash">
                                    Delete
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-end">
                          <Link href="#" className="add-serv more-item mb-0">
                            Add New Service
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /Spaciality Item */}
                {/* Spaciality Item */}
                <div className="user-accordion-item">
                  <Link
                    href="#"
                    className="accordion-wrap collapsed"
                    data-bs-toggle="collapse"
                    data-bs-target="#urology"
                  >
                    Urology<span>Delete</span>
                  </Link>
                  <div
                    className="accordion-collapse"
                    id="urology"
                    data-bs-parent="#list-accord"
                  >
                    <div className="content-collapse">
                      <div className="add-service-info">
                        <div className="add-info">
                          <div className="row">
                            <div className="col-md-4">
                              <div className="form-wrap">
                                <label className="form-label">
                                  Speciality{" "}
                                  <span className="text-danger">*</span>
                                </label>
                                <CommonSelect
                                  options={Speciality}
                                  className="select"
                                  defaultValue={Speciality[2]}
                                />
                              </div>
                            </div>
                          </div>
                          <div className="row service-cont">
                            <div className="col-md-3">
                              <div className="form-wrap">
                                <label className="form-label">
                                  Service <span className="text-danger">*</span>
                                </label>
                                <CommonSelect
                                  options={Service}
                                  className="select"
                                  defaultValue={Service[2]}
                                />
                              </div>
                            </div>
                            <div className="col-md-2">
                              <div className="form-wrap">
                                <label className="form-label">
                                  Price ($){" "}
                                  <span className="text-danger">*</span>
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="454"
                                />
                              </div>
                            </div>
                            <div className="col-md-7">
                              <div className="d-flex align-items-center">
                                <div className="form-wrap w-100">
                                  <label className="form-label">
                                    About Service
                                  </label>
                                  <input type="text" className="form-control" />
                                </div>
                                <div className="form-wrap ms-2">
                                  <label className="col-form-label d-block">
                                    &nbsp;
                                  </label>
                                  <Link href="#" className="trash-icon trash">
                                    Delete
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-end">
                          <Link href="#" className="add-serv more-item mb-0">
                            Add New Service
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /Spaciality Item */}
              </div>
              <div className="modal-btn text-end">
                <Link href="#" className="btn btn-gray">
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
      {/* /Page Content */}
    </>
  );
};

export default DoctorSpecialitiesComponent;
