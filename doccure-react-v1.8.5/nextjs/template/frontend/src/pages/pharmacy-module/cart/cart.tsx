import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const CartComponents = () => {
  return (
    <>
      {/* Breadcrumb */}
      <div className="breadcrumb-bar">
        <div className="container">
          <div className="row align-items-center inner-banner">
            <div className="col-md-12 col-12 text-center">
              <nav aria-label="breadcrumb" className="page-breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link href={all_routes.home}>
                      <i className="isax isax-home-15" />
                    </Link>
                  </li>
                  <li className="breadcrumb-item" aria-current="page">
                    Pharmacy
                  </li>
                  <li className="breadcrumb-item active">Cart</li>
                </ol>
                <h2 className="breadcrumb-title">Cart</h2>
              </nav>
            </div>
          </div>
        </div>
        <div className="breadcrumb-bg">
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-bg-01.png"
            alt="img"
            className="breadcrumb-bg-01"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-bg-02.png"
            alt="img"
            className="breadcrumb-bg-02"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-icon.png"
            alt="img"
            className="breadcrumb-bg-03"
          />
          <ImageWithBasePath
            src="assets/img/bg/breadcrumb-icon.png"
            alt="img"
            className="breadcrumb-bg-04"
          />
        </div>
      </div>
      {/* /Breadcrumb */}
      {/* Page Content */}
      <div className="content">
        <div className="container">
          <div className="card card-table">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover table-center mb-0">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>SKU</th>
                      <th>Price</th>
                      <th className="text-center">Quantity</th>
                      <th>Total</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.productDescription}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img"
                              src="assets/img/products/product.jpg"
                              alt="User Image"
                            />
                          </Link>
                        </h2>
                        <Link href={all_routes.productDescription}>
                          Benzaxapine Croplex
                        </Link>
                      </td>
                      <td>26565</td>
                      <td>$19</td>
                      <td>
                        <div className="custom-increment cart">
                          <div className="input-group1">
                            <span className="input-group-btn">
                              <button
                                type="button"
                                className="quantity-left-minus btn btn-danger btn-number"
                                data-type="minus"
                                data-field=""
                              >
                                <span>
                                  <i className="fas fa-minus" />
                                </span>
                              </button>
                            </span>
                            <input
                              type="text"
                              id="quantity"
                              name="quantity"
                              className=" input-number"
                              defaultValue={10}
                            />
                            <span className="input-group-btn">
                              <button
                                type="button"
                                className="quantity-right-plus btn btn-success btn-number"
                                data-type="plus"
                                data-field=""
                              >
                                <span>
                                  <i className="fas fa-plus" />
                                </span>
                              </button>
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>$19</td>
                      <td>
                        <div className="table-action">
                          <Link
                            href="#"
                            className="btn btn-sm bg-danger-light"
                          >
                            <i className="fas fa-times" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.productDescription}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img"
                              src="assets/img/products/product1.jpg"
                              alt="User Image"
                            />
                          </Link>
                        </h2>
                        <Link href={all_routes.productDescription}>
                          Ombinazol Bonibamol
                        </Link>
                      </td>
                      <td>865727</td>
                      <td>$22</td>
                      <td>
                        <div className="custom-increment cart">
                          <div className="input-group1">
                            <span className="input-group-btn">
                              <button
                                type="button"
                                className="quantity-left-minus2 btn btn-danger btn-number"
                                data-type="minus"
                                data-field=""
                              >
                                <span>
                                  <i className="fas fa-minus" />
                                </span>
                              </button>
                            </span>
                            <input
                              type="text"
                              id="quantity2"
                              name="quantity2"
                              className=" input-number"
                              defaultValue={10}
                            />
                            <span className="input-group-btn">
                              <button
                                type="button"
                                className="quantity-right-plus2 btn btn-success btn-number"
                                data-type="plus"
                                data-field=""
                              >
                                <span>
                                  <i className="fas fa-plus" />
                                </span>
                              </button>
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>$22</td>
                      <td>
                        <div className="table-action">
                          <Link
                            href="#"
                            className="btn btn-sm bg-danger-light"
                          >
                            <i className="fas fa-times" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.productDescription}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img"
                              src="assets/img/products/product2.jpg"
                              alt="User Image"
                            />
                          </Link>
                        </h2>
                        <Link href={all_routes.productDescription}>
                          Dantotate Dantodazole
                        </Link>
                      </td>
                      <td>978656</td>
                      <td>$10</td>
                      <td>
                        <div className="custom-increment cart">
                          <div className="input-group1">
                            <span className="input-group-btn">
                              <button
                                type="button"
                                className="quantity-left-minus3 btn btn-danger btn-number"
                                data-type="minus"
                                data-field=""
                              >
                                <span>
                                  <i className="fas fa-minus" />
                                </span>
                              </button>
                            </span>
                            <input
                              type="text"
                              id="quantity3"
                              name="quantity3"
                              className=" input-number"
                              defaultValue={10}
                            />
                            <span className="input-group-btn">
                              <button
                                type="button"
                                className="quantity-right-plus3 btn btn-success btn-number"
                                data-type="plus"
                                data-field=""
                              >
                                <span>
                                  <i className="fas fa-plus" />
                                </span>
                              </button>
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>$10</td>
                      <td>
                        <div className="table-action">
                          <Link
                            href="#"
                            className="btn btn-sm bg-danger-light"
                          >
                            <i className="fas fa-times" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.productDescription}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img"
                              src="assets/img/products/product3.jpg"
                              alt="User Image"
                            />
                          </Link>
                        </h2>
                        <Link href={all_routes.productDescription}>
                          Alispirox Aerorenone
                        </Link>
                      </td>
                      <td>543252</td>
                      <td>$26</td>
                      <td>
                        <div className="custom-increment cart">
                          <div className="input-group1">
                            <span className="input-group-btn">
                              <button
                                type="button"
                                className="quantity-left-minus4 btn btn-danger btn-number"
                                data-type="minus"
                                data-field=""
                              >
                                <span>
                                  <i className="fas fa-minus" />
                                </span>
                              </button>
                            </span>
                            <input
                              type="text"
                              id="quantity4"
                              name="quantity4"
                              className=" input-number"
                              defaultValue={10}
                            />
                            <span className="input-group-btn">
                              <button
                                type="button"
                                className="quantity-right-plus4 btn btn-success btn-number"
                                data-type="plus"
                                data-field=""
                              >
                                <span>
                                  <i className="fas fa-plus" />
                                </span>
                              </button>
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>$26</td>
                      <td>
                        <div className="table-action">
                          <Link
                            href="#"
                            className="btn btn-sm bg-danger-light"
                          >
                            <i className="fas fa-times" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <h2 className="table-avatar">
                          <Link
                            href={all_routes.productDescription}
                            className="avatar avatar-sm me-2"
                          >
                            <ImageWithBasePath
                              className="avatar-img"
                              src="assets/img/products/product4.jpg"
                              alt="User Image"
                            />
                          </Link>
                        </h2>
                        <Link href={all_routes.productDescription}>
                          Nitrolozin Zithrotropin
                        </Link>
                      </td>
                      <td>634534</td>
                      <td>$12</td>
                      <td>
                        <div className="custom-increment cart">
                          <div className="input-group1">
                            <span className="input-group-btn">
                              <button
                                type="button"
                                className="quantity-left-minus5 btn btn-danger btn-number"
                                data-type="minus"
                                data-field=""
                              >
                                <span>
                                  <i className="fas fa-minus" />
                                </span>
                              </button>
                            </span>
                            <input
                              type="text"
                              id="quantity5"
                              name="quantity5"
                              className=" input-number"
                              defaultValue={10}
                            />
                            <span className="input-group-btn">
                              <button
                                type="button"
                                className="quantity-right-plus5 btn btn-success btn-number"
                                data-type="plus"
                                data-field=""
                              >
                                <span>
                                  <i className="fas fa-plus" />
                                </span>
                              </button>
                            </span>
                          </div>
                        </div>
                      </td>
                      <td>$12</td>
                      <td>
                        <div className="table-action">
                          <Link
                            href="#"
                            className="btn btn-sm bg-danger-light"
                          >
                            <i className="fas fa-times" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-7 col-lg-8"></div>
            <div className="col-md-5 col-lg-4">
              {/* Booking Summary */}
              <div className="card booking-card">
                <div className="card-header">
                  <h4 className="card-title">Cart Total</h4>
                </div>
                <div className="card-body">
                  <div className="booking-summary">
                    <div className="booking-item-wrap">
                      <ul className="booking-date d-block pb-0">
                        <li>
                          Subtotal <span>$5,877.00</span>
                        </li>
                        <li>
                          Shipping{" "}
                          <span>
                            $25.00<Link href="#">Calculate shipping</Link>
                          </span>
                        </li>
                      </ul>
                      <ul className="booking-fee pt-4">
                        <li>
                          Tax <span>$0.00</span>
                        </li>
                      </ul>
                      <div className="booking-total">
                        <ul className="booking-total-list">
                          <li>
                            <span>Total</span>
                            <span className="total-cost">$160</span>
                          </li>
                          <li>
                            <div className="clinic-booking pt-4">
                              <Link
                                className="btn btn-primary"
                                href={all_routes.productCheckout}
                              >
                                Proceed to checkout
                              </Link>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* /Booking Summary */}
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
    </>
  );
};

export default CartComponents;
