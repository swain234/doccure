
const Modal = () => {
  return (
<>
  {/* Add Modal */}
  <div
    className="modal fade"
    id="Add_Specialities_details"
    aria-hidden="true"
    role="dialog"
  >
    <div className="modal-dialog modal-dialog-centered" role="document">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Add Specialities</h5>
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
                  <label className="mb-2">Specialities</label>
                  <input type="text" className="form-control" />
                </div>
              </div>
              <div className="col-12 col-sm-6">
                <div className="mb-3">
                  <label className="mb-2">Image</label>
                  <input type="file" className="form-control" />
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
  {/* /ADD Modal */}
  {/* Edit Details Modal */}
  <div
    className="modal fade"
    id="edit_specialities_details"
    aria-hidden="true"
    role="dialog"
  >
    <div className="modal-dialog modal-dialog-centered" role="document">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title">Edit Specialities</h5>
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
                  <label className="mb-2">Specialities</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Cardiology"
                  />
                </div>
              </div>
              <div className="col-12 col-sm-6">
                <div className="mb-3">
                  <label className="mb-2">Image</label>
                  <input type="file" className="form-control" />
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