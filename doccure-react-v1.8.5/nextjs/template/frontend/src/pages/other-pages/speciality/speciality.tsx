import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const SpecialityComponents = () => {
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
              <li className="breadcrumb-item active">Specialties</li>
            </ol>
            <h2 className="breadcrumb-title">Specialties</h2>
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
  {/* Specialties */}
  <div className="content doctor-content">
    <div className="container">
      {/* Hospital Tabs */}
      <nav className="settings-tab hospital-tab">
        <ul
          className="nav nav-tabs-bottom justify-content-center "
          role="tablist"
        >
          <li className="nav-item" role="presentation">
            <Link className="nav-link" href={all_routes.hospitals}>
              Hospitals
            </Link>
          </li>
          <li className="nav-item" role="presentation">
            <Link className="nav-link active" href={all_routes.speciality}>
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
              Showing <span className="text-secondary">124</span> Specialities
              For You
            </h5>
            <div className="d-flex align-items-center flex-wrap gap-3">
              <div className="input-block dash-search-input">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search Specialities"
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
      <div className="row">
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-01.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Orthopedics</Link>
                    </h6>
                    <p className="fs-14 mb-0">151 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-02.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Neurology</Link>
                    </h6>
                    <p className="fs-14 mb-0">25 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-03.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Psychiatry</Link>
                    </h6>
                    <p className="fs-14 mb-0">121 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-04.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Endocrinology</Link>
                    </h6>
                    <p className="fs-14 mb-0">104 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-05.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Pulmonology</Link>
                    </h6>
                    <p className="fs-14 mb-0">41 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-06.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Urology</Link>
                    </h6>
                    <p className="fs-14 mb-0">39 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-07.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Cardiology</Link>
                    </h6>
                    <p className="fs-14 mb-0">254 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-08.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Adult Endocrinology</Link>
                    </h6>
                    <p className="fs-14 mb-0">99 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-09.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>General Medicine</Link>
                    </h6>
                    <p className="fs-14 mb-0">41 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-10.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>ENT</Link>
                    </h6>
                    <p className="fs-14 mb-0">37 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-11.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Fertility</Link>
                    </h6>
                    <p className="fs-14 mb-0">547 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div className="card speciality-item">
            <div className="card-body p-3">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href={all_routes.doctorsGrid} className="speciality-icon">
                    <ImageWithBasePath
                      src="assets/img/specialities/speciality-12.svg"
                      alt="img"
                    />
                  </Link>
                  <div className="ms-3">
                    <h6 className="mb-1">
                      <Link href={all_routes.doctorsGrid}>Family Medicine</Link>
                    </h6>
                    <p className="fs-14 mb-0">121 Doctors</p>
                  </div>
                </div>
                <Link href={all_routes.doctorsGrid} className="link-icon">
                  <i className="isax isax-arrow-right-3" />
                </Link>
              </div>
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
          Load More 15 Specialities
        </Link>
      </div>
    </div>
  </div>
  {/* /Specialties */}
</>

  )
}

export default SpecialityComponents