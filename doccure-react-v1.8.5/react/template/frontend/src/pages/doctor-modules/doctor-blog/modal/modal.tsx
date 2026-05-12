import { Link } from "react-router"

const Modal = () => {
  return (
<>
  {/* Model */}
  <div
    className="modal fade"
    id="deleteConfirmModal"
    tabIndex={-1}
    role="dialog"
    aria-labelledby="deleteConfirmModal"
    aria-hidden="true"
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div className="modal-body">
          <p id="acc_msg" />
        </div>
        <div className="modal-footer">
          <Link
            to="#"
            className="btn btn-success si_accept_confirm"
          >
            Yes
          </Link>
          <button
            type="button"
            className="btn btn-danger si_accept_cancel"
            data-bs-dismiss="modal"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
  <div
    className="modal fade"
    id="deleteNotConfirmModal"
    tabIndex={-1}
    role="dialog"
    aria-labelledby="deleteNotConfirmModal"
    style={{ display: "none" }}
    aria-hidden="true"
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title" id="acc_title">
            Inactive Service?
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div className="modal-body">
          <p id="acc_msg1">Service is Booked and Inprogress..</p>
        </div>
        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-danger si_accept_cancel"
            data-bs-dismiss="modal"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  </div>
  {/* /Model */}
</>

  )
}

export default Modal