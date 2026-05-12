import ImageWithBasePath from "@/components/image-with-base-path"
import Link from "next/link";


const TestimonialSection = () => {
  return (
   <>
  {/* Start Testimonial */}
  <section className="testimonial-section-six section">
    <div className="container">
      <div className="section-header-six text-center">
        <div className="section-sub-title"> Testimonials </div>
        <h2 className="section-title">
          What <span className="line-6"> Pet Parents </span> Says Worldwide
        </h2>
      </div>
      {/* start row */}
      <div className="row g-5">
        {/* Item 1 */}
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6">
          <div className="testimonial-item-six">
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                <ImageWithBasePath
                  src="assets/img/patients/patient2.jpg"
                  alt="patient1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="author">
                <h3 className="custom-title author-name">
                  <Link href="#" >Gregg Lewis</Link>
                </h3>
                <p className="author-location">San Diego, CA</p>
              </div>
            </div>
            <div className="testimonial-content">
              <p>
                Our cat, Milo, was nervous, but the vet handled him so gently.
                We’re so grateful for the kindness and expertise here.
              </p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
            </div>
          </div>
        </div>
        {/* Item 2 */}
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6">
          <div className="testimonial-item-six">
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                <ImageWithBasePath
                  src="assets/img/patients/patient3.jpg"
                  alt="patient1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="author">
                <h3 className="custom-title author-name">
                  <Link href="#" >William Andre</Link>
                </h3>
                <p className="author-location">New York</p>
              </div>
            </div>
            <div className="testimonial-content">
              <p>
                Our golden retriever, Max, had a severe ear infection, and the
                team here handled it with such care and patience.
              </p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
            </div>
          </div>
        </div>
        {/* Item 3 */}
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6">
          <div className="testimonial-item-six">
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                <ImageWithBasePath
                  src="assets/img/patients/patient4.jpg"
                  alt="patient1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="author">
                <h3 className="custom-title author-name">
                  <Link href="#" >Teresa Martin</Link>
                </h3>
                <p className="author-location">Austin</p>
              </div>
            </div>
            <div className="testimonial-content">
              <p>
                I’ve been bringing my pets here for over five years. Every visit
                feels personal, and I know my pets are in good hands.
              </p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
            </div>
          </div>
        </div>
        {/* Item 4 */}
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6">
          <div className="testimonial-item-six">
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                <ImageWithBasePath
                  src="assets/img/patients/patient5.jpg"
                  alt="patient1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="author">
                <h3 className="custom-title author-name">
                  <Link href="#" >Leslie Nichols</Link>
                </h3>
                <p className="author-location">San Francisco</p>
              </div>
            </div>
            <div className="testimonial-content">
              <p>
                You can tell they genuinely love animals. The staff takes time
                to explain each procedure and follow up after visits.
              </p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
            </div>
          </div>
        </div>
        {/* Item 5 */}
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6">
          <div className="testimonial-item-six">
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                <ImageWithBasePath
                  src="assets/img/patients/patient6.jpg"
                  alt="patient1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="author">
                <h3 className="custom-title author-name">
                  <Link href="#" >Leslie Nichols</Link>
                </h3>
                <p className="author-location">San Francisco</p>
              </div>
            </div>
            <div className="testimonial-content">
              <p>
                You can tell they genuinely love animals. The staff takes time
                to explain each procedure and follow up after visits.
              </p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
            </div>
          </div>
        </div>
        {/* Item 6 */}
        <div className="col-xxl-4 col-xl-6 col-lg-6 col-md-6">
          <div className="testimonial-item-six">
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                <ImageWithBasePath
                  src="assets/img/patients/patient7.jpg"
                  alt="patient1"
                  className="img-fluid img-1"
                />
              </div>
              <div className="author">
                <h3 className="custom-title author-name">
                  <Link href="#" >William Stark</Link>
                </h3>
                <p className="author-location">Seattle</p>
              </div>
            </div>
            <div className="testimonial-content">
              <p>
                The clinic is spotless and well-equipped. I feel confident
                knowing my pet is getting the best care available.
              </p>
            </div>
            <div className="review">
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
              <i className="fa-solid fa-star" />
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
      <ImageWithBasePath
        src="assets/img/reviews/testimonial-img.png"
        alt="testimonial-img"
        className="img-fluid testimonial-img-1"
      />
    </div>
    <ImageWithBasePath
      src="assets/img/icons/foot-prints-2.png"
      alt="foot-prints"
      className="img-fluid element-1"
    />
    <ImageWithBasePath
      src="assets/img/icons/foot-prints-3.png"
      alt="foot-prints"
      className="img-fluid element-2"
    />
  </section>
  {/* Start Testimonial */}
</>

  )
}

export default TestimonialSection