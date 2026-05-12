import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link";


const TeamSection = () => {
  return (
    <>
  {/* Start Team */}
  <section className="team-section-six section">
    <div className="container">
      <div className="section-header-six text-center">
        <div className="section-sub-title"> Teams </div>
        <h2 className="section-title">
          Meet Our <span className="line-6">Expert</span> Veterinarians
        </h2>
      </div>
      {/* start row */}
      <div className="row g-5">
        {/* Item 1 */}
        <div className="col-xl-3 col-md-6 col-sm-6">
          <div className="team-item-six">
            <div className="team-overly-img">
              <ImageWithBasePath
                src="assets/img/team/team-img-one.png"
                alt="team"
                className="img-fluid img-two"
              />
              <ImageWithBasePath
                src="assets/img/icons/team-icon.svg"
                alt="team"
                className="img-fluid img-three"
              />
            </div>
            <div className="team-content">
              <h3 className="custom-title">
                <Link href="#" >Dr. Brenda Ramsey</Link>
              </h3>
              <p>Veterinary Surgeon</p>
            </div>
          </div>
        </div>
        {/* Item 2 */}
        <div className="col-xl-3 col-md-6 col-sm-6">
          <div className="team-item-six">
            <div className="team-overly-img">
              <ImageWithBasePath
                src="assets/img/team/team-img-two.png"
                alt="team"
                className="img-fluid img-two"
              />
              <ImageWithBasePath
                src="assets/img/icons/team-icon.svg"
                alt="team"
                className="img-fluid img-three"
              />
            </div>
            <div className="team-content">
              <h3 className="custom-title">
                <Link href="#" >Dr. John Smith</Link>
              </h3>
              <p>Veterinary Neurologist</p>
            </div>
          </div>
        </div>
        {/* Item 3 */}
        <div className="col-xl-3 col-md-6 col-sm-6">
          <div className="team-item-six">
            <div className="team-overly-img">
              <ImageWithBasePath
                src="assets/img/team/team-img-three.png"
                alt="team"
                className="img-fluid img-two"
              />
              <ImageWithBasePath
                src="assets/img/icons/team-icon.svg"
                alt="team"
                className="img-fluid img-three"
              />
            </div>
            <div className="team-content">
              <h3 className="custom-title">
                <Link href="#" >Dr. Karen Perez</Link>
              </h3>
              <p>Veterinary Dermatologist</p>
            </div>
          </div>
        </div>
        {/* Item 4 */}
        <div className="col-xl-3 col-md-6 col-sm-6">
          <div className="team-item-six">
            <div className="team-overly-img">
              <ImageWithBasePath
                src="assets/img/team/team-img-four.png"
                alt="team"
                className="img-fluid img-two"
              />
              <ImageWithBasePath
                src="assets/img/icons/team-icon.svg"
                alt="team"
                className="img-fluid img-three"
              />
            </div>
            <div className="team-content">
              <h3 className="custom-title">
                <Link href="#" >Dr. Steven Johnson</Link>
              </h3>
              <p>Veterinary Nutritionist</p>
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
    <ImageWithBasePath
      src="assets/img/icons/foot-prints-1.png"
      alt="foot-prints"
      className="img-fluid element-one"
    />
  </section>
  {/* End Team */}
</>

  )
}

export default TeamSection