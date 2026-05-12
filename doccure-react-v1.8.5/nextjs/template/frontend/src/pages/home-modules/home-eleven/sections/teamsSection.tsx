import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link"


const TeamsSection = () => {
  return (
    <>
  {/* Teams Section Start */}
  <section className="team-section-eleven section">
    <div className="container">
      <div className="section-header section-header-eleven text-center">
        <div className="title">
          <ImageWithBasePath
            src="assets/img/icons/arrow-left.svg"
            alt="arrow"
            className="img-fluid icon-1"
          />
          Our Team
          <ImageWithBasePath
            src="assets/img/icons/arrow-right.svg"
            alt="arrow"
            className="img-fluid icon-2"
          />
        </div>
        <h2 className="section-title"> Our Team Members </h2>
      </div>
      {/* Teams Item 1 */}
      <div className="team-item-eleven wow fadeInUp" data-wow-duration="1s">
        <div className="team-left">
          <div className="team-header">
            <span className="designation">Chief Cosmetic Surgeon</span>
          </div>
          <div className="team-name">
            <h3 className="name">Dr. Sebastian Clark</h3>
          </div>
        </div>
        <div className="team-img">
          <ImageWithBasePath
            src="assets/img/team/team-eleven-1.jpg"
            alt="service"
            className="img-fluid"
          />
        </div>
        <div className="team-social">
          <Link href="#" className="icon">
            <i className="fa-brands fa-facebook-f" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-youtube" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-x-twitter" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-linkedin" />
          </Link>
        </div>
      </div>
      {/* Teams Item End */}
      {/* Teams Item 2 */}
      <div className="team-item-eleven wow fadeInUp" data-wow-duration="1s">
        <div className="team-left">
          <div className="team-header">
            <span className="designation">Body Contouring Expert</span>
          </div>
          <div className="team-name">
            <h3 className="name">Dr. Isabella Monroe</h3>
          </div>
        </div>
        <div className="team-img">
          <ImageWithBasePath
            src="assets/img/team/team-eleven-2.jpg"
            alt="service"
            className="img-fluid"
          />
        </div>
        <div className="team-social">
          <Link href="#" className="icon">
            <i className="fa-brands fa-facebook-f" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-youtube" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-x-twitter" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-linkedin" />
          </Link>
        </div>
      </div>
      {/* Teams Item End */}
      {/* Teams Item 3 */}
      <div className="team-item-eleven wow fadeInUp" data-wow-duration="1s">
        <div className="team-left">
          <div className="team-header">
            <span className="designation">Aesthetic Dermatologist</span>
          </div>
          <div className="team-name">
            <h3 className="name">Dr. Alexander Brooks</h3>
          </div>
        </div>
        <div className="team-img">
          <ImageWithBasePath
            src="assets/img/team/team-eleven-3.jpg"
            alt="service"
            className="img-fluid"
          />
        </div>
        <div className="team-social">
          <Link href="#" className="icon">
            <i className="fa-brands fa-facebook-f" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-youtube" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-x-twitter" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-linkedin" />
          </Link>
        </div>
      </div>
      {/* Teams Item End */}
      {/* Teams Item 4 */}
      <div className="team-item-eleven wow fadeInUp" data-wow-duration="1s">
        <div className="team-left">
          <div className="team-header">
            <span className="designation">Breast Aesthetic Surgeon</span>
          </div>
          <div className="team-name">
            <h3 className="name">Dr. Genevieve Carter</h3>
          </div>
        </div>
        <div className="team-img">
          <ImageWithBasePath
            src="assets/img/team/team-eleven-4.jpg"
            alt="service"
            className="img-fluid"
          />
        </div>
        <div className="team-social">
          <Link href="#" className="icon">
            <i className="fa-brands fa-facebook-f" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-youtube" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-x-twitter" />
          </Link>
          <Link href="#" className="icon">
            <i className="fa-brands fa-linkedin" />
          </Link>
        </div>
      </div>
      {/* Teams Item End */}
    </div>
  </section>
  {/* Teams Section End */}
</>

  )
}

export default TeamsSection