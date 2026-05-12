"use client";
import CommonSelect from "@/components/common-select/commonSelect";
import DoctorSidebar from "@/components/custom-sidebar/doctorSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import {  Category2, SubCategory } from "@/core/data/json/selectOption";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";


const DoctorAddBlog = () => {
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
                  <li className="breadcrumb-item active">Add Blog</li>
                </ol>
                <h2 className="breadcrumb-title">Add Blog</h2>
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
            <div className="col-lg-4 col-xl-3 theiaStickySidebar">
              {/* Profile Sidebar */}
              <DoctorSidebar />
              {/* /Profile Sidebar */}
            </div>
            <div className="col-lg-8 col-xl-9">
              <div className="doc-review review-listing custom-edit-service">
                <div className="row mb-5">
                  <div className="col">
                    <ul className="nav nav-tabs nav-tabs-solid">
                      <li className="nav-item">
                        <Link className="nav-link" href={all_routes.doctorBlog}>
                          Acitive Blog
                        </Link>
                      </li>
                      <li className="nav-item">
                        <Link
                          className="nav-link"
                          href={all_routes.doctorPendingBlog}
                        >
                          Pending Blog
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="col-auto">
                    <Link
                      className="btn btn-primary btn-sm"
                      href={all_routes.doctorAddBlog}
                    >
                      <i className="fas fa-plus me-1" /> Add Blog
                    </Link>
                  </div>
                </div>
                {/* Add Blog */}
                <div className="card">
                  <div className="card-body">
                    <h3 className="pb-3">Add Blog</h3>
                    <form
                      method="post"
                      encType="multipart/form-data"
                      autoComplete="off"
                      id="update_service"
                    >
                      <input
                        type="hidden"
                        name="csrf_token_name"
                        defaultValue="0146f123a4c7ae94253b39bca6bd5a5e"
                      />
                      <div className="service-fields mb-3">
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="mb-3">
                              <label className="mb-2">
                                Blog Title{" "}
                                <span className="text-danger">*</span>
                              </label>
                              <input
                                type="hidden"
                                name="service_id"
                                id="service_id"
                                defaultValue={18}
                              />
                              <input
                                className="form-control"
                                type="text"
                                name="service_title"
                                id="service_title"
                                defaultValue="Doccure – Making your clinic painless visit?"
                                required
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="service-fields mb-3">
                        <div className="row">
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <label className="mb-2">
                                Category <span className="text-danger">*</span>
                              </label>
                              <CommonSelect
                                options={Category2}
                                className="select"
                                defaultValue={Category2[2]}
                              />
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <label className="mb-2">
                                Sub Category{" "}
                                <span className="text-danger">*</span>
                              </label>
                              <CommonSelect
                                options={SubCategory}
                                className="select"
                                defaultValue={SubCategory[0]}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="service-fields mb-3">
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="mb-3">
                              <label className="mb-2">
                                Descriptions{" "}
                                <span className="text-danger">*</span>
                              </label>
                              <textarea
                                id="about"
                                className="form-control service-desc"
                                name="about"
                                defaultValue={"note."}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="service-fields mb-3">
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="service-upload">
                              <i className="fas fa-cloud-upload-alt" />
                              <span>Upload Blog Images *</span>
                              <input
                                type="file"
                                name="images[]"
                                id="images"
                                multiple
                                accept="image/jpeg, image/png, image/gif"
                              />
                            </div>
                            <div id="uploadPreview">
                              <ul className="upload-wrap">
                                <li>
                                  <div className=" upload-images">
                                    <ImageWithBasePath
                                      alt="Blog Image"
                                      src="assets/img/img-01.jpg"
                                    />
                                  </div>
                                </li>
                                <li>
                                  <div className=" upload-images">
                                    <ImageWithBasePath
                                      alt="Blog Image"
                                      src="assets/img/img-02.jpg"
                                    />
                                  </div>
                                </li>
                                <li>
                                  <div className=" upload-images">
                                    <ImageWithBasePath
                                      alt="Blog Image"
                                      src="assets/img/img-03.jpg"
                                    />
                                  </div>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="service-fields mb-3">
                        <div className="row">
                          <div className="col-lg-12">
                            <div className="mb-3">
                              <label className="mb-2">
                                Video id <span className="text-danger">*</span>
                              </label>
                              <input
                                type="hidden"
                                name="video_id"
                                id="video_id"
                                defaultValue={18}
                              />
                              <input
                                className="form-control"
                                type="text"
                                name="video_id1"
                                id="video_id1"
                                defaultValue="Rf34rhkWW1"
                                required
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="submit-section">
                        <button
                          className="btn btn-primary submit-btn"
                          type="submit"
                          name="form_submit"
                          value="submit"
                        >
                          Submit
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
                {/* /Add Blog */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
    </>
  );
};

export default DoctorAddBlog;
