import { all_routes } from "@/routes/all_routes"
import { Link } from "react-router"

const SupportSection = () => {
  return (
    <>
    {/* support Section */}
    <section className="journey-section-eight section wow fadeInUp" data-wow-duration="1s" >
        <div className="container">
        {/* start row */}
            <div className="row g-5">
                <div className="col-xl-4 col-lg-6">
                    <div className="journey-item-eight">
                        <div className="journey-icon">
                            <i className="isax isax-profile-tick5" />
                        </div>
                        <div className="journey-content">
                            <h3 className="custom-title">
                                Expert Professionals and World Class Facilities
                            </h3>
                            <Link to={all_routes.doctorAppointments}>
                                Find Doctors
                                <i className="isax isax-arrow-right-3" />{" "}
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="col-xl-4 col-lg-6">
                    <div className="journey-item-eight">
                        <div className="journey-icon">
                            <i className="isax isax-ticket-star5" />
                        </div>
                        <div className="journey-content">
                            <h3 className="custom-title">
                                Specialty Eyecare treatment for all
                            </h3>
                            <Link to={all_routes.doctorAppointments}>
                                Book an Appointment
                                <i className="isax isax-arrow-right-3" />{" "}
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="col-xl-4 col-lg-6">
                    <div className="journey-item-eight">
                        <div className="journey-icon">
                            <i className="isax isax-calendar-15" />
                        </div>
                        <div className="journey-content">
                            <h3 className="custom-title">
                                Online Appointment and Excellent Treatment
                            </h3>
                            <Link to={all_routes.doctorAppointments}>
                                View all Services
                                <i className="isax isax-arrow-right-3" />{" "}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        {/* end row */}
        </div>
    </section>
    {/* support Section */}
    </>

  )
}

export default SupportSection