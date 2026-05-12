"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";
import Modal from "./modal";

const PurchaseComponent = () => {
  return (
    <>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content container-fluid">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-7 col-auto">
                <h3 className="page-title">Purchase</h3>
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.dashboard}>Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active">Purchase</li>
                </ul>
              </div>
              <div className="col-sm-5 col">
                <Link
                  href={all_routes.addPurchase}
                  className="btn btn-primary float-end mt-2"
                >
                  Add New
                </Link>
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
                          <th>Purchase Date</th>
                          <th>Medicine Name</th>
                          <th>Medicine Category</th>
                          <th>Purchase Price</th>
                          <th>Quantity</th>
                          <th>Supplier</th>
                          <th>Expire Date</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>13-5-2020</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product.jpg"
                                  alt="product image"
                                />
                              </span>
                              Abilify
                            </h2>
                          </td>
                          <td>Aripiprazole</td>
                          <td>$220</td>
                          <td>60</td>
                          <td>Bradley</td>
                          <td>13-06-20</td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editPurchase}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#;"
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                data-bs-target="#deleteConfirmModal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>12-5-2020</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product1.jpg"
                                  alt="product image"
                                />
                              </span>
                              Adderall
                            </h2>
                          </td>
                          <td>Phytopathology‎</td>
                          <td>$30</td>
                          <td>20</td>
                          <td>Douglas</td>
                          <td>13-06-20</td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editPurchase}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#;"
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                data-bs-target="#deleteConfirmModal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>11-5-2020</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product2.jpg"
                                  alt="product image"
                                />
                              </span>
                              Actamin
                            </h2>
                          </td>
                          <td>Phytopathology‎</td>
                          <td>$58</td>
                          <td>33</td>
                          <td>Douglas</td>
                          <td>20-06-20</td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editPurchase}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#;"
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                data-bs-target="#deleteConfirmModal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>10-5-2020</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product.jpg"
                                  alt="product image"
                                />
                              </span>
                              Abilify
                            </h2>
                          </td>
                          <td>Aripiprazole</td>
                          <td>$336</td>
                          <td>50</td>
                          <td>Bradley</td>
                          <td>13-06-20</td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editPurchase}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#;"
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                data-bs-target="#deleteConfirmModal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>9-5-2020</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product1.jpg"
                                  alt="product image"
                                />
                              </span>
                              Adderall
                            </h2>
                          </td>
                          <td>Phytopathology‎</td>
                          <td>$10</td>
                          <td>605</td>
                          <td>Douglas</td>
                          <td>13-06-20</td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editPurchase}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#;"
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                data-bs-target="#deleteConfirmModal"
                              >
                                <i className="fe fe-trash" /> Delete
                              </Link>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>8-5-2020</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product2.jpg"
                                  alt="product image"
                                />
                              </span>
                              Actamin
                            </h2>
                          </td>
                          <td>Phytopathology‎</td>
                          <td>$15</td>
                          <td>160</td>
                          <td>Douglas</td>
                          <td>20-06-20</td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editPurchase}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#;"
                                className="btn btn-sm bg-danger-light"
                                data-bs-toggle="modal"
                                data-bs-target="#deleteConfirmModal"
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
              {/* /Recent Orders */}
            </div>
          </div>
        </div>
      </div>
      {/* /Page Wrapper */}
      <Modal />
    </>
  );
};

export default PurchaseComponent;
