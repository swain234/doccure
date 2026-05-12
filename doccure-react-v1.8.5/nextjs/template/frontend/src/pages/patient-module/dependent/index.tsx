
import PatientSidebar from "@/components/custom-sidebar/patientSidebar";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import "react-datepicker/src/stylesheets/datepicker.scss";
import DependentModal from "./modal/dependentModal";
import Link from "next/link";

const DependentComponent = () => {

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
                    Dependants
                  </li>
                  <li className="breadcrumb-item">Patient</li>
                </ol>
                <h2 className="breadcrumb-title active">Dependants</h2>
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
                <h3>Dependants</h3>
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
                  href="#"
                  className="btn btn-md btn-primary-gradient rounded-pill"
                  data-bs-toggle="modal"
                  data-bs-target="#add_dependent"
                >
                  Add Dependants
                </Link>
              </div>
              {/* Depeendent Item */}
              <div className="dependent-wrap">
                <div className="dependent-info">
                  <div className="patinet-information">
                    <Link href={all_routes.patientProfile}>
                      <ImageWithBasePath
                        src="assets/img/dependent/dependent-01.jpg"
                        alt="User Image"
                      />
                    </Link>
                    <div className="patient-info">
                      <h5>Laura</h5>
                      <ul>
                        <li>Mother</li>
                        <li>Female</li>
                        <li>58 years 20 days</li>
                      </ul>
                    </div>
                  </div>
                  <div className="blood-info">
                    <p>Blood Group</p>
                    <h6>AB+ve</h6>
                  </div>
                </div>
                <div className="dependent-status">
                  <div className="status-toggle">
                    <input
                      type="checkbox"
                      id="status_1"
                      className="check"
                      defaultChecked
                    />
                    <label htmlFor="status_1" className="checktoggle">
                      checkbox
                    </label>
                  </div>
                  <Link
                    href="#"
                    className="edit-icon me-2"
                    data-bs-toggle="modal"
                    data-bs-target="#edit_dependent"
                  >
                    <i className="isax isax-edit-2" />
                  </Link>
                  <Link
                    href="#"
                    className="edit-icon"
                    data-bs-toggle="modal"
                    data-bs-target="#delete_modal"
                  >
                    <i className="isax isax-trash" />
                  </Link>
                </div>
              </div>
              {/* /Depeendent Item */}
              {/* Depeendent Item */}
              <div className="dependent-wrap">
                <div className="dependent-info">
                  <div className="patinet-information">
                    <Link href={all_routes.patientProfile}>
                      <ImageWithBasePath
                        src="assets/img/dependent/dependent-02.jpg"
                        alt="User Image"
                      />
                    </Link>
                    <div className="patient-info">
                      <h5>Mathew</h5>
                      <ul>
                        <li>Father</li>
                        <li>Male</li>
                        <li>59 years 15 days</li>
                      </ul>
                    </div>
                  </div>
                  <div className="blood-info">
                    <p>Blood Group</p>
                    <h6>AB+ve</h6>
                  </div>
                </div>
                <div className="dependent-status">
                  <div className="status-toggle">
                    <input
                      type="checkbox"
                      id="status_2"
                      className="check"
                      defaultChecked
                    />
                    <label htmlFor="status_2" className="checktoggle">
                      checkbox
                    </label>
                  </div>
                  <Link
                    href="#"
                    className="edit-icon me-2"
                    data-bs-toggle="modal"
                    data-bs-target="#edit_dependent"
                  >
                    <i className="isax isax-edit-2" />
                  </Link>
                  <Link
                    href="#"
                    className="edit-icon"
                    data-bs-toggle="modal"
                    data-bs-target="#delete_modal"
                  >
                    <i className="isax isax-trash" />
                  </Link>
                </div>
              </div>
              {/* /Depeendent Item */}
              {/* Depeendent Item */}
              <div className="dependent-wrap">
                <div className="dependent-info">
                  <div className="patinet-information">
                    <Link href={all_routes.patientProfile}>
                      <ImageWithBasePath
                        src="assets/img/dependent/dependent-03.jpg"
                        alt="User Image"
                      />
                    </Link>
                    <div className="patient-info">
                      <h5>Christopher</h5>
                      <ul>
                        <li>Brother</li>
                        <li>Male</li>
                        <li>32 years 6 Months</li>
                      </ul>
                    </div>
                  </div>
                  <div className="blood-info">
                    <p>Blood Group</p>
                    <h6>A+ve</h6>
                  </div>
                </div>
                <div className="dependent-status">
                  <div className="status-toggle">
                    <input
                      type="checkbox"
                      id="status_3"
                      className="check"
                      defaultChecked
                    />
                    <label htmlFor="status_3" className="checktoggle">
                      checkbox
                    </label>
                  </div>
                  <Link
                    href="#"
                    className="edit-icon me-2"
                    data-bs-toggle="modal"
                    data-bs-target="#edit_dependent"
                  >
                    <i className="isax isax-edit-2" />
                  </Link>
                  <Link
                    href="#"
                    className="edit-icon"
                    data-bs-toggle="modal"
                    data-bs-target="#delete_modal"
                  >
                    <i className="isax isax-trash" />
                  </Link>
                </div>
              </div>
              {/* /Depeendent Item */}
              {/* Depeendent Item */}
              <div className="dependent-wrap">
                <div className="dependent-info">
                  <div className="patinet-information">
                    <Link href={all_routes.patientProfile}>
                      <ImageWithBasePath
                        src="assets/img/dependent/dependent-04.jpg"
                        alt="User Image"
                      />
                    </Link>
                    <div className="patient-info">
                      <h5>Elisa</h5>
                      <ul>
                        <li>Sister</li>
                        <li>Female</li>
                        <li>28 years 4 Months</li>
                      </ul>
                    </div>
                  </div>
                  <div className="blood-info">
                    <p>Blood Group</p>
                    <h6>B+ve</h6>
                  </div>
                </div>
                <div className="dependent-status">
                  <div className="status-toggle checked">
                    <input type="checkbox" id="status_4" className="check" />
                    <label htmlFor="status_4" className="checktoggle">
                      checkbox
                    </label>
                  </div>
                  <Link
                    href="#"
                    className="edit-icon me-2"
                    data-bs-toggle="modal"
                    data-bs-target="#edit_dependent"
                  >
                    <i className="isax isax-edit-2" />
                  </Link>
                  <Link
                    href="#"
                    className="edit-icon"
                    data-bs-toggle="modal"
                    data-bs-target="#delete_modal"
                  >
                    <i className="isax isax-trash" />
                  </Link>
                </div>
              </div>
              {/* /Depeendent Item */}
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
      <DependentModal />
    </>

  );
};

export default DependentComponent;
