"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const DoctorListComponent = () => {
  return (
  <>
  {/* Page Wrapper */}
  <div className="page-wrapper">
    <div className="content container-fluid">
      {/* Page Header */}
      <div className="page-header">
        <div className="row">
          <div className="col-sm-12">
            <h3 className="page-title">List of Doctors</h3>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="index.html">Dashboard</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="#;">Users</Link>
              </li>
              <li className="breadcrumb-item active">Doctor</li>
            </ul>
          </div>
        </div>
      </div>
      {/* /Page Header */}
      <div className="row">
        <div className="col-sm-12">
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="datatable table table-hover table-center mb-0">
                  <thead>
                    <tr>
                      <th>Doctor Name</th>
                      <th>Speciality</th>
                      <th>Member Since</th>
                      <th>Earned</th>
                      <th>Account Status</th>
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
                        14 Jan 2023 <br />
                        <small>02.59 AM</small>
                      </td>
                      <td>$3100.00</td>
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
                        11 Jun 2023 <br />
                        <small>4.50 AM</small>
                      </td>
                      <td>$5000.00</td>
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
                        4 Jan 2018 <br />
                        <small>9.40 AM</small>
                      </td>
                      <td>$3300.00</td>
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
                        5 Jul 2023 <br />
                        <small>12.59 AM</small>
                      </td>
                      <td>$3500.00</td>
                      <td>
                        <div className="status-toggle">
                          <input
                            type="checkbox"
                            id="status_4"
                            className="check"
                            defaultChecked
                          />
                          <label htmlFor="status_4" className="checktoggle">
                            checkbox
                          </label>
                        </div>
                      </td>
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
                        24 Jan 2023 <br />
                        <small>02.59 AM</small>
                      </td>
                      <td>$3700.00</td>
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
                        23 Mar 2023 <br />
                        <small>02.50 PM</small>
                      </td>
                      <td>$4000.00</td>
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
                        14 Dec 2018 <br />
                        <small>01.59 AM</small>
                      </td>
                      <td>$2000.00</td>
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
                        11 Jan 2023 <br />
                        <small>02.59 AM</small>
                      </td>
                      <td>$3000.00</td>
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
                        21 Apr 2018 <br />
                        <small>02.59 PM</small>
                      </td>
                      <td>$4100.00</td>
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
                        15 Feb 2018 <br />
                        <small>03.59 AM</small>
                      </td>
                      <td>$3500.00</td>
                      <td>
                        <div className="status-toggle">
                          <input
                            type="checkbox"
                            id="status_10"
                            className="check"
                            defaultChecked
                          />
                          <label htmlFor="status_10" className="checktoggle">
                            checkbox
                          </label>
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
  {/* /Page Wrapper */}
</>

  )
}

export default DoctorListComponent