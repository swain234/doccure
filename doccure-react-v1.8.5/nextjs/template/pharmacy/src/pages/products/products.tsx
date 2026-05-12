"use client";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";
import Modal from "./modal";

const ProductsComponent = () => {
  return (
    <>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content container-fluid">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-7 col-auto">
                <h3 className="page-title">Products</h3>
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.dashboard}>Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active">Products</li>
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
                          <th>#</th>
                          <th>Product Name</th>
                          <th>Category</th>
                          <th>Price</th>
                          <th>Quantity</th>
                          <th>Discount</th>
                          <th>Expire</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>8</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product10.jpg"
                                  alt="product image"
                                />
                              </span>
                              Lysofranil Dorzostin
                            </h2>
                          </td>
                          <td>Hair care</td>
                          <td>$10</td>
                          <td>22</td>
                          <td>0%</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THE PRODUCT IS EXPIRED
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editProduct}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#"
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
                          <td>7</td>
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
                          <td>Phytopathology‎</td>
                          <td>$10</td>
                          <td>22</td>
                          <td>0%</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THE PRODUCT IS EXPIRED
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editProduct}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#"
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
                          <td>6</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product11.jpg"
                                  alt="product image"
                                />
                              </span>
                              Ergorinex Caffeigestin
                            </h2>
                          </td>
                          <td>Hair care</td>
                          <td>$15</td>
                          <td>22</td>
                          <td>0%</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THE PRODUCT IS EXPIRED
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editProduct}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#"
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
                          <td>5</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product12.jpg"
                                  alt="product image"
                                />
                              </span>
                              Acetrace Amionel
                            </h2>
                          </td>
                          <td>Body care</td>
                          <td>$10</td>
                          <td>22</td>
                          <td>0%</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THE PRODUCT IS EXPIRED
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editProduct}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#"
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
                          <td>4</td>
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
                          <td>Phytopathology‎</td>
                          <td>$22</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THERE ONLY 5
                            </span>
                          </td>
                          <td>0%</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THE PRODUCT IS EXPIRED
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editProduct}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#"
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
                          <td>3</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product13.jpg"
                                  alt="product image"
                                />
                              </span>
                              Rapalac Neuronium
                            </h2>
                          </td>
                          <td>Skin care</td>
                          <td>$16</td>
                          <td>213</td>
                          <td>0%</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THE PRODUCT IS EXPIRED
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editProduct}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#"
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
                          <td>2</td>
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
                          <td>Phytopathology‎</td>
                          <td>$22</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THERE ONLY 2
                            </span>
                          </td>
                          <td>0%</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THE PRODUCT IS EXPIRED
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editProduct}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#"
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
                          <td>1</td>
                          <td>
                            <h2 className="table-avatar">
                              <span className="avatar avatar-sm me-2">
                                <ImageWithBasePath
                                  className="avatar-img"
                                  src="assets/img/product/product14.jpg"
                                  alt="product image"
                                />
                              </span>
                              Cordacriptine Mardipine
                            </h2>
                          </td>
                          <td>Skin care</td>
                          <td>$22</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THERE ONLY 2
                            </span>
                          </td>
                          <td>0%</td>
                          <td>
                            <span className="btn btn-sm bg-danger-light">
                              THE PRODUCT IS EXPIRED
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <Link
                                className="btn btn-sm bg-success-light"
                                href={all_routes.editProduct}
                              >
                                <i className="fe fe-pencil" /> Edit
                              </Link>
                              <Link
                                href="#"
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

export default ProductsComponent;
