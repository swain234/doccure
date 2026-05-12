
import { all_routes } from "../../../../routes/all_routes";
import ImageWithBasePath from "../../../../components/image-with-base-path";
import Link from "next/link";

const BlogSection = () => {
  return (
    <>
      {/* Blog Section */}
      <section className="section blog-section">
        <div className="container">
          {/* Section Header */}
          <div className="section-header section-header-two">
            <div className="section-sub-title">
              <ImageWithBasePath
                src="assets/img/icons/section-icon.svg"
                alt="icon"
              />
              Blogs &amp; Articles
            </div>
            <h2 className="section-title mb-0">Latest News &amp; Stories</h2>
          </div>
          {/* Section Header End */}
          <div className="row justify-content-center g-4">
            <div className="col-lg-4 col-md-6 d-flex">
              {/* Blog Post */}
              <div
                className="blog-item-two w-100 wow fadeInUp"
                data-wow-duration="1s"
              >
                <div className="blog-img">
                  <Link href={all_routes.blogDetails}>
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/general-blog-01.jpg"
                      alt="blog"
                    />
                  </Link>
                  <Link href={all_routes.blogGrid} className="badge">
                    Health Awareness
                  </Link>
                </div>
                <div className="blog-content">
                  <div className="blog-user-info">
                    <div className="blog-user">
                      <Link href="#" className="avatar avatar-md">
                        <ImageWithBasePath
                          src="assets/img/patients/patient12.jpg"
                          className="img-fluid rounded-circle"
                          alt="user"
                        />
                      </Link>
                      <Link href="#">Grace Morgan</Link>
                    </div>
                    <p className="date">10, Sep 2026</p>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.blogDetails}>
                      The Importance of Early Diagnosis: Why Timing Matters...
                    </Link>
                  </h3>
                  <p className="mb-0">
                    Early diagnosis can dramatically improve treatment success.
                    Detecting conditions in their earliest...
                  </p>
                </div>
              </div>
              {/* Blog Post End */}
            </div>
            <div className="col-lg-4 col-md-6 d-flex">
              {/* Blog Post */}
              <div
                className="blog-item-two w-100 wow fadeInUp"
                data-wow-duration="1s"
              >
                <div className="blog-img">
                  <Link href={all_routes.blogDetails}>
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/general-blog-02.jpg"
                      alt="blog"
                    />
                  </Link>
                  <Link href={all_routes.blogGrid} className="badge">
                    Healthcare Technology
                  </Link>
                </div>
                <div className="blog-content">
                  <div className="blog-user-info">
                    <div className="blog-user">
                      <Link href="#" className="avatar avatar-md">
                        <ImageWithBasePath
                          src="assets/img/patients/patient20.jpg"
                          className="img-fluid rounded-circle"
                          alt="user"
                        />
                      </Link>
                      <Link href="#">Daniel Scott</Link>
                    </div>
                    <p className="date">15, Sep 2026</p>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.blogDetails}>
                      How Technology Is Transforming Modern Hospitals
                    </Link>
                  </h3>
                  <p className="mb-0">
                    Hospitals today use advanced diagnostics, AI tools, robotic
                    surgeries, and digital health records...
                  </p>
                </div>
              </div>
              {/* Blog Post End */}
            </div>
            <div className="col-lg-4 col-md-6 d-flex">
              {/* Blog Post */}
              <div
                className="blog-item-two w-100 wow fadeInUp"
                data-wow-duration="1s"
              >
                <div className="blog-img">
                  <Link href={all_routes.blogDetails}>
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/general-blog-03.jpg"
                      alt="blog"
                    />
                  </Link>
                  <Link href={all_routes.blogGrid} className="badge">
                    General Dentistry
                  </Link>
                </div>
                <div className="blog-content">
                  <div className="blog-user-info">
                    <div className="blog-user">
                      <Link href="#" className="avatar avatar-md">
                        <ImageWithBasePath
                          src="assets/img/patients/patient21.jpg"
                          className="img-fluid rounded-circle"
                          alt="user"
                        />
                      </Link>
                      <Link href="#">Jacob Allen</Link>
                    </div>
                    <p className="date">25, Sep 2026</p>
                  </div>
                  <h3 className="custom-title">
                    <Link href={all_routes.blogDetails}>
                      When to Visit the Emergency Room: 5 Critical Warning Signs
                    </Link>
                  </h3>
                  <p className="mb-0">
                    Knowing emergency symptoms can save lives. Severe chest
                    pain, sudden weakness, intense...
                  </p>
                </div>
              </div>
              {/* Blog Post End */}
            </div>
          </div>
          <div
            className="view-all text-center wow fadeInUp"
            data-wow-duration="1s"
          >
            <Link href={all_routes.blogList} className="btn btn-md btn-dark">
              View All Blogs
            </Link>
          </div>
        </div>
      </section>
      {/* Blog Section End */}
    </>
  );
};

export default BlogSection;
