"use client";
import ImageWithBasePath from "@/components/image-with-base-path"

const BookSection = () => {
  return (
    <>
    {/* Book Section */}
    <section className="book-section-eight section wow fadeInUp" data-wow-duration="1s" >
        <div className="container">
            {/* start row */}
            <div className="row mb-4">
                <div className="col-lg-6">
                    <div className="section-header section-header-eight">
                        <div className="section-sub-title">
                            <span className="dot" />
                            Simple Booking Process
                        </div>
                        <h3 className="section-title mb-0">
                            How to Book Your
                            <br /> Eye <span className="line">Care Appointment</span>
                        </h3>
                    </div>
                </div>
                <div className="col-lg-6">
                    <ImageWithBasePath src="assets/img/team/team-img.jpg" alt="team" className="img-fluid rounded d-lg-block d-none" />
                </div>
            </div>
            {/* end row */}
            {/* start row */}
            <div className="row g-4 justify-content-center">
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                    <div className="book-item-eight">
                        <div className="book-icon">
                            <i className="isax isax-additem5" />
                        </div>
                        <h3 className="custom-title"> Select Your Service</h3>
                        <p>
                            Choose from vision tests, LASIK screening, cataract evaluation,
                            retina care &amp; more.
                        </p>
                        <h4 className="count">01</h4>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                    <div className="book-item-eight">
                        <div className="book-icon">
                            <i className="isax isax-security-user5" />
                        </div>
                        <h3 className="custom-title"> Pick Your Specialist</h3>
                        <p>
                            Choose from vision tests, LASIK screening, cataract evaluation,
                            retina care &amp; more.
                        </p>
                        <h4 className="count">02</h4>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                    <div className="book-item-eight">
                        <div className="book-icon">
                            <i className="isax isax-calendar-tick5" />
                        </div>
                        <h3 className="custom-title"> Choose Date &amp; Time</h3>
                        <p>
                            Browse available slots and book a time that fits your schedule no
                            waiting.
                        </p>
                        <h4 className="count">03</h4>
                    </div>
                </div>
                <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                    <div className="book-item-eight">
                        <div className="book-icon">
                            <i className="isax isax-tick-circle5" />
                        </div>
                        <h3 className="custom-title"> Select Your Service</h3>
                        <p>
                            Choose from vision tests, LASIK screening, cataract evaluation,
                            retina care &amp; more.
                        </p>
                        <h4 className="count">04</h4>
                    </div>
                </div>
            </div>
            {/* end row */}
        </div>
    </section>
    {/* Book Section */}
    </>
  )
}

export default BookSection