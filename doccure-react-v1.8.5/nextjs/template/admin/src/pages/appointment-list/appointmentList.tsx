"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const AppointmentListComponent = () => {
  return (
    <>
  {/* Page Wrapper */}
  <div className="page-wrapper">
    <div className="content container-fluid">
      {/* Page Header */}
      <div className="page-header">
        <div className="row">
          <div className="col-sm-12">
            <h3 className="page-title">Appointments</h3>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href={all_routes.adminDashboard}>Dashboard</Link>
              </li>
              <li className="breadcrumb-item active">Appointments</li>
            </ul>
          </div>
        </div>
      </div>
      {/* /Page Header */}
      <div className="row">
        <div className="col-md-12">
          {/* Recent Orders */}
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="datatable table table-hover table-center mb-0">
                  <thead>
                    <tr>
                      <th>Doctor Name</th>
                      <th>Speciality</th>
                      <th>Patient Name</th>
                      <th>Appointment Time</th>
                      <th>Status</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/doctors/doctor-thumb-01.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Dr. Ruby Perrin</Link>
                        </h2>
                      </td>
                      <td>Dental</td>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/patients/patient1.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Charlene Reed </Link>
                        </h2>
                      </td>
                      <td>
                        9 Nov 2023{" "}
                        <span className="text-primary d-block">
                          11.00 AM - 11.15 AM
                        </span>
                      </td>
                      <td>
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
                      </td>
                      <td>$200.00</td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/doctors/doctor-thumb-02.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Dr. Darren Elder</Link>
                        </h2>
                      </td>
                      <td>Dental</td>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/patients/patient2.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Travis Trimble </Link>
                        </h2>
                      </td>
                      <td>
                        5 Nov 2023{" "}
                        <span className="text-primary d-block">
                          11.00 AM - 11.35 AM
                        </span>
                      </td>
                      <td>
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
                      </td>
                      <td>$300.00</td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/doctors/doctor-thumb-03.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Dr. Deborah Angel</Link>
                        </h2>
                      </td>
                      <td>Cardiology</td>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/patients/patient3.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Carl Kelly</Link>
                        </h2>
                      </td>
                      <td>
                        11 Nov 2023{" "}
                        <span className="text-primary d-block">
                          12.00 PM - 12.15 PM
                        </span>
                      </td>
                      <td>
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
                      </td>
                      <td>$150.00</td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/doctors/doctor-thumb-04.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Dr. Sofia Brient</Link>
                        </h2>
                      </td>
                      <td>Urology</td>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/patients/patient4.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}> Michelle Fairfax</Link>
                        </h2>
                      </td>
                      <td>
                        7 Nov 2023{" "}
                        <span className="text-primary d-block">
                          1.00 PM - 1.20 PM
                        </span>
                      </td>
                      <td>
                        <div className="status-toggle">
                          <input
                            type="checkbox"
                            id="status_4"
                            className="check"
                          />
                          <label htmlFor="status_4" className="checktoggle">
                            checkbox
                          </label>
                        </div>
                      </td>
                      <td>$150.00</td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/doctors/doctor-thumb-05.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Dr. Marvin Campbell</Link>
                        </h2>
                      </td>
                      <td>Orthopaedics</td>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/patients/patient5.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Gina Moore</Link>
                        </h2>
                      </td>
                      <td>
                        15 Nov 2023{" "}
                        <span className="text-primary d-block">
                          1.00 PM - 1.15 PM
                        </span>
                      </td>
                      <td>
                        <div className="status-toggle">
                          <input
                            type="checkbox"
                            id="status_5"
                            className="check"
                            defaultChecked
                          />
                          <label htmlFor="status_5" className="checktoggle">
                            checkbox
                          </label>
                        </div>
                      </td>
                      <td>$200.00</td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/doctors/doctor-thumb-06.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Dr. Katharine Berthold</Link>
                        </h2>
                      </td>
                      <td>Orthopaedics</td>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/patients/patient6.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Elsie Gilley</Link>
                        </h2>
                      </td>
                      <td>
                        16 Nov 2023{" "}
                        <span className="text-primary d-block">
                          1.00 PM - 1.15 PM
                        </span>
                      </td>
                      <td>
                        <div className="status-toggle">
                          <input
                            type="checkbox"
                            id="status_6"
                            className="check"
                            defaultChecked
                          />
                          <label htmlFor="status_6" className="checktoggle">
                            checkbox
                          </label>
                        </div>
                      </td>
                      <td>$250.00</td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/doctors/doctor-thumb-07.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Dr. Linda Tobin</Link>
                        </h2>
                      </td>
                      <td>Neurology</td>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/patients/patient7.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Joan Gardner</Link>
                        </h2>
                      </td>
                      <td>
                        18 Nov 2023{" "}
                        <span className="text-primary d-block">
                          1.10 PM - 1.25 PM
                        </span>
                      </td>
                      <td>
                        <div className="status-toggle">
                          <input
                            type="checkbox"
                            id="status_7"
                            className="check"
                            defaultChecked
                          />
                          <label htmlFor="status_7" className="checktoggle">
                            checkbox
                          </label>
                        </div>
                      </td>
                      <td>$260.00</td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/doctors/doctor-thumb-08.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Dr. Paul Richard</Link>
                        </h2>
                      </td>
                      <td>Dermatology</td>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/patients/patient8.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}> Daniel Griffing</Link>
                        </h2>
                      </td>
                      <td>
                        18 Nov 2023{" "}
                        <span className="text-primary d-block">
                          11.10 AM - 11.25 AM
                        </span>
                      </td>
                      <td>
                        <div className="status-toggle">
                          <input
                            type="checkbox"
                            id="status_8"
                            className="check"
                            defaultChecked
                          />
                          <label htmlFor="status_8" className="checktoggle">
                            checkbox
                          </label>
                        </div>
                      </td>
                      <td>$260.00</td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/doctors/doctor-thumb-09.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Dr. John Gibbs</Link>
                        </h2>
                      </td>
                      <td>Dental</td>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/patients/patient9.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Walter Roberson</Link>
                        </h2>
                      </td>
                      <td>
                        21 Nov 2023{" "}
                        <span className="text-primary d-block">
                          12.10 PM - 12.25 PM
                        </span>
                      </td>
                      <td>
                        <div className="status-toggle">
                          <input
                            type="checkbox"
                            id="status_9"
                            className="check"
                            defaultChecked
                          />
                          <label htmlFor="status_9" className="checktoggle">
                            checkbox
                          </label>
                        </div>
                      </td>
                      <td>$300.00</td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/doctors/doctor-thumb-10.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Dr. Olga Barlow</Link>
                        </h2>
                      </td>
                      <td>Dental</td>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.adminProfile}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img rounded-circle"
                              src="assets/img/patients/patient10.jpg"
                              alt="User Image"
                            />
                          </Link>
                          <Link href={all_routes.adminProfile}>Robert Rhodes</Link>
                        </h2>
                      </td>
                      <td>
                        23 Nov 2023{" "}
                        <span className="text-primary d-block">
                          12.10 PM - 12.25 PM
                        </span>
                      </td>
                      <td>
                        <div className="status-toggle">
                          <input
                            type="checkbox"
                            id="status_11"
                            className="check"
                            defaultChecked
                          />
                          <label htmlFor="status_11" className="checktoggle">
                            checkbox
                          </label>
                        </div>
                      </td>
                      <td>$300.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {/* /Recent Orders */}
        </div>
      </div>
    </div>
  </div>
  {/* /Page Wrapper */}
</>

  )
}

export default AppointmentListComponent