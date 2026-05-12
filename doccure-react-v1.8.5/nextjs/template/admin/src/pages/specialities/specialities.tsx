"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";
import Modal from "./modal";

const SpecialitiesComponent = () => {
  return (
    <>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content container-fluid">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-7 col-auto">
                <h3 className="page-title">Specialities</h3>
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.adminDashboard}>Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active">Specialities</li>
                </ul>
              </div>
              <div className="col-sm-5 col">
                <Link
                  href="#Add_Specialities_details"
                  data-bs-toggle="modal"
                  className="btn btn-primary float-end mt-2"
                >
                  Add
                </Link>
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
                          <th>#</th>
                          <th>Specialities</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>#SP001</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href={all_routes.adminProfile}
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/specialities/specialities-01.png"
                                  alt="Speciality"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Urology
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                data-bs-toggle="modal"
                                href="#edit_specialities_details"
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                data-bs-toggle="modal"
                                href="#delete_modal"
                                className="btn btn-sm bg-danger-light"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>#SP002</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href={all_routes.adminProfile}
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/specialities/specialities-02.png"
                                  alt="Speciality"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Neurology
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                data-bs-toggle="modal"
                                href="#edit_specialities_details"
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                data-bs-toggle="modal"
                                href="#delete_modal"
                                className="btn btn-sm bg-danger-light"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>#SP003</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href={all_routes.adminProfile}
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/specialities/specialities-03.png"
                                  alt="Speciality"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Orthopedic
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                data-bs-toggle="modal"
                                href="#edit_specialities_details"
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                data-bs-toggle="modal"
                                href="#delete_modal"
                                className="btn btn-sm bg-danger-light"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>#SP004</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href={all_routes.adminProfile}
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/specialities/specialities-04.png"
                                  alt="Speciality"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Cardiologist
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                data-bs-toggle="modal"
                                href="#edit_specialities_details"
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                data-bs-toggle="modal"
                                href="#delete_modal"
                                className="btn btn-sm bg-danger-light"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>#SP005</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href={all_routes.adminProfile}
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/specialities/specialities-05.png"
                                  alt="Speciality"
                                />
                              </Link>
                              <Link href={all_routes.adminProfile}>
                                Dentist
                              </Link>
                            </h2>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                data-bs-toggle="modal"
                                href="#edit_specialities_details"
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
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
      <Modal />
    </>
  );
};

export default SpecialitiesComponent;
