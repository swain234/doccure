import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import { Link } from "react-router";

const BlogSection = () => {
  return (
    <>
      {/* Blog Section */}
      <section className="blog-section-four section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-5">
              <div
                className="blog-header wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <div className="section-header section-header-four">
                  <div className="section-sub-title">Our Solutions</div>
                  <h2 className="section-title">
                    Latest Blogs &amp; Articles from <span>Doccure</span>
                  </h2>
                </div>
                <p>
                  Comprehensive services prioritize the health, development, and
                  well-being of your child at every stage of growth.
                </p>
                <Link to={all_routes.blogGrid} className="btn btn-light">
                  View More
                  <i className="isax isax-arrow-right-1 ms-2" />
                </Link>
              </div>
            </div>
            <div className="col-lg-7">
              {/* Blog Item */}
              <div
                className="blog-item-four wow fadeInUp"
                data-wow-delay="0.2s"
                data-wow-duration="1s"
              >
                <div className="blog-content">
                  <div className="blog-info">
                    <Link to="#" className="badge">
                      Newborn
                    </Link>
                    <p className="date">29, Nov 2026</p>
                  </div>
                  <h3 className="custom-title">
                    <Link to={all_routes.blogDetails}>
                      Essential Newborn Care Tips for First-Time Parents
                    </Link>
                  </h3>
                </div>
                <div className="blog-img">
                  <Link to={all_routes.blogDetails}>
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/blog-11.jpg"
                      alt="blog"
                    />
                  </Link>
                </div>
              </div>
              {/* Blog Item End */}
              {/* Blog Item */}
              <div
                className="blog-item-four wow fadeInUp"
                data-wow-delay="0.3s"
                data-wow-duration="1s"
              >
                <div className="blog-content">
                  <div className="blog-info">
                    <Link to="#" className="badge">
                      Immunization
                    </Link>
                    <p className="date">29, Nov 2026</p>
                  </div>
                  <h3 className="custom-title">
                    <Link to={all_routes.blogDetails}>
                      Why Vaccinations Are Vital for Your Child’s Health
                    </Link>
                  </h3>
                </div>
                <div className="blog-img">
                  <Link to={all_routes.blogDetails}>
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/blog-12.jpg"
                      alt="blog"
                    />
                  </Link>
                </div>
              </div>
              {/* Blog Item End */}
              {/* Blog Item */}
              <div
                className="blog-item-four wow fadeInUp"
                data-wow-delay="0.4s"
                data-wow-duration="1s"
              >
                <div className="blog-content">
                  <div className="blog-info">
                    <Link to="#" className="badge">
                      Nutrition
                    </Link>
                    <p className="date">30, Nov 2026</p>
                  </div>
                  <h3 className="custom-title">
                    <Link to={all_routes.blogDetails}>
                      Dealing with Picky Eaters: Practical Tips for Parents
                    </Link>
                  </h3>
                </div>
                <div className="blog-img">
                  <Link to={all_routes.blogDetails}>
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/blog-13.jpg"
                      alt="blog"
                    />
                  </Link>
                </div>
              </div>
              {/* Blog Item End */}
            </div>
          </div>
        </div>
      </section>
      {/* Blog Section End */}
    </>
  );
};

export default BlogSection;
