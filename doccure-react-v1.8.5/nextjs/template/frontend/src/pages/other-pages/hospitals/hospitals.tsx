import CommonSelect from "@/components/common-select/commonSelect";
import ImageWithBasePath from "@/components/image-with-base-path";
import { America } from "@/core/data/json/selectOption";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const HospitalsComponents = () => {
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
                  <li className="breadcrumb-item active">Hospitals</li>
                </ol>
                <h2 className="breadcrumb-title">Hospitals</h2>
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
      {/* Terms */}
      <div className="content doctor-content">
        <div className="container">
          {/* Hospital Tabs */}
          <nav className="settings-tab hospital-tab">
            <ul
              className="nav nav-tabs-bottom justify-content-center "
              role="tablist"
            >
              <li className="nav-item" role="presentation">
                <Link className="nav-link active" href={all_routes.hospitals}>
                  Hospitals
                </Link>
              </li>
              <li className="nav-item" role="presentation">
                <Link className="nav-link" href={all_routes.speciality}>
                  Specialities
                </Link>
              </li>
              <li className="nav-item" role="presentation">
                <Link className="nav-link" href={all_routes.clinics}>
                  Clinics
                </Link>
              </li>
            </ul>
          </nav>
          {/* /Hospital Tabs */}
          {/* Show Result */}
          <div className="card">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between flex-wrap result-wrap gap-3">
                <h5>
                  Showing <span className="text-secondary">450</span> Hospitals
                  For You
                </h5>
                <div className="d-flex align-items-center flex-wrap gap-3">
                  <CommonSelect
                    options={America}
                    className="select"
                    defaultValue={America[0]}
                  />
                  <div className="input-block dash-search-input">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search Hospitals"
                    />
                    <span className="search-icon">
                      <i className="isax isax-search-normal" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* /Show Result */}
          <div className="d-flex align-items-center flex-wrap hospital-form">
            <div className="form-check d-flex align-items-center">
              <input
                className="form-check-input mt-0"
                type="radio"
                name="Radio"
                id="all-hospital"
                defaultValue="all-hospital"
                defaultChecked
              />
              <label
                className="form-check-label fs-14 fw-medium ms-2"
                htmlFor="all-hospital"
              >
                All Hospitals
              </label>
            </div>
            <div className="form-check d-flex align-items-center">
              <input
                className="form-check-input mt-0"
                type="radio"
                name="Radio"
                id="virtual"
                defaultValue="virtual"
              />
              <label
                className="form-check-label fs-14 fw-medium ms-2"
                htmlFor="virtual"
              >
                Virtual
              </label>
            </div>
            <div className="form-check d-flex align-items-center">
              <input
                className="form-check-input mt-0"
                type="radio"
                name="Radio"
                id="appointment"
                defaultValue="appointment"
              />
              <label
                className="form-check-label fs-14 fw-medium ms-2"
                htmlFor="appointment"
              >
                Appointments
              </label>
            </div>
            <div className="form-check d-flex align-items-center">
              <input
                className="form-check-input mt-0"
                type="radio"
                name="Radio"
                id="clinic"
                defaultValue="clinic"
              />
              <label
                className="form-check-label fs-14 fw-medium ms-2"
                htmlFor="clinic"
              >
                Hospitals / Clinics
              </label>
            </div>
          </div>
          {/* All Hospitals */}
          <div className="all-hospital">
            <div className="row">
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href="#" className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-01.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Cleveland Clinic</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Minneapolis, MN
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-02.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        &nbsp;Apollo Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Philadelphia, PA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-03.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Asian Institute</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Piscataway, NJ
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-04.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Manipal North Side
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Albuquerque, NM
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-05.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Johns Hopkins Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Roswell, GA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-06.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Athol Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Chesterfield, IL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-07.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Austen Riggs Center
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Atlanta, GA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-08.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Baldpate Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Burbank, CA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-09.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Baystate Noble Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Lena, IL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-10.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Berkshire Medical Center
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Saginaw, MI
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-11.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Beverly Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Westchester, IL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-12.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Good Health City Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Santa Fe Springs, CA
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="loader-item text-center">
              <Link
                href="#"
                className="btn btn-primary d-inline-flex align-items-center"
              >
                <i className="isax isax-d-cube-scan me-2" />
                Load More 425 Hospitals
              </Link>
            </div>
          </div>
          {/* /All Hospitals */}
          {/* Virtual Hospitals */}
          <div className="virtual-hospital">
            <div className="row">
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-02.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        &nbsp;Apollo Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Philadelphia, PA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-01.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Cleveland Clinic</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Minneapolis, MN
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-04.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Manipal North Side
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Albuquerque, NM
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-03.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Asian Institute</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Piscataway, NJ
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-06.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Athol Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Chesterfield, IL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-05.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Johns Hopkins Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Roswell, GA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-07.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Austen Riggs Center
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Atlanta, GA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-08.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Baldpate Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Burbank, CA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-10.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Berkshire Medical Center
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Saginaw, MI
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-11.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Beverly Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Westchester, IL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-09.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Baystate Noble Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Lena, IL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-12.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Good Health City Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Santa Fe Springs, CA
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="loader-item text-center">
              <Link
                href="#"
                className="btn btn-primary d-inline-flex align-items-center"
              >
                <i className="isax isax-d-cube-scan me-2" />
                Load More 425 Hospitals
              </Link>
            </div>
          </div>
          {/* /Virtual Hospitals */}
          {/* Appointment Hospitals */}
          <div className="appointment-hospital">
            <div className="row">
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-03.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Asian Institute</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Piscataway, NJ
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-02.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        &nbsp;Apollo Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Philadelphia, PA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-04.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Manipal North Side
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Albuquerque, NM
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-05.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Johns Hopkins Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Roswell, GA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-01.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Cleveland Clinic</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Minneapolis, MN
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-07.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Austen Riggs Center
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Atlanta, GA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-08.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Baldpate Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Burbank, CA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-09.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Baystate Noble Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Lena, IL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-06.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Athol Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Chesterfield, IL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-10.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Berkshire Medical Center
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Saginaw, MI
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-11.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Beverly Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Westchester, IL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-12.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Good Health City Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Santa Fe Springs, CA
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="loader-item text-center">
              <Link
                href="#"
                className="btn btn-primary d-inline-flex align-items-center"
              >
                <i className="isax isax-d-cube-scan me-2" />
                Load More 425 Hospitals
              </Link>
            </div>
          </div>
          {/* /Appointment Hospitals */}
          {/* All Hospitals */}
          <div className="all-clinic">
            <div className="row">
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-05.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Johns Hopkins Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Roswell, GA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-01.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Cleveland Clinic</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Minneapolis, MN
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-06.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Athol Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Chesterfield, IL
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-07.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Austen Riggs Center
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Atlanta, GA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <div className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-08.svg"
                        alt="img"
                      />
                    </div>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Baldpate Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Burbank, CA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-10.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Berkshire Medical Center
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Saginaw, MI
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-12.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>
                        Good Health City Hospital
                      </Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Santa Fe Springs, CA
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="card hospital-item">
                  <div className="card-body text-center">
                    <Link href={all_routes.doctorsGrid} className="hospital-icon">
                      <ImageWithBasePath
                        src="assets/img/hospitals/hospital-11.svg"
                        alt="img"
                      />
                    </Link>
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Beverly Hospital</Link>
                    </h6>
                    <p className="fs-14 mb-0">
                      <i className="isax isax-location me-2" />
                      Westchester, IL
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="loader-item text-center">
              <Link
                href="#"
                className="btn btn-primary d-inline-flex align-items-center"
              >
                <i className="isax isax-d-cube-scan me-2" />
                Load More 425 Hospitals
              </Link>
            </div>
          </div>
          {/* /All Hospitals */}
        </div>
      </div>
      {/* /Terms */}
    </>
  );
};

export default HospitalsComponents;
