"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"
import Modal from "./modal"


const ExpiredComponent = () => {
  return (
   <>
  {/* Page Wrapper */}
  <div className="page-wrapper">
    <div className="content container-fluid">
      {/* Page Header */}
      <div className="page-header">
        <div className="row">
          <div className="col-sm-12">
            <h3 className="page-title">Expired</h3>
            <ul className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href={all_routes.dashboard}>Medicine</Link>
              </li>
              <li className="breadcrumb-item active">Expired</li>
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
                      <th>#</th>
                      <th>Brand Name</th>
                      <th>Genetic Name</th>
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
                      <td>6</td>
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
                      <td>Phytopathology‎</td>
                      <td>$22</td>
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
                            href="#;"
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
                      <td>5</td>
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
                      <td>Amphetamine</td>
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
                            href="#;"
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
                      <td>Amphetamine</td>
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
                            href="#;"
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
                      <td>3</td>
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
                      <td>Phytopathology‎</td>
                      <td>$22</td>
                      <td>120</td>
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
                            href="#;"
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
                      <td>Aripiprazole</td>
                      <td>Phytopathology‎</td>
                      <td>$22</td>
                      <td>50</td>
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
                            href="#;"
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
                      <td>1</td>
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
                            href="#;"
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
  <Modal/>
</>

  )
}

export default ExpiredComponent