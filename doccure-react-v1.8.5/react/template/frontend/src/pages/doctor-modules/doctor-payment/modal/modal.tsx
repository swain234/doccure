import { Link } from "react-router"

const Modal = () => {
  return (
   <>
  {/* Configuration */}
  <div className="modal fade custom-modals" id="add_configure">
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Configuration</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        </div>
        <form>
          <div className="modal-body">
            <div className="timing-modal">
              <div className="row">
                <div className="col-md-12">
                  <div className="form-wrap mb-0">
                    <label className="col-form-label">Email Address</label>
                    <input type="email" className="form-control" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <div className="modal-btn text-end">
              <Link
                to="#"
                className="btn btn-gray"
                data-bs-toggle="modal"
                data-bs-dismiss="modal"
              >
                Cancel
              </Link>
              <button type="submit" className="btn btn-primary prime-btn">
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
  {/* /Configuration */}
</>

  )
}

export default Modal