"use client";
import SearchList from "./searchList";
import "react-datepicker/src/stylesheets/datepicker.scss";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import CommonDatePicker from "@/components/common-date-picker/commonDatePicker";
import Link from "next/link";
import CommonSelect from "@/components/common-select/commonSelect";
import { Clinic, Reviews, Speciality,Doctors,Hospitals } from "@/core/data/json/selectOption";
import { useState } from "react";

const SearchDoctorComponent = () => {
  const [showFilters, setShowFilters] = useState(false);
  return (
    <div>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar overflow-visible">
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
                  <li className="breadcrumb-item">Doctor</li>
                  <li className="breadcrumb-item active">Doctor Grid</li>
                </ol>
                <h2 className="breadcrumb-title">Doctor Grid</h2>
              </nav>
            </div>
          </div>
          <div className="bg-primary-gradient rounded-pill doctors-search-box">
            <div className="search-box-one rounded-pill">
              <form>
                <div className="search-input search-line">
                  <i className="isax isax-hospital5 bficon" />
                  <div className=" mb-0">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search for Doctors, Hospitals, Clinics"
                    />
                  </div>
                </div>
                <div className="search-input search-map-line">
                  <i className="isax isax-location5" />
                  <div className=" mb-0">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Location"
                    />
                  </div>
                </div>
                <div className="doc-search-input">
                  <CommonDatePicker />
                </div>
                <div className="form-search-btn">
                  <button
                    className="btn btn-primary d-inline-flex align-items-center rounded-pill"
                    type="submit"
                  >
                    <i className="isax isax-search-normal-15 me-2" />
                    Search
                  </button>
                </div>
              </form>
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
      <div className="content">
        <div className="container">
          <>
            <div className="row">
              <div className="col-md-6">
                <div className="mb-4">
                  <h3 className="main-title">
                    Showing <span className="text-secondary">450</span> Doctors For You
                  </h3>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex align-items-center justify-content-end mb-4">
                  <div className="doctor-filter-availability me-3">
                    <p>Availability</p>
                    <div className="status-toggle status-tog">
                      <input type="checkbox" id="status_6" className="check" />
                      <label htmlFor="status_6" className="checktoggle">
                        checkbox
                      </label>
                    </div>
                  </div>
                  <Link
                    href="#"
                    className="btn btn-sm head-icon me-3"
                    id="filter_search"
                     onClick={() => setShowFilters(!showFilters)}
                  >
                    <i className="isax isax-sort" />
                  </Link>
                  <div className="dropdown header-dropdown">
                    <Link
                      className="dropdown-toggle sort-dropdown"
                      data-bs-toggle="dropdown"
                      href="#"
                      aria-expanded="false"
                    >
                      <span>Sort By</span>Price (Low to High)
                    </Link>
                    <div className="dropdown-menu dropdown-menu-end">
                      <Link href="#" className="dropdown-item">
                        Price (Low to High)
                      </Link>
                      <Link href="#" className="dropdown-item">
                        Price (High to Low)
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div id="filter_inputs" style={{ display: showFilters ? "block" : "none" }}>
              <div className="row align-items-center gy-3">
                <div className="col-lg-9 mb-4">
                  <div className="row gx-3">
                    <div className="col-md col-sm-4 col-6">
                      <div>
                       <CommonSelect
                          options={Speciality}
                          className="select"
                          defaultValue={Speciality[0]}
                        />
                      </div>
                    </div>
                    <div className="col-md col-sm-4 col-6">
                      <div>
                       <CommonSelect
                          options={Hospitals}
                          className="select"
                          defaultValue={Hospitals[0]}
                        />
                      </div>
                    </div>
                    <div className="col-md col-sm-4 col-6">
                      <div>
                        <CommonSelect
                          options={Doctors}
                          className="select"
                          defaultValue={Doctors[0]}
                        />
                      </div>
                    </div>
                    <div className="col-md col-sm-4 col-6">
                      <div>
                        <CommonSelect
                          options={Reviews}
                          className="select"
                          defaultValue={Reviews[0]}
                        />
                      </div>
                    </div>
                    <div className="col-md col-sm-4 col-6">
                      <div>
                        <CommonSelect
                          options={Clinic}
                          className="select"
                          defaultValue={Clinic[0]}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-3 mb-4">
                  <div className="text-end">
                    <Link
                      href="#"
                      className="fw-medium text-secondary text-decoration-underline"
                    >
                      Clear All
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </>

          <SearchList />
        </div>
      </div>
    </div>
  );
};

export default SearchDoctorComponent;
