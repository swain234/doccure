import ImageWithBasePath from "@/components/image-with-base-path";
import Link from "next/link";


const Modal = () => {
  return (
    <>
      {/* Appointment Details Modal */}
      <div className="modal fade custom-modal" id="appt_details">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Appointment Details</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <ul className="info-details">
                <li>
                  <div className="details-header">
                    <div className="row">
                      <div className="col-md-6">
                        <span className="title">#APT0001</span>
                        <span className="text">21 Oct 2023 10:00 AM</span>
                      </div>
                      <div className="col-md-6">
                        <div className="text-end">
                          <button
                            type="button"
                            className="btn bg-success-light btn-sm"
                            id="topup_status"
                          >
                            Completed
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <span className="title">Status:</span>
                  <span className="text">Completed</span>
                </li>
                <li>
                  <span className="title">Confirm Date:</span>
                  <span className="text">29 Jun 2023</span>
                </li>
                <li>
                  <span className="title">Paid Amount</span>
                  <span className="text">$450</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* /Appointment Details Modal */}

      {/* Appointment Details Modal */}
      <div
        className="modal fade custom-modal custom-modal-two"
        id="reject_reason"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Reject Reason</h5>
              <button type="button" data-bs-dismiss="modal" aria-label="Close">
                <span>
                  <i className="fa-solid fa-x" />
                </span>
              </button>
            </div>
            <div className="modal-body">
              <div className="reason-of-rejection">
                <p>
                  I have an urgent surgery, while our Appointment so i am
                  rejecting appointment, you can book an reschedule by next
                  week.
                </p>
                <span className="text-danger">
                  Cancelled By You on 23 March 2023
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Appointment Details Modal */}

      {/* Appointment End Modal */}
      <div className="modal fade info-modal" id="end_session">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <div className="success-wrap">
                <div className="success-info">
                  <div className="text-center">
                    <span className="icon-success bg-blue">
                      <i className="fa-solid fa-calendar-check" />
                    </span>
                    <h3>Session Ended</h3>
                    <p>Your Appointment has been Ended</p>
                  </div>
                </div>
              </div>
              <div className="modal-btn text-center">
                <Link
                  href="#"
                  className="btn btn-gray"
                  data-bs-toggle="modal"
                  data-bs-dismiss="modal"
                >
                  Go to Appointments
                </Link>
                <Link
                  href="#"
                  data-bs-toggle="modal"
                  data-bs-target="#view_prescription"
                  className="btn btn-primary prime-btn"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Appointment End Modal */}
      {/*View Prescription */}
      <div className="modal fade custom-modals" id="view_prescription">
        <div
          className="modal-dialog modal-dialog-centered modal-lg"
          role="document"
        >
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">View Details</h3>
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
                      <i className="fa-solid fa-print" />
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="btn btn-primary prime-btn">
                      Download
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="view-prescribe-details">
                <div className="hospital-addr">
                  <div className="invoice-logo">
                    <ImageWithBasePath src="assets/img/logo.svg" alt="logo" />
                  </div>
                  <h5>
                    16, Wardlow, Buxton, Derbyshire, SK17 8RW. Phone : 01298
                    872268{" "}
                  </h5>
                  <p>Monday to Sunday - 09:30am to 12:00pm</p>
                </div>
                {/* Invoice Item */}
                <div className="invoice-item">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="invoice-info">
                        <h6 className="customer-text">Dr Edalin Hendry</h6>
                        <p>BDS, MDS - Oral &amp; Maxillofacial Surgery</p>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="invoice-info2">
                        <p>
                          <span>Date : </span>25 Jan 2024, 07:00
                        </p>
                        <p>
                          <span>Appointment Type :</span>Video
                        </p>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="patient-id">
                        <h6>Patient Details</h6>
                        <div className="patient-det">
                          <h6>Kelly Joseph</h6>
                          <ul>
                            <li>28Y / Male</li>
                            <li>Blood : O+ve</li>
                            <li>
                              Patient / Consult ID : OP1245654 / C243546566{" "}
                            </li>
                            <li>Type : Outpatient</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /Invoice Item */}
                <div className="appointment-notes">
                  <h3>Appointment Note</h3>
                </div>
                <div className="appoint-wrap">
                  <h5>Vitals</h5>
                  <ul>
                    <li>
                      <span>Pulse : </span> 64 Bpm
                    </li>
                    <li>
                      <span>Systolic BP : </span>100mmHg
                    </li>
                    <li>
                      <span>Diastolic : </span>60mmHg
                    </li>
                    <li>
                      <span>Spo2 : </span>100%
                    </li>
                    <li>
                      <span>BSA : </span>1.68
                    </li>
                    <li>
                      <span>Height :</span>159 cm
                    </li>
                    <li>
                      <span>Weight : </span>64 Kg
                    </li>
                    <li>
                      <span>Patient Direct from : </span>Walk in / OPD
                    </li>
                    <li>
                      <span>Body Mass Index : </span>25.16 BMI
                    </li>
                    <li>
                      <span>Allergies : </span>Pain near left chest, Pelvic
                      salinity
                    </li>
                  </ul>
                </div>
                <div className="appoint-wrap">
                  <h5>Previous Medical History</h5>
                  <p>
                    The patient has a history of type 2 diabetes mellitus
                    diagnosed in 2018, well-controlled on metformin.
                    Additionally, the patient underwent appendectomy in 2020
                    without postoperative complications.
                  </p>
                </div>
                <div className="appoint-wrap">
                  <h5>Clinical Notes</h5>
                  <p>
                    The patient presents with a 3-day history of worsening cough
                    and fever, peaking at 38.5°C, noted for decreased appetite.
                    Physical examination reveals bilateral wheezing and crackles
                    on lung auscultation, suggestive of a respiratory infection.
                  </p>
                </div>
                <div className="appoint-wrap">
                  <h5>Complaint</h5>
                  <p>
                    An account of the present illness, which includes the
                    circumstances surrounding the onset of recent health changes
                    and the chronology of subsequent events that have led the
                    patient to seek medi
                  </p>
                </div>
                <div className="appoint-wrap">
                  <h5>Medications</h5>
                  <p>
                    The patient has a history of type 2 diabetes mellitus
                    diagnosed in 2018, well-controlled on metformin.
                    Additionally, the patient underwent appendectomy in 2020
                    without postoperative complications.
                  </p>
                </div>
                <div className="appoint-wrap">
                  <h5>Advice</h5>
                  <p>
                    An account of the present illness, which includes the
                    circumstances surrounding the onset of recent health changes
                    and the chronology of subsequent events that have led the
                    patient to seek medicine
                  </p>
                </div>
                <div className="appoint-wrap">
                  <h5>Lab Tests</h5>
                  <p className="mb-0">1. Liver Function Tests (LFTs)</p>
                  <p>2. Hemoglobin A1c (HbA1c)</p>
                </div>
                <div className="appoint-wrap">
                  <h5>Follow Up</h5>
                  <p className="mb-0">After 3 Months in empty Stomach</p>
                  <p>Lab test for Glucose Level</p>
                </div>
                {/* Invoice Item */}
                <div className="invoice-item invoice-table-wrap">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="table-responsive inv-table">
                        <table className="invoice-table table table-bordered">
                          <thead>
                            <tr>
                              <th>SNO</th>
                              <th>Medecine Name</th>
                              <th>Dosage</th>
                              <th>Frequency</th>
                              <th>Duration</th>
                              <th>Timings</th>
                              <th>Instruction</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>1</td>
                              <td>Ecosprin 75MG [Asprin 75 MG Oral Tab]</td>
                              <td>
                                75 mg <span>Oral Tab</span>
                              </td>
                              <td>1-0-0-1</td>
                              <td>1 month</td>
                              <td>Before Meal</td>
                              <td>Take in alternate das, with hot water</td>
                            </tr>
                            <tr>
                              <td>2</td>
                              <td>Alexer 90MG Tab</td>
                              <td>
                                90 mg <span>Oral Tab</span>
                              </td>
                              <td>1-0-0-1</td>
                              <td>1 month</td>
                              <td>Before Meal</td>
                              <td>Take in alternate das, with hot water</td>
                            </tr>
                            <tr>
                              <td>3</td>
                              <td>Ramistar XL2.5</td>
                              <td>
                                60 mg <span>Oral Tab</span>
                              </td>
                              <td>1-0-0-0</td>
                              <td>1 month</td>
                              <td>After Meal</td>
                              <td>Take in alternate das, with hot water</td>
                            </tr>
                            <tr>
                              <td>4</td>
                              <td>Metscore</td>
                              <td>
                                90 mg <span>Oral Tab</span>
                              </td>
                              <td>1-0-0-1</td>
                              <td>1 month</td>
                              <td>After Meal</td>
                              <td>Take in alternate das, with hot water</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                {/* /Invoice Item */}
                <div className="row align-items-center">
                  <div className="col-md-6">
                    <div className="scan-wrap">
                      <h6>Scan to download report</h6>
                      <ImageWithBasePath src="assets/img/scan.png" alt="scan" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="prescriber-info">
                      <h6>Dr. Edalin Hendry</h6>
                      <p>Dept of Cardiology</p>
                    </div>
                  </div>
                </div>
                <ul className="nav inv-paginate justify-content-center">
                  <li>Page 01 of 02</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /View Prescription */}
    </>
  );
};

export default Modal;
