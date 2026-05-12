
const AppointmentSection = () => {
  return (
   <>
  {/* Appointment Section */}
  <section className="appointment-section section">
    <div className="container">
      <div className="appointment-content">
        <div className="row">
          <div className="col-xxl-6 col-md-8 mx-auto">
            <h2>
              Book Your Appointment in Simple <span>Four Steps</span>
            </h2>
          </div>
        </div>
        <div className="row">
          <div className="col-xl-3 col-md-6 d-flex">
            <div className="appointment-item flex-fill">
              <h3 className="custom-title">01. Choose Your Service</h3>
              <p>Select the cardiology consultation or test you need.</p>
            </div>
          </div>
          <div className="col-xl-3 col-md-6 d-flex">
            <div className="appointment-item flex-fill">
              <h3 className="custom-title">02. Pick a Doctor &amp; Time</h3>
              <p>Browse specialists and choose a suitable appointment slot.</p>
            </div>
          </div>
          <div className="col-xl-3 col-md-6 d-flex">
            <div className="appointment-item flex-fill">
              <h3 className="custom-title">03. Enter Patient Details</h3>
              <p>Add your basic information and medical notes if any.</p>
            </div>
          </div>
          <div className="col-xl-3 col-md-6 d-flex">
            <div className="appointment-item flex-fill">
              <h3 className="custom-title">04. Confirm &amp; Pay</h3>
              <p>
                Review your booking, make the payment, receive confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Appointment Section End */}
</>

  )
}

export default AppointmentSection