
const Modal = () => {
  return (
    <>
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