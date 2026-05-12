"use client";

import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const ReviewsComponent = () => {
  return (
    <>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content container-fluid">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <h3 className="page-title">Reviews</h3>
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.adminDashboard}>Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active">Reviews</li>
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
                          <th>Patient Name</th>
                          <th>Doctor Name</th>
                          <th>Ratings</th>
                          <th>Description</th>
                          <th>Date</th>
                          <th>Actions</th>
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
                                  src="assets/img/patients/patient1.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Charlene Reed{" "}
                              </Link>
                            </h2>
                          </td>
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
                              <Link href={all_routes.adminProfile}>
                                Dr. Ruby Perrin
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star-o text-secondary" />
                          </td>
                          <td>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit
                          </td>
                          <td>
                            3 Nov 2023 <br />
                            <small>09.59 AM</small>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                href="#delete_modal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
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
                                  src="assets/img/patients/patient2.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Travis Trimble{" "}
                              </Link>
                            </h2>
                          </td>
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
                              <Link href={all_routes.adminProfile}>
                                Dr. Darren Elder
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star-o text-secondary" />
                          </td>
                          <td>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit
                          </td>
                          <td>
                            2 Nov 2023
                            <br /> <small>08.50 AM</small>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                href="#delete_modal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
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
                                  src="assets/img/patients/patient3.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Carl Kelly
                              </Link>
                            </h2>
                          </td>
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
                              <Link href={all_routes.adminProfile}>
                                Dr. Deborah Angel
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star-o text-secondary" />
                          </td>
                          <td>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit
                          </td>
                          <td>
                            1 Nov 2023
                            <br /> <small>02.59 PM</small>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                href="#delete_modal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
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
                                  src="assets/img/patients/patient4.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                {" "}
                                Michelle Fairfax
                              </Link>
                            </h2>
                          </td>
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
                              <Link href={all_routes.adminProfile}>
                                Dr. Sofia Brient
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star-o text-secondary" />
                          </td>
                          <td>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit
                          </td>
                          <td>
                            27 Sep 2023 <br />
                            <small>03.40 PM</small>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                href="#delete_modal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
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
                                  src="assets/img/patients/patient5.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Gina Moore
                              </Link>
                            </h2>
                          </td>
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
                              <Link href={all_routes.adminProfile}>
                                Dr. Marvin Campbell
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star-o text-secondary" />
                          </td>
                          <td>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit
                          </td>
                          <td>
                            24 Sep 2023 <br />
                            <small>04.38 PM</small>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                href="#delete_modal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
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
                                  src="assets/img/patients/patient6.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Elsie Gilley
                              </Link>
                            </h2>
                          </td>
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
                              <Link href={all_routes.adminProfile}>
                                Dr. Katharine Berthold
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star-o text-secondary" />
                          </td>
                          <td>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit
                          </td>
                          <td>
                            22 Aug 2023 <br />
                            <small>01.50 PM</small>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                href="#delete_modal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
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
                                  src="assets/img/patients/patient7.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Joan Gardner
                              </Link>
                            </h2>
                          </td>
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
                              <Link href={all_routes.adminProfile}>
                                Dr. Linda Tobin
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star-o text-secondary" />
                          </td>
                          <td>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit
                          </td>
                          <td>
                            21 Jul 2023 <br />
                            <small>05.50 PM</small>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                href="#delete_modal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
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
                                  src="assets/img/patients/patient8.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Daniel Griffing
                              </Link>
                            </h2>
                          </td>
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
                              <Link href={all_routes.adminProfile}>
                                Dr. Paul Richard
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star-o text-secondary" />
                          </td>
                          <td>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit
                          </td>
                          <td>
                            16 Jun 2023 <br />
                            <small>04.50 PM</small>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                href="#delete_modal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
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
                                  src="assets/img/patients/patient9.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Walter Roberson
                              </Link>
                            </h2>
                          </td>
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
                              <Link href={all_routes.adminProfile}>
                                Dr. John Gibbs
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star-o text-secondary" />
                          </td>
                          <td>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit
                          </td>
                          <td>
                            11 Mar 2023 <br />
                            <small>05.55 PM</small>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                href="#delete_modal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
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
                                  src="assets/img/patients/patient10.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Harry Williams
                              </Link>
                            </h2>
                          </td>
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
                              <Link href={all_routes.adminProfile}>
                                Dr. Olga Barlow
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star text-warning" />
                            <i className="fe fe-star-o text-secondary" />
                          </td>
                          <td>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit
                          </td>
                          <td>
                            15 Feb 2023 <br />
                            <small>07.30 PM</small>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                href="#delete_modal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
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
  );
};

export default ReviewsComponent;
