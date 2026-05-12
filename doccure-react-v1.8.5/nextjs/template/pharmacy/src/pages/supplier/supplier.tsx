"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const SupplierComponent = () => {
  return (
    <>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content container-fluid">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-7 col-auto">
                <h3 className="page-title">Supplier</h3>
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.dashboard}>Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active">Supplier</li>
                </ul>
              </div>
              <div className="col-sm-5 col">
                <Link
                  href={all_routes.addSupplier}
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
                          <th>ID</th>
                          <th>Product</th>
                          <th>Name</th>
                          <th>Phone</th>
                          <th>Email</th>
                          <th>Address</th>
                          <th>Company</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>25</td>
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
                          <td>Discarsa</td>
                          <td>+51 1542565</td>
                          <td>Discarsa@gmail.com</td>
                          <td>Paseo Los Robles</td>
                          <td>Discarsa Nicaragua</td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editSupplier}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="javascript:void(0);"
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
                          <td>33</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product1.jpg"
                                  alt="product image"
                                />
                              </span>
                              Actamin
                            </h2>
                          </td>
                          <td>Proveedor</td>
                          <td>+51 23687541</td>
                          <td>proveedor@gmail.com</td>
                          <td>Av circunvalación # 234 </td>
                          <td>mi farmacia</td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editSupplier}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="javascript:void(0);"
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
                          <td>42</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product2.jpg"
                                  alt="product image"
                                />
                              </span>
                              Adderall
                            </h2>
                          </td>
                          <td>Discarsa</td>
                          <td>+51 96588552</td>
                          <td>Discarsa@gmail.com</td>
                          <td>Paseo Los Robles</td>
                          <td>Discarsa Nicaragua</td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editSupplier}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="javascript:void(0);"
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
    </>
  );
};

export default SupplierComponent;
