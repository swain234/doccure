"use client";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";
import Modal from "./modal";

const CategoriesComponent = () => {
  return (
    <>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content container-fluid">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-7 col-auto">
                <h3 className="page-title">Categories</h3>
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.dashboard}>Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active">Categories</li>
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
                          <th>Name</th>
                          <th>Created date</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>01</td>
                          <td>
                            <h2 className="table-avatar">Phytopathology‎</h2>
                          </td>
                          <td>01-May-2020-12:00</td>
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
                          <td>02</td>
                          <td>
                            <h2 className="table-avatar">Family care</h2>
                          </td>
                          <td>03-May-2020-08:00</td>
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
                          <td>03</td>
                          <td>
                            <h2 className="table-avatar">Cancer</h2>
                          </td>
                          <td>05-May-2020-06:00</td>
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
                          <td>04</td>
                          <td>
                            <h2 className="table-avatar">Hair care</h2>
                          </td>
                          <td>06-May-2020-01:00</td>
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
                          <td>05</td>
                          <td>
                            <h2 className="table-avatar">Skin care</h2>
                          </td>
                          <td>05-May-2020-02:00</td>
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
                          <td>06</td>
                          <td>
                            <h2 className="table-avatar">Rare diseases‎</h2>
                          </td>
                          <td>06-May-2020-06:00</td>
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
                          <td>07</td>
                          <td>
                            <h2 className="table-avatar">Baby care</h2>
                          </td>
                          <td>07-May-2020-12:00</td>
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
                          <td>08</td>
                          <td>
                            <h2 className="table-avatar">Inflammations</h2>
                          </td>
                          <td>07-May-2020-05:00</td>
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
                          <td>09</td>
                          <td>
                            <h2 className="table-avatar">Sleep disorders‎</h2>
                          </td>
                          <td>07-May-2020-08:00</td>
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
                          <td>10</td>
                          <td>
                            <h2 className="table-avatar">
                              Infectious diseases‎
                            </h2>
                          </td>
                          <td>08-May-2020-02:00</td>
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
      <Modal/>
    </>
  );
};

export default CategoriesComponent;
