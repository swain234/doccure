import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const Modal = () => {
  return (
  <>
  {/* Payment Request Moodal */}
  <div
    className="modal fade custom-modal custom-modal-two modal-lg"
    id="payment_request"
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">
            Payment Request{" "}
            <span className="text-danger request-id">
              Request ID : #RQ-1323
            </span>
          </h5>
          <button type="button" data-bs-dismiss="modal" aria-label="Close">
            <span>
              <i className="fa-solid fa-x" />
            </span>
          </button>
        </div>
        <div className="modal-body">
          <form>
            <div className="input-block input-block-new">
              <label className="form-label">Request Amount</label>
              <input type="text" className="form-control" />
            </div>
            <div className="input-block input-block-new">
              <label className="form-label">Description</label>
              <textarea rows={3} className="form-control" defaultValue={""} />
            </div>
            <div className="form-set-button">
              <button className="btn btn-light" type="button">
                Cancel
              </button>
              <button className="btn btn-primary" type="submit">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
  {/* /Payment Request Moodal */}
  {/* Account Details Modal*/}
  <div
    className="modal fade custom-modal custom-modal-two modal-lg"
    id="account_details"
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Account Details</h5>
          <button type="button" data-bs-dismiss="modal" aria-label="Close">
            <span>
              <i className="fa-solid fa-x" />
            </span>
          </button>
        </div>
        <div className="modal-body">
          <form action="accounts.htm;">
            <div className="input-block input-block-new">
              <label className="form-label">Bank Name</label>
              <input type="text" className="form-control" />
            </div>
            <div className="input-block input-block-new">
              <label className="form-label">Branch Name</label>
              <input type="text" className="form-control" />
            </div>
            <div className="input-block input-block-new">
              <label className="form-label">Account Number</label>
              <input type="text" className="form-control" />
            </div>
            <div className="input-block input-block-new">
              <label className="form-label">Account Name</label>
              <input type="text" className="form-control" />
            </div>
            <div className="form-set-button">
              <button className="btn btn-light" type="button">
                Cancel
              </button>
              <button className="btn btn-primary" type="submit">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
  {/* /Account Details Modal*/}
  {/* Other Accounts Modal*/}
  <div
    className="modal fade custom-modal custom-modal-two modal-lg"
    id="other_accounts"
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Other Accounts</h5>
          <button type="button" data-bs-dismiss="modal" aria-label="Close">
            <span>
              <i className="fa-solid fa-x" />
            </span>
          </button>
        </div>
        <div className="modal-body">
          <div className="other-accounts-info">
            <ul>
              <li>
                <ul className="other-bank-info">
                  <li>
                    <h6>Name</h6>
                    <span>Citi Bank Inc</span>
                  </li>
                  <li>
                    <h6>Account No</h6>
                    <span>5396 5250 1908 XXXX</span>
                  </li>
                  <li>
                    <h6>Branch</h6>
                    <span>London</span>
                  </li>
                  <li>
                    <h6>Name on Bank Account</h6>
                    <span>Edalin Hendry</span>
                  </li>
                  <li>
                    <Link href="#">Current</Link>
                  </li>
                </ul>
              </li>
              <li>
                <ul className="other-bank-info">
                  <li>
                    <h6>Name</h6>
                    <span>HDFC Bank Inc</span>
                  </li>
                  <li>
                    <h6>Account No</h6>
                    <span>7382 4924 4924 XXXX</span>
                  </li>
                  <li>
                    <h6>Branch</h6>
                    <span>New York</span>
                  </li>
                  <li>
                    <h6>Name on Bank Account</h6>
                    <span>Edalin Hendry</span>
                  </li>
                  <li>
                    <Link href="#">Change to default</Link>
                  </li>
                </ul>
              </li>
              <li>
                <ul className="other-bank-info">
                  <li>
                    <h6>Name</h6>
                    <span>Union Bank Inc</span>
                  </li>
                  <li>
                    <h6>Account No</h6>
                    <span>8934 4902 9024 XXXX</span>
                  </li>
                  <li>
                    <h6>Branch</h6>
                    <span>Chicago</span>
                  </li>
                  <li>
                    <h6>Name on Bank Account</h6>
                    <span>Edalin Hendry</span>
                  </li>
                  <li>
                    <Link href="#">Change to default</Link>
                  </li>
                </ul>
              </li>
              <li>
                <ul className="other-bank-info">
                  <li>
                    <h6>Name</h6>
                    <span>KVB Bank Inc</span>
                  </li>
                  <li>
                    <h6>Account No</h6>
                    <span>5892 4920 4829 XXXX</span>
                  </li>
                  <li>
                    <h6>Branch</h6>
                    <span>Austin</span>
                  </li>
                  <li>
                    <h6>Name on Bank Account</h6>
                    <span>Edalin Hendry</span>
                  </li>
                  <li>
                    <Link href="#">Change to default</Link>
                  </li>
                </ul>
              </li>
            </ul>
            <Link
              href="#"
              className="btn btn-primary prime-btn w-100 mt-2"
              data-bs-dismiss="modal"
            >
              Close
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* /Other Accounts Modal*/}
  {/* Request Completed Modal*/}
  <div
    className="modal fade custom-modal custom-modal-two"
    id="request_details_modal"
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">
            Request Details{" "}
            <span className="badge badge-success-bg">Completed</span>
          </h5>
          <button type="button" data-bs-dismiss="modal" aria-label="Close">
            <span>
              <i className="fa-solid fa-x" />
            </span>
          </button>
        </div>
        <div className="modal-body">
          <div className="completed-request">
            <ul>
              <li>
                <h6>ID</h6>
                <span>#AC-1234</span>
              </li>
              <li>
                <h6>Requested on</h6>
                <span>24 Mar 2024</span>
              </li>
              <li>
                <h6>Credited Date</h6>
                <span>24 Mar 2024</span>
              </li>
              <li>
                <h6>Amount</h6>
                <span className="text-blue">$300</span>
              </li>
            </ul>
            <div className="bank-detail">
              <h4>Bank Details</h4>
              <div className="accont-information">
                <h6>Name</h6>
                <span>Citi Bank Inc</span>
              </div>
              <div className="accont-information">
                <h6>Account No</h6>
                <span>5396 5250 1908 XXXX</span>
              </div>
              <div className="accont-information">
                <h6>Branch</h6>
                <span>London</span>
              </div>
            </div>
            <div className="request-des">
              <h4>Reqeust Description</h4>
              <p>
                I recently completed a series of dental treatments with
                Dr.Edalin Hendry, and I couldn't be more pleased with the
                results. From my very first appointment.
              </p>
            </div>
            <Link
              href="#"
              className="btn btn-primary prime-btn w-100"
              data-bs-dismiss="modal"
            >
              Close
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* /Request Completed Modal*/}
  {/* Request Cancel Modal*/}
  <div
    className="modal fade custom-modal custom-modal-two"
    id="request_cancel_modal"
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">
            Request Details{" "}
            <span className="badge badge-danger-bg">Cancelled</span>
          </h5>
          <button type="button" data-bs-dismiss="modal" aria-label="Close">
            <span>
              <i className="fa-solid fa-x" />
            </span>
          </button>
        </div>
        <div className="modal-body">
          <div className="cancelled-request">
            <div className="canceled-user-info d-flex align-items-center">
              <div className="patinet-information">
                <Link href={all_routes.doctorUpcomingAppointment}>
                  <ImageWithBasePath
                    src="assets/img/doctors-dashboard/profile-01.jpg"
                    alt="User Image"
                  />
                </Link>
                <div className="patient-info">
                  <p>#Apt0001</p>
                  <h6>
                    <Link href={all_routes.doctorUpcomingAppointment}>Adrian</Link>
                  </h6>
                </div>
              </div>
              <div className="email-info">
                <ul>
                  <li>
                    <i className="fa-solid fa-envelope" />
                    adran@example.com
                  </li>
                  <li>
                    <i className="fa-solid fa-phone" />
                    +1 504 368 6874
                  </li>
                </ul>
              </div>
            </div>
            <div className="cancellation-fees">
              <h6>Consultation Fees : $200</h6>
              <div className="cancellation-info">
                <div className="appointment-type">
                  <p className="md-text">Type of Appointment</p>
                  <p>
                    <i className="fa-solid fa-building text-green" />
                    Direct Visit
                  </p>
                </div>
                <div className="appointment-type">
                  <p className="md-text">Clinic Location</p>
                  <p>Adrian’s Dentistry</p>
                </div>
              </div>
            </div>
            <div className="cancel-reason">
              <h5>Reason</h5>
              <p>
                I have an urgent surgery, while our Appointment so i am
                rejecting appointment{" "}
              </p>
              <span className="text-danger">
                Cancelled By You on 23 Mar 2024
              </span>
            </div>
            <span className="text-blue refund">Status : Refund Accepted</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* /Request Cancel Modal*/}
</>

  )
}

export default Modal