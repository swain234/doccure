import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link"



const TeamSection = () => {
  return (
    <>
  {/* Start Team section */}
  <section className="team-section-five section">
    <div className="container">
      <div className="section-header section-header-five text-center">
        <div className="section-sub-title">
          {" "}
          <ImageWithBasePath
            src="assets/img/icons/title-icon1.svg"
            alt="icon"
            className="img-fluid img-1"
          />
          OUR EXPERT TEAM
        </div>
        <h2 className="section-title">Highly Qualified ENT Specialists</h2>
      </div>
      {/* start row */}
      <div className="row justify-content-center g-4">
        {/* Item 1 */}
        <div className="col-xl-3 col-lg-4 col-sm-6">
          <div className="team-item-five">
            <div className="team-overley">
              <ImageWithBasePath
                src="assets/img/team/team-img-1.png"
                alt="team-img-1"
                className="img-fluid img-1"
              />
              <ImageWithBasePath
                src="assets/img/bg/team-bg-1.png"
                alt="team-img-1"
                className="img-fluid img-2"
              />
            </div>
            <div className="team-details">
              <h3 className="custom-title author-name">
                <Link href="#">Dr. James Anderson</Link>
              </h3>
              <p className="author-dest">Audiology &amp; Hearing Disorders</p>
            </div>
          </div>
        </div>
        {/* Item 2 */}
        <div className="col-xl-3 col-lg-4 col-sm-6">
          <div className="team-item-five">
            <div className="team-overley">
              <ImageWithBasePath
                src="assets/img/team/team-img-2.png"
                alt="team-img-1"
                className="img-fluid img-1"
              />
              <ImageWithBasePath
                src="assets/img/bg/team-bg-1.png"
                alt="team-img-1"
                className="img-fluid img-2"
              />
            </div>
            <div className="team-details">
              <h3 className="custom-title author-name">
                <Link href="#">Dr. Sarah Mitchell</Link>
              </h3>
              <p className="author-dest">Rhinology &amp; Sinus Surgery</p>
            </div>
          </div>
        </div>
        {/* Item 3 */}
        <div className="col-xl-3 col-lg-4 col-sm-6">
          <div className="team-item-five">
            <div className="team-overley">
              <ImageWithBasePath
                src="assets/img/team/team-img-3.png"
                alt="team-img-1"
                className="img-fluid img-1"
              />
              <ImageWithBasePath
                src="assets/img/bg/team-bg-1.png"
                alt="team-img-1"
                className="img-fluid img-2"
              />
            </div>
            <div className="team-details">
              <h3 className="custom-title author-name">
                <Link href="#">Dr. Jordan Michael</Link>
              </h3>
              <p className="author-dest">Rhinology &amp; Sinus Surgery</p>
            </div>
          </div>
        </div>
        {/* Item 4 */}
        <div className="col-xl-3 col-lg-4 col-sm-6">
          <div className="team-item-five">
            <div className="team-overley">
              <ImageWithBasePath
                src="assets/img/team/team-img-4.png"
                alt="team-img-1"
                className="img-fluid img-1"
              />
              <ImageWithBasePath
                src="assets/img/bg/team-bg-1.png"
                alt="team-img-1"
                className="img-fluid img-2"
              />
            </div>
            <div className="team-details">
              <h3 className="custom-title author-name">
                <Link href="#">Dr. Emily Chen</Link>
              </h3>
              <p className="author-dest">Eardrum Surgeon</p>
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
  </section>
  {/* End Team section */}
</>

  )
}

export default TeamSection