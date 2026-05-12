import ImageWithBasePath from "@/components/image-with-base-path"


const JourneySection = () => {
  return (
   <>
  {/* Start Journey Section */}
  <section className="journey-section-five section">
    <div className="container">
      {/* start row */}
      <div className="row align-items-center">
        <div className="col-lg-6">
          <div className="section-header section-header-five">
            <div className="section-sub-title">
              {" "}
              <ImageWithBasePath
                src="assets/img/icons/title-icon1.svg"
                alt="icon"
                className="img-fluid img-1"
              />
              OUR PROCESS
            </div>
            <h2 className="section-title">Our Appointment Journey</h2>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="journey-right">
            <div className="section-header section-header-five">
              <p className="mt-0">
                Booking an ENT consultation is easy and transparent. Patients
                can explore services, select an experienced ENT specialist,
                schedule a suitable date and time, and complete the appointment
                in minutes.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
      {/* start row */}
      <div className="row">
        <div className="col-lg-6">
          <div className="journey-img">
            <ImageWithBasePath
              src="assets/img/about/journey-img.jpg"
              alt="journey-img"
              className="img-fluid img-1"
            />
          </div>
        </div>
        <div className="col-lg-6">
          {/* Item 1 */}
          <div className="journey-item-five">
            <div className="count">01</div>
            <div>
              <h3 className="custom-title">
                Choose Your Service &amp; Specialist
              </h3>
              <p className="description">
                Select the ENT concern (ear, nose, throat) and pick the right
                doctor based on expertise.
              </p>
            </div>
          </div>
          {/* Item 2 */}
          <div className="journey-item-five">
            <div className="count">02</div>
            <div>
              <h3 className="custom-title">Select Date &amp; Time</h3>
              <p className="description">
                Choose a convenient date and time from the doctor’s available
                schedule to book your appointment without any hassle.
              </p>
            </div>
          </div>
          {/* Item 3 */}
          <div className="journey-item-five mb-0">
            <div className="count">03</div>
            <div>
              <h3 className="custom-title">Pick Your Doctor &amp; Service</h3>
              <p className="description">
                Choose a convenient date and time from the doctor’s available
                schedule to book your appointment without any hassle.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
  </section>
  {/* End Journey Section */}
</>

  )
}

export default JourneySection