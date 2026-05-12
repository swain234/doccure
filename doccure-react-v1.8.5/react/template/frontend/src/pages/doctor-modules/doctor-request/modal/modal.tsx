import { all_routes } from "@/routes/all_routes";
import { Link } from "react-router";

const Modal = () => {
  return (
    <>
      {/* Appointment Accepted Modal */}
      <div className="modal fade info-modal" id="accept_appointment">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <div className="success-wrap text-center">
                <span className="icon-success">
                  <i className="fa-solid fa-calendar-check" />
                </span>
                <h3>Appointment Accepted</h3>
                <p>Your Appointment has been scheduled on 23 Mar 2023</p>
                <Link
                  to={all_routes.appointments}
                  className="btn btn-primary prime-btn"
                >
                  Go to Appointments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Appointment Accepted Modal */}
      {/* Appointment Cancel Modal */}
      <div className="modal fade info-modal" id="cancel_appointment">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <div className="success-wrap">
                <div className="success-info">
                  <div className="text-center">
                    <span className="icon-success bg-red">
                      <i className="fa-solid fa-xmark" />
                    </span>
                    <h3>Are you Sure</h3>
                    <p>Do you want to Cancel Appointment</p>
                  </div>
                  <div className="form-wrap">
                    <label className="col-form-label">
                      Cancel Reason <span className="text-danger">*</span>
                    </label>
                    <textarea
                      className="form-control"
                      rows={4}
                      defaultValue={""}
                    />
                  </div>
                  <div className="form-wrap">
                    <div className="custom-control form-check custom-control-inline">
                      <input
                        type="radio"
                        id="reshedule"
                        name="rating_option"
                        className="form-check-input"
                        defaultValue="price_free"
                        defaultChecked
                      />
                      <label className="form-check-label" htmlFor="reshedule">
                        Cancel with Reschedule
                      </label>
                    </div>
                  </div>
                  <div className="form-wrap">
                    <div className="custom-control form-check custom-control-inline">
                      <input
                        type="radio"
                        id="refund"
                        name="rating_option"
                        className="form-check-input"
                        defaultValue="price_free"
                        defaultChecked
                      />
                      <label className="form-check-label" htmlFor="refund">
                        Cancel with Request Refund
                      </label>
                    </div>
                  </div>
                </div>
                <div className="modal-button">
                  <div className="row gx-3">
                    <div className="col-sm-6">
                      <Link
                        to="#"
                        className="btn btn-gray w-100"
                        data-bs-toggle="modal"
                        data-bs-dismiss="modal"
                      >
                        No, I change my mind
                      </Link>
                    </div>
                    <div className="col-sm-6">
                      <Link
                        to={all_routes.appointments}
                        className="btn btn-primary prime-btn w-100"
                      >
                        Go to Appointments
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Appointment Cancel Modal */}
    </>
  );
};

export default Modal;
