"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const TransactionsListComponent = () => {
  return (
    <>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content container-fluid">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <h3 className="page-title">Transactions</h3>
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.dashboard}>Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active">Transactions</li>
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
                          <th>Invoice No</th>
                          <th>Product ID</th>
                          <th>Product Name</th>
                          <th>Total Amount</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <Link href={all_routes.invoiceReport}>#IN0001</Link>
                          </td>
                          <td>#01</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product.jpg"
                                  alt="User Image"
                                />
                              </span>
                              Abilify
                            </h2>
                          </td>
                          <td>$100.00</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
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
                            <Link href={all_routes.invoiceReport}>#IN0002</Link>
                          </td>
                          <td>#02</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product3.jpg"
                                  alt="User Image"
                                />
                              </span>
                              ITONE eye drops 10ml
                            </h2>
                          </td>
                          <td>$200.00</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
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
                            <Link href={all_routes.invoiceReport}>#IN0003</Link>
                          </td>
                          <td>#03</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product4.jpg"
                                  alt="User Image"
                                />
                              </span>
                              Safi Natural Blood Purifier
                            </h2>
                          </td>
                          <td>$250.00</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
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
                            <Link href={all_routes.invoiceReport}>#IN0004</Link>
                          </td>
                          <td>#04</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product5.jpg"
                                  alt="User Image"
                                />
                              </span>
                              Moisturization &amp; Nourishment
                            </h2>
                          </td>
                          <td>$150.00</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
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
                            <Link href={all_routes.invoiceReport}>#IN0005</Link>
                          </td>
                          <td>#05</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product6.jpg"
                                  alt="User Image"
                                />
                              </span>
                              Blackhead Removal
                            </h2>
                          </td>
                          <td>$350.00</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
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
                            <Link href={all_routes.invoiceReport}>#IN0006</Link>
                          </td>
                          <td>#06</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/product/product.jpg"
                                  alt="User Image"
                                />
                              </span>
                              Abilify
                            </h2>
                          </td>
                          <td>$300.00</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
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
                            <Link href={all_routes.invoiceReport}>#IN0007</Link>
                          </td>
                          <td>#07</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product6.jpg"
                                  alt="User Image"
                                />
                              </span>
                              Blackhead Removal
                            </h2>
                          </td>
                          <td>$250.00</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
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
                            <Link href={all_routes.invoiceReport}>#IN0008</Link>
                          </td>
                          <td>#08</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product3.jpg"
                                  alt="User Image"
                                />
                              </span>
                              ITONE eye drops 10ml
                            </h2>
                          </td>
                          <td>$150.00</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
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
                            <Link href={all_routes.invoiceReport}>#IN0009</Link>
                          </td>
                          <td>#09</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product.jpg"
                                  alt="User Image"
                                />
                              </span>
                              Whitening &amp; Fairness
                            </h2>
                          </td>
                          <td>$100.00</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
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
                            <Link href={all_routes.invoiceReport}>#IN0010</Link>
                          </td>
                          <td>#10</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product1.jpg"
                                  alt="User Image"
                                />
                              </span>
                              Adderall
                            </h2>
                          </td>
                          <td>$120.00</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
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
      {/* Delete Modal */}
      <div
        className="modal fade"
        id="delete_modal"
        aria-hidden="true"
        role="dialog"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-body">
              <div className="form-content p-2">
                <h4 className="modal-title">Delete</h4>
                <p className="mb-4">Are you sure want to delete?</p>
                <button type="button" className="btn btn-primary">
                  Save{" "}
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Delete Modal */}
    </>
  );
};

export default TransactionsListComponent;
