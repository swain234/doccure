import PatientSidebar from "@/components/custom-sidebar/patientSidebar"
import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"



const PatientInvoiceComponent = () => {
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
                    Patient
                  </li>
                  <li className="breadcrumb-item active">Invoices</li>
                </ol>
                <h2 className="breadcrumb-title">Invoices</h2>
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
      <div className="content doctor-content">
        <div className="container">
          <div className="row">
            {/* Profile Sidebar */}
            <div className="col-lg-4 col-xl-3 theiaStickySidebar">
              {/* Profile Sidebar */}
              <PatientSidebar />
              {/* /Profile Sidebar */}
            </div>
            {/* / Profile Sidebar */}
            {/* Invoices */}
            <div className="col-lg-8 col-xl-9">
              <div className="dashboard-header">
                <h3>Invoices</h3>
                <ul className="header-list-btns">
                  <li>
                    <div className="input-block dash-search-input">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search"
                      />
                      <span className="search-icon">
                        <i className="isax isax-search-normal" />
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="custom-table">
                <div className="table-responsive">
                  <table className="table table-center mb-0">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Doctor</th>
                        <th>Appointment Date</th>
                        <th>Booked on</th>
                        <th>Amount</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <Link
                            href="#"
                            className="link-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#invoice_view"
                          >
                            #INV1236
                          </Link>
                        </td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.doctorProfile1}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-3"
                                src="assets/img/doctors/doctor-thumb-21.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.doctorProfile1}>Edalin Hendry</Link>
                          </h2>
                        </td>
                        <td>24 Mar 2024</td>
                        <td>21 Mar 2024</td>
                        <td>$300</td>
                        <td>
                          <div className="action-item">
                            <Link
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view"
                            >
                              <i className="isax isax-link-2" />
                            </Link>
                            <Link href="#">
                              <i className="isax isax-import" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <Link
                            href="#"
                            className="link-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#invoice_view"
                          >
                            #NV3656
                          </Link>
                        </td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.doctorProfile1}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-3"
                                src="assets/img/doctors/doctor-thumb-13.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.doctorProfile1}>John Homes</Link>
                          </h2>
                        </td>
                        <td>17 Mar 2024</td>
                        <td>14 Mar 2024</td>
                        <td>$450</td>
                        <td>
                          <div className="action-item">
                            <Link
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view"
                            >
                              <i className="isax isax-link-2" />
                            </Link>
                            <Link href="#">
                              <i className="isax isax-import" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <Link
                            href="#"
                            className="link-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#invoice_view"
                          >
                            #INV1246
                          </Link>
                        </td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.doctorProfile1}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-3"
                                src="assets/img/doctors/doctor-thumb-03.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.doctorProfile1}>Shanta Neill</Link>
                          </h2>
                        </td>
                        <td>11 Mar 2024</td>
                        <td>07 Mar 2024</td>
                        <td>$250</td>
                        <td>
                          <div className="action-item">
                            <Link
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view"
                            >
                              <i className="isax isax-link-2" />
                            </Link>
                            <Link href="#">
                              <i className="isax isax-import" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <Link
                            href="#"
                            className="link-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#invoice_view"
                          >
                            #INV6985
                          </Link>
                        </td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.doctorProfile1}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-3"
                                src="assets/img/doctors/doctor-thumb-08.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.doctorProfile1}>Anthony Tran</Link>
                          </h2>
                        </td>
                        <td>26 Feb 2024</td>
                        <td>23 Feb 2024</td>
                        <td>$320</td>
                        <td>
                          <div className="action-item">
                            <Link
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view"
                            >
                              <i className="isax isax-link-2" />
                            </Link>
                            <Link href="#">
                              <i className="isax isax-import" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <Link
                            href="#"
                            className="link-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#invoice_view"
                          >
                            #INV3659
                          </Link>
                        </td>
                        <td>
                          <h2 className="table-avatar">
                            <Link
                              href={all_routes.doctorProfile1}
                              className="avatar avatar-sm me-2"
                            >
                              <ImageWithBasePath
                                className="avatar-img rounded-3"
                                src="assets/img/doctors/doctor-thumb-01.jpg"
                                alt="User Image"
                              />
                            </Link>
                            <Link href={all_routes.doctorProfile1}>Susan Lingo</Link>
                          </h2>
                        </td>
                        <td>18 Feb 2024</td>
                        <td>15 Feb 2024</td>
                        <td>$480</td>
                        <td>
                          <div className="action-item">
                            <Link
                              href="#"
                              data-bs-toggle="modal"
                              data-bs-target="#invoice_view"
                            >
                              <i className="isax isax-link-2" />
                            </Link>
                            <Link href="#">
                              <i className="isax isax-import" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              {/* Pagination */}
              <div className="pagination dashboard-pagination">
                <ul>
                  <li>
                    <Link href="#" className="page-link prev">
                      Prev
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="page-link">
                      1
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="page-link active">
                      2
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="page-link">
                      3
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="page-link">
                      4
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="page-link next">
                      Next
                    </Link>
                  </li>
                </ul>
              </div>
              {/* /Pagination */}
            </div>
            {/* /Invoices */}
          </div>
        </div>
      </div>
      {/* /Page Content */}

      {/*View Invoice */}
      <div className="modal fade custom-modals" id="invoice_view">
        <div
          className="modal-dialog modal-dialog-centered modal-lg"
          role="document"
        >
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">View Invoice</h3>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div className="modal-body pb-0">
              <div className="prescribe-download">
                <h5>21 Mar 2024</h5>
                <ul>
                  <li>
                    <Link href="#" className="print-link">
                      <i className="isax isax-printer" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#"
                      className="btn btn-md btn-primary-gradient rounded-pill"
                    >
                      Download
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="view-prescribe invoice-content mb-0">
                <div className="invoice-item">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="invoice-logo">
                        <ImageWithBasePath src="assets/img/logo.svg" alt="logo" />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <p className="invoice-details">
                        Invoice No : <span> #INV005</span>
                        <br />
                        Issued: <span>21 Mar 2024</span>
                      </p>
                    </div>
                  </div>
                </div>
                {/* Invoice Item */}
                <div className="invoice-item">
                  <div className="row">
                    <div className="col-md-4">
                      <div className="invoice-info">
                        <h6 className="customer-text">Billing From</h6>
                        <p className="invoice-details invoice-details-two">
                          Edalin Hendry <br />
                          806 Twin Willow Lane, <br />
                          Newyork, USA <br />
                        </p>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="invoice-info">
                        <h6 className="customer-text">Billing To</h6>
                        <p className="invoice-details invoice-details-two">
                          Richard Wilson <br />
                          299 Star Trek Drive
                          <br />
                          Florida, 32405, USA
                          <br />
                        </p>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="invoice-info invoice-info2">
                        <h6 className="customer-text">Payment Method</h6>
                        <p className="invoice-details">
                          Debit Card <br />
                          XXXXXXXXXXXX-2541
                          <br />
                          HDFC Bank
                          <br />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /Invoice Item */}
                {/* Invoice Item */}
                <div className="invoice-item invoice-table-wrap">
                  <div className="row">
                    <div className="col-md-12">
                      <h6>Invoice Details</h6>
                      <div className="invoice-table">
                        <div className="table-responsive">
                          <table className="table table-bordered">
                            <thead>
                              <tr>
                                <th>Description</th>
                                <th>Quatity</th>
                                <th>VAT</th>
                                <th>Total</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="text-gray-9">
                                  General Consultation
                                </td>
                                <td>1</td>
                                <td>$0</td>
                                <td>$150</td>
                              </tr>
                              <tr>
                                <td className="text-gray-9">Video Call</td>
                                <td>1</td>
                                <td>$0</td>
                                <td>$100</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 col-xl-4 ms-auto">
                      <div className="table-responsive">
                        <table className="invoice-table-two table">
                          <tbody>
                            <tr>
                              <th>Subtotal:</th>
                              <td>
                                <span>$350</span>
                              </td>
                            </tr>
                            <tr>
                              <th>Discount:</th>
                              <td>
                                <span>-10%</span>
                              </td>
                            </tr>
                            <tr>
                              <th>Total Amount:</th>
                              <td>
                                <span>$315</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /Invoice Item */}
                {/* Invoice Information */}
                <div className="other-info mb-0">
                  <h6 className="mb-2">Other information</h6>
                  <p className="mb-0">
                    An account of the present illness, which includes the
                    circumstances surrounding the onset of recent health changes and
                    the chronology of subsequent events that have led the patient to
                    seek medicine
                  </p>
                </div>
                {/* /Invoice Information */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /View Invoice */}
      {/* start offcanvas */}
      <div
        className="offcanvas offcanvas-top search_popup"
        tabIndex={-1}
        id="search_popup"
      >
        <div className="offcanvas-header">
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          >
            <i className="isax isax-close-circle" />
          </button>
        </div>
        <div className="offcanvas-body">
          <div className="support-item-three w-50">
            <input
              type="text"
              className="inpts"
              placeholder="Search Your Keywords"
            />
            <Link href="#" className="submit btn">
              {" "}
              <i className="isax isax-arrow-right-1" />
            </Link>
          </div>
        </div>
      </div>
      {/* end offcanvas */}
      {/* start offcanvas */}
      <div
        className="offcanvas offcanvas-offset offcanvas-end support_popup"
        tabIndex={-1}
        id="support_item"
      >
        <div className="offcanvas-header">
          <Link href={all_routes.home}>
            <ImageWithBasePath src="assets/img/logo.svg" alt="logo" className="img-fluid logo" />
          </Link>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          >
            <i className="isax isax-close-circle" />
          </button>
        </div>
        <div className="offcanvas-body">
          {/* Item 1 */}
          <div className="about-popup-item">
            <h3 className="title">About Doccure</h3>
            <p>
              Modern healthcare platform designed to simplify the way patients
              connect with doctors, clinics &amp; medical services.
            </p>
            <div className="about-img d-flex align-items-center gap-2 justify-content-between">
              <Link href="assets/img/banner/about-img-1.jpg" data-fancybox="gallery">
                <ImageWithBasePath
                  src="assets/img/banner/about-img-1.jpg"
                  alt="about-img-1"
                  className="img-fluid"
                />
              </Link>
              <Link href="assets/img/banner/about-img-2.jpg" data-fancybox="gallery">
                <ImageWithBasePath
                  src="assets/img/banner/about-img-2.jpg"
                  alt="about-img-1"
                  className="img-fluid"
                />
              </Link>
              <Link href="assets/img/banner/about-img-3.jpg" data-fancybox="gallery">
                <ImageWithBasePath
                  src="assets/img/banner/about-img-3.jpg"
                  alt="about-img-1"
                  className="img-fluid"
                />
              </Link>
            </div>
          </div>
          {/* Item 2 */}
          <div className="about-popup-item">
            <h3 className="title">Our Locations</h3>
            <div className="loction-item mb-3">
              <h4 className="title">California</h4>
              <p className="location">1250 Sunset, Los Angeles, CA</p>
            </div>
            <div className="loction-item">
              <h4 className="title">Los Angeles</h4>
              <p className="location">669 Boulevard, Los Angeles</p>
            </div>
          </div>
          {/* Item 3 */}
          <div className="about-popup-item">
            <h3 className="title">Contact Information</h3>
            <div className="support-item mb-3">
              <div className="avatar avatar-lg bg-primary rounded-circle">
                <i className="isax isax-messages-3" />
              </div>
              <div>
                <p className="title">General Inquiries</p>
                <h5 className="link">info@example.com</h5>
              </div>
            </div>
            <div className="support-item">
              <div className="avatar avatar-lg bg-primary rounded-circle">
                <i className="isax isax-call-calling" />
              </div>
              <div>
                <p className="title">Emergency Cases</p>
                <h5 className="link">+1 24565 89856</h5>
              </div>
            </div>
          </div>
          {/* Item 3 */}
          <div className="about-popup-item border-0">
            <h3 className="title">Follow Us</h3>
            <ul className="d-flex align-items-center gap-2 social-iyem">
              <li>
                <Link href="#" className="social-icon">
                  <i className="fa-brands fa-facebook" />
                </Link>
              </li>
              <li>
                <Link href="#" className="social-icon">
                  <i className="fa-brands fa-x-twitter" />
                </Link>
              </li>
              <li>
                <Link href="#" className="social-icon">
                  <i className="fa-brands fa-instagram" />
                </Link>
              </li>
              <li>
                <Link href="#" className="social-icon">
                  <i className="fa-brands fa-linkedin" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <ImageWithBasePath
          src="assets/img/bg/offcanvas-bg.png"
          alt="element"
          className="element-01"
        />
      </div>
      {/* end offcanvas */}

    </>

  )
}

export default PatientInvoiceComponent