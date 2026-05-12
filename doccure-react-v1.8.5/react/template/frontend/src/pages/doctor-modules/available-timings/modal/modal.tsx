import CommonSelect from "@/components/common-select/commonSelect";
import { AppointmentDurations, AppointmentIntervals } from "@/core/data/json/selectOption";
import { Link } from "react-router";

const Modal = () => {
  return (
    <>
      {/* Add Slots */}
      <div className="modal fade custom-modals" id="add_slot">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Add New Slot</h5>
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
                    <div className="col-md-6">
                      <div className="form-wrap">
                        <label className="col-form-label">Start Time</label>
                        <input
                          type="text"
                          className="form-control timepicker1"
                          defaultValue="04:00 PM"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-wrap">
                        <label className="col-form-label">End Time</label>
                        <input
                          type="text"
                          className="form-control timepicker1"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-wrap">
                        <label className="col-form-label">
                          Appointment Intervals
                        </label>
                        <CommonSelect
                          options={AppointmentIntervals}
                          className="select"
                          defaultValue={AppointmentIntervals[0]}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-wrap">
                        <label className="col-form-label">
                          Appointment Durations
                        </label>
                       <CommonSelect
                          options={AppointmentDurations}
                          className="select"
                          defaultValue={AppointmentDurations[0]}
                        />
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-wrap mb-0">
                        <label className="col-form-label d-block">
                          Assign Appointment Spaces
                        </label>
                        <div className="custom-control form-check custom-control-inline">
                          <input
                            type="radio"
                            id="space1"
                            name="rating_option"
                            className="form-check-input"
                            defaultValue="price_free"
                            defaultChecked
                          />
                          <label className="form-check-label" htmlFor="space1">
                            Space 1
                          </label>
                        </div>
                        <div className="custom-control form-check custom-control-inline">
                          <input
                            type="radio"
                            id="space2"
                            name="rating_option"
                            className="form-check-input"
                            defaultValue="price_free"
                            defaultChecked
                          />
                          <label className="form-check-label" htmlFor="space2">
                            Space 2
                          </label>
                        </div>
                        <div className="custom-control form-check custom-control-inline">
                          <input
                            type="radio"
                            id="space3"
                            name="rating_option"
                            className="form-check-input"
                            defaultValue="price_free"
                            defaultChecked
                          />
                          <label className="form-check-label" htmlFor="space3">
                            Space 3
                          </label>
                        </div>
                        <div className="custom-control form-check custom-control-inline">
                          <input
                            type="radio"
                            id="space4"
                            name="rating_option"
                            className="form-check-input"
                            defaultValue="price_free"
                            defaultChecked
                          />
                          <label className="form-check-label" htmlFor="space4">
                            Space 4
                          </label>
                        </div>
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
      {/* /Add Slots */}
      {/* Remove Slots */}
      <div className="modal fade info-modal" id="delete_slot">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <div className="success-wrap">
                <div className="success-info">
                  <div className="text-center">
                    <span className="icon-success bg-red">
                      <i className="fa-solid fa-xmark" />
                    </span>
                    <h3>Remove Slots</h3>
                    <p>Are you sure you want to remove this slots?</p>
                  </div>
                </div>
              </div>
              <div className="modal-btn text-center">
                <Link
                  to="#"
                  className="btn btn-gray"
                  data-bs-toggle="modal"
                  data-bs-dismiss="modal"
                >
                  Yes, Remove
                </Link>
                <button className="btn btn-primary prime-btn">
                  No, i Changed my mind
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Remove Slots */}
    </>
  );
};

export default Modal;
