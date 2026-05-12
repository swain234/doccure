"use client";
import ImageWithBasePath from "@/components/image-with-base-path"


const CategorySection = () => {
  return (
    <>
  {/* Category Scetion */}
  <section className="category-section-four section">
    <div className="container">
      <div className="section-header section-header-four text-center">
        <div className="section-sub-title">Why Choose Us</div>
        <h2 className="section-title">
          Why Parents <span>Trust Our Care</span>
        </h2>
      </div>
      <div className="row g-4">
        {/* Category Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="1s"
        >
          <div className="category-item-four flex-fill">
            <div className="category-icon">
              <ImageWithBasePath
                src="assets/img/icons/category-01.svg"
                alt="icon"
                className="img-fluid"
              />
            </div>
            <h3 className="custom-title">Modern Facilities &amp; Technology</h3>
            <p>
              Our clinic is equipped with updated tools, secure online systems.
            </p>
          </div>
        </div>
        {/* Category Item End */}
        {/* Category Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="2s"
        >
          <div className="category-item-four flex-fill">
            <div className="category-icon">
              <ImageWithBasePath
                src="assets/img/icons/category-02.svg"
                alt="icon"
                className="img-fluid"
              />
            </div>
            <h3 className="custom-title">Preventive &amp; Holistic Approach</h3>
            <p>
              We focus not only on treating illnesses but also on preventing
              through immunize.
            </p>
          </div>
        </div>
        {/* Category Item End */}
        {/* Category Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="3s"
        >
          <div className="category-item-four flex-fill">
            <div className="category-icon">
              <ImageWithBasePath
                src="assets/img/icons/category-03.svg"
                alt="icon"
                className="img-fluid"
              />
            </div>
            <h3 className="custom-title">
              Easy Access &amp; Flexible Bookings.
            </h3>
            <p>
              Book appointments anytime online, choose in-person or virtual
              consultations..
            </p>
          </div>
        </div>
        {/* Category Item End */}
        {/* Category Item */}
        <div
          className="col-xl-3 col-md-6 d-flex wow fadeInUp"
          data-wow-delay="0.2s"
          data-wow-duration="4s"
        >
          <div className="category-item-four flex-fill">
            <div className="category-icon">
              <ImageWithBasePath
                src="assets/img/icons/category-04.svg"
                alt="icon"
                className="img-fluid"
              />
            </div>
            <h3 className="custom-title">
              Easy Access &amp; Flexible Bookings.
            </h3>
            <p>
              Book appointments anytime online, choose in-person or virtual
              consultations..
            </p>
          </div>
        </div>
        {/* Category Item End */}
      </div>
    </div>
  </section>
  {/* Category Scetion End */}
</>

  )
}

export default CategorySection