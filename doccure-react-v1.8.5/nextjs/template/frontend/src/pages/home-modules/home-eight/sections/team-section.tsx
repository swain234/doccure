import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const TeamSection = () => {
  return (
    <>
        {/* Team Section */}
        <section
            className="team-section-eight section wow fadeInUp"
            data-wow-duration="1s"
        >
            <div className="container">
                <div className="section-header section-header-eight text-center">
                    <h2 className="section-title">
                    Explore Team Of <br />{" "}
                    <span className="img-container">
                        <ImageWithBasePath
                        src="assets/img/banner/banner-six-img3.jpg"
                        alt="banner-icon"
                        className="img-fluid img-one"
                        />
                    </span>
                    <span className="text-gradient">Expert Doctors</span>
                    </h2>
                </div>
                {/* start row */}
                <div className="row g-4">
                    {/* Item */}
                    <div className="col-lg-3 col-md-6 col-sm-6">
                    <div
                        className="team-item-eight wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.5s"
                    >
                        <div className="team-overlay">
                        <ImageWithBasePath
                            src="assets/img/team/team-img-one.jpg"
                            alt="team-img"
                            className="img-fluid img-one"
                        />
                        <Link href="#" className="team-icon">
                            <i className="isax isax-arrow-right-1" />
                        </Link>
                        </div>
                        <div className="team-content">
                        <h3 className="custom-title">
                            <Link href="#">Dr. Anthony Perez</Link>
                        </h3>
                        <p className="description">Macular Degeneration Expert</p>
                        </div>
                    </div>
                    </div>
                    {/* Item */}
                    <div className="col-lg-3 col-md-6 col-sm-6">
                    <div
                        className="team-item-eight wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.5s"
                    >
                        <div className="team-overlay">
                        <ImageWithBasePath
                            src="assets/img/team/team-img-two.jpg"
                            alt="team-img"
                            className="img-fluid img-one"
                        />
                        <Link href="#" className="team-icon">
                            <i className="isax isax-arrow-right-1" />
                        </Link>
                        </div>
                        <div className="team-content">
                        <h3 className="custom-title">
                            <Link href="#">Dr. Olivia Martinez</Link>
                        </h3>
                        <p className="description">Retina Surgeon</p>
                        </div>
                    </div>
                    </div>
                    {/* Item */}
                    <div className="col-lg-3 col-md-6 col-sm-6">
                    <div
                        className="team-item-eight wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.5s"
                    >
                        <div className="team-overlay">
                        <ImageWithBasePath
                            src="assets/img/team/team-img-three.jpg"
                            alt="team-img"
                            className="img-fluid img-one"
                        />
                        <Link href="#" className="team-icon">
                            <i className="isax isax-arrow-right-1" />
                        </Link>
                        </div>
                        <div className="team-content">
                        <h3 className="custom-title">
                            <Link href="#">Dr. Karen Perez</Link>
                        </h3>
                        <p className="description">Glaucoma Specialist</p>
                        </div>
                    </div>
                    </div>
                    {/* Item */}
                    <div className="col-lg-3 col-md-6 col-sm-6">
                    <div
                        className="team-item-eight wow fadeInUp"
                        data-wow-duration="1s"
                        data-wow-delay="0.5s"
                    >
                        <div className="team-overlay">
                        <ImageWithBasePath
                            src="assets/img/team/team-img-four.jpg"
                            alt="team-img"
                            className="img-fluid img-one"
                        />
                        <Link href="#" className="team-icon">
                            <i className="isax isax-arrow-right-1" />
                        </Link>
                        </div>
                        <div className="team-content">
                        <h3 className="custom-title">
                            <Link href="#">Dr. Tyler Morgan</Link>
                        </h3>
                        <p className="description">Vision Therapy Specialist</p>
                        </div>
                    </div>
                    </div>
                </div>
                {/* end row */}
                <div className="view-all text-center">
                    <Link href={all_routes.doctorsGrid} className="btn btn-primary theme-8-btn">
                    <span className="icon">
                        <i className="isax isax-arrow-right-3" />
                    </span>
                    View All Doctors
                    </Link>
                </div>
            </div>
        </section>
        {/* Team Section */}
    </>

  )
}

export default TeamSection