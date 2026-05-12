"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import Link from "next/link";

const InvoiceReportComponent = () => {
  return (
    <>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content container-fluid">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <h3 className="page-title">Invoice Report</h3>
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href="index.html">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active">Invoice Report</li>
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
                          <th>Invoice Number</th>
                          <th>Patient ID</th>
                          <th>Patient Name</th>
                          <th>Total Amount</th>
                          <th>Created Date</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <Link href="invoice.html">#IN0001</Link>
                          </td>
                          <td>#PT001</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href="profile.html"
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/patients/patient1.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href="profile.html">Charlene Reed </Link>
                            </h2>
                          </td>
                          <td>$100.00</td>
                          <td>9 Sep 2023</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                data-bs-toggle="modal"
                                href="#edit_invoice_report"
                                className="btn btn-sm bg-success-light me-2"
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
                        <tr>
                          <td>
                            <Link href="invoice.html">#IN0002</Link>
                          </td>
                          <td>#PT002</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href="profile.html"
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/patients/patient2.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href="profile.html">Travis Trimble </Link>
                            </h2>
                          </td>
                          <td>$200.00</td>
                          <td>29 Oct 2023</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                data-bs-toggle="modal"
                                href="#edit_invoice_report"
                                className="btn btn-sm bg-success-light me-2"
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
                        <tr>
                          <td>
                            <Link href="invoice.html">#IN0003</Link>
                          </td>
                          <td>#PT003</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href="profile.html"
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/patients/patient3.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href="profile.html">Carl Kelly</Link>
                            </h2>
                          </td>
                          <td>$250.00</td>
                          <td>25 Sep 2023</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                data-bs-toggle="modal"
                                href="#edit_invoice_report"
                                className="btn btn-sm bg-success-light me-2"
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
                        <tr>
                          <td>
                            <Link href="invoice.html">#IN0004</Link>
                          </td>
                          <td>#PT004</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href="profile.html"
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/patients/patient4.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href="profile.html"> Michelle Fairfax</Link>
                            </h2>
                          </td>
                          <td>$150.00</td>
                          <td>9 Oct 2023</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                data-bs-toggle="modal"
                                href="#edit_invoice_report"
                                className="btn btn-sm bg-success-light me-2"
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
                        <tr>
                          <td>
                            <Link href="invoice.html">#IN0005</Link>
                          </td>
                          <td>#PT005</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href="profile.html"
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/patients/patient5.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href="profile.html">Gina Moore</Link>
                            </h2>
                          </td>
                          <td>$350.00</td>
                          <td>19 Nov 2023</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                data-bs-toggle="modal"
                                href="#edit_invoice_report"
                                className="btn btn-sm bg-success-light me-2"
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
                        <tr>
                          <td>
                            <Link href="invoice.html">#IN0006</Link>
                          </td>
                          <td>#PT006</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href="profile.html"
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/patients/patient6.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href="profile.html">Elsie Gilley</Link>
                            </h2>
                          </td>
                          <td>$300.00</td>
                          <td>12 Oct 2023</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                data-bs-toggle="modal"
                                href="#edit_invoice_report"
                                className="btn btn-sm bg-success-light me-2"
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
                        <tr>
                          <td>
                            <Link href="invoice.html">#IN0007</Link>
                          </td>
                          <td>#PT007</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href="profile.html"
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/patients/patient7.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href="profile.html"> Joan Gardner</Link>
                            </h2>
                          </td>
                          <td>$250.00</td>
                          <td>25 Oct 2023</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                data-bs-toggle="modal"
                                href="#edit_invoice_report"
                                className="btn btn-sm bg-success-light me-2"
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
                        <tr>
                          <td>
                            <Link href="invoice.html">#IN0008</Link>
                          </td>
                          <td>#PT008</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href="profile.html"
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/patients/patient8.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href="profile.html"> Daniel Griffing</Link>
                            </h2>
                          </td>
                          <td>$150.00</td>
                          <td>30 Oct 2023</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                data-bs-toggle="modal"
                                href="#edit_invoice_report"
                                className="btn btn-sm bg-success-light me-2"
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
                        <tr>
                          <td>
                            <Link href="invoice.html">#IN0009</Link>
                          </td>
                          <td>#PT009</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href="profile.html"
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/patients/patient9.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href="profile.html">Walter Roberson</Link>
                            </h2>
                          </td>
                          <td>$100.00</td>
                          <td>5 Nov 2023</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                data-bs-toggle="modal"
                                href="#edit_invoice_report"
                                className="btn btn-sm bg-success-light me-2"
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
                        <tr>
                          <td>
                            <Link href="invoice.html">#IN0010</Link>
                          </td>
                          <td>#PT010</td>
                          <td>
                            <h2 className="table-avatar">
                              <Link
                                href="profile.html"
                                className="avatar avatar-sm me-2"
                              >
                                <ImageWithBasePath
                                  className="avatar-img rounded-circle"
                                  src="assets/img/patients/patient10.jpg"
                                  alt="User Image"
                                />
                              </Link>
                              <Link href="profile.html">Robert Rhodes </Link>
                            </h2>
                          </td>
                          <td>$120.00</td>
                          <td>7 Nov 2023</td>
                          <td>
                            <span className="badge rounded-pill bg-success inv-badge">
                              Paid
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                data-bs-toggle="modal"
                                href="#edit_invoice_report"
                                className="btn btn-sm bg-success-light me-2"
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
    </>
  );
};

export default InvoiceReportComponent;
