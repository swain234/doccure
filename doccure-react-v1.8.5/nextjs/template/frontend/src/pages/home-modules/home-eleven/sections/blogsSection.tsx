import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const BlogsSection = () => {
  return (
  <>
  {/* Blogs Section Start */}
  <section className="blog-section-eleven section">
    <div className="container">
      <div className="section-header section-header-eleven text-center">
        <div className="title">
          <ImageWithBasePath
            src="assets/img/icons/arrow-left.svg"
            alt="arrow"
            className="img-fluid icon-1"
          />
          Articles
          <ImageWithBasePath
            src="assets/img/icons/arrow-right.svg"
            alt="arrow"
            className="img-fluid icon-2"
          />
        </div>
        <h2 className="section-title"> Our Recent Blogs </h2>
      </div>
      {/* row */}
      <div className="row g-5">
        {/* Item 1 */}
        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
          <div className="blog-item-eleven wow fadeInUp" data-wow-duration="1s">
            <div className="blog-overlay">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  src="assets/img/blog/blogs-img-1.jpg"
                  alt="blogs"
                  className="img-fluid blog-img"
                />
              </Link>
              <div className="blog-date">
                25
                <span>Nov</span>
              </div>
            </div>
            <div className="blog-content">
              <div className="blog-author">
                <span className="badge">Surgery</span>
                <div className="author">
                  <div className="avatar avatar-sm rounded-circle">
                    <ImageWithBasePath
                      src="assets/img/patients/patient-20.jpg"
                      alt="patient"
                      className="img-fluid img-1"
                    />
                  </div>
                  <Link href="#" className="link">
                    Grace Morgan
                  </Link>
                </div>
              </div>
              <h3 className="custom-title">
                {" "}
                <Link href={all_routes.blogDetails}>
                  Modern Cosmetic Surgery for Safer Results
                </Link>
              </h3>
            </div>
          </div>
        </div>
        {/* Item 2 */}
        <div className="col-xxl-6 col-xl-4 col-lg-4 col-md-6">
          <div className="blog-item-eleven wow fadeInUp" data-wow-duration="2s">
            <div className="blog-overlay overlay-center">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  src="assets/img/blog/blogs-img-2.jpg"
                  alt="blogs"
                  className="img-fluid blog-img"
                />
              </Link>
              <div className="blog-date">
                30
                <span>Dec</span>
              </div>
            </div>
            <div className="blog-content">
              <div className="blog-author">
                <span className="badge">Preparation</span>
                <div className="author">
                  <div className="avatar avatar-sm rounded-circle">
                    <ImageWithBasePath
                      src="assets/img/patients/patient11.jpg"
                      alt="patient"
                      className="img-fluid img-1"
                    />
                  </div>
                  <Link href="#" className="link">
                    Ethan Brooks
                  </Link>
                </div>
              </div>
              <h3 className="custom-title">
                {" "}
                <Link href={all_routes.blogDetails}>
                  Preparing Properly Before Undergoing Any Cosmetic Procedure
                </Link>
              </h3>
            </div>
          </div>
        </div>
        {/* Item 3 */}
        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-12">
          <div className="blog-item-eleven wow fadeInUp" data-wow-duration="3s">
            <div className="blog-overlay">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  src="assets/img/blog/blogs-img-3.jpg"
                  alt="blogs"
                  className="img-fluid blog-img"
                />
              </Link>
              <div className="blog-date">
                08
                <span>Jan</span>
              </div>
            </div>
            <div className="blog-content">
              <div className="blog-author">
                <span className="badge">Aesthetics</span>
                <div className="author">
                  <div className="avatar avatar-sm rounded-circle">
                    <ImageWithBasePath
                      src="assets/img/patients/patient-21.jpg"
                      alt="patient"
                      className="img-fluid img-1"
                    />
                  </div>
                  <Link href="#" className="link">
                    Chloe Harper
                  </Link>
                </div>
              </div>
              <h3 className="custom-title">
                {" "}
                <Link href={all_routes.blogDetails}>
                  Advanced Non Surgical Treatments for Beauty
                </Link>
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* Blogs Section End */}
</>

  )
}

export default BlogsSection