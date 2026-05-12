
const Modal = () => {
  return (
   <>
  {/* Edit Details Modal */}
  <div
    className="modal fade"
    id="edit_invoice_report"
    aria-hidden="true"
    role="dialog"
  >
    <div className="modal-dialog modal-dialog-centered" role="document">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Edit Invoice Report</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div className="modal-body">
          <form>
            <div className="row">
              <div className="col-12 col-sm-6">
                <div className="mb-3">
                  <label className="mb-2">Invoice Number</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="#INV-0001"
                  />
                </div>
              </div>
              <div className="col-12 col-sm-6">
                <div className="mb-3">
                  <label className="mb-2">Patient ID</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="	#PT002"
                  />
                </div>
              </div>
              <div className="col-12 col-sm-6">
                <div className="mb-3">
                  <label className="mb-2">Patient Name</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="R Amer"
                  />
                </div>
              </div>
              <div className="col-12 col-sm-6">
                <div className="mb-3">
                  <label className="mb-2">Patient Image</label>
                  <input type="file" className="form-control" />
                </div>
              </div>
              <div className="col-12 col-sm-6">
                <div className="mb-3">
                  <label className="mb-2">Total Amount</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="$200.00"
                  />
                </div>
              </div>
              <div className="col-12 col-sm-6">
                <div className="mb-3">
                  <label className="mb-2">Created Date</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="29th Oct 2023"
                  />
                </div>
              </div>
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Save
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
  {/* /Edit Details Modal */}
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

  )
}

export default Modal