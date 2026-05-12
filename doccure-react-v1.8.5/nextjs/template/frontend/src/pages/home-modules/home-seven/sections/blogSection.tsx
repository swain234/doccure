import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const BlogSection = () => {
  return (
    <>
  {/* Blog Section */}
  <section className="blog-section-seven section">
    <div className="container">
      <div className="section-header section-header-seven text-center">
        <div className="section-sub-title">Latest Articles</div>
        <h2 className="section-title">
          Latest Trends &amp; <span>Insights</span>
        </h2>
      </div>
      <div className="row justify-content-center g-4">
        <div className="col-xl-4 col-md-6 d-flex">
          {/* Blog Item */}
          <div
            className="blog-item-seven flex-fill wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="blog-img">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  className="img-fluid"
                  src="assets/img/blog/blog-14.jpg"
                  alt="blog"
                />
              </Link>
            </div>
            <div className="blog-content">
              <h3 className="custom-title">
                <Link href={all_routes.blogDetails}>
                  What Really Causes Heart Attacks? A Simple Explanation
                </Link>
              </h3>
              <div className="blog-info">
                <Link href="#" className="badge">
                  Wellness
                </Link>
                <p className="date">29, Nov 2026</p>
              </div>
            </div>
          </div>
          {/* Blog Item End */}
        </div>
        <div className="col-xl-4 col-md-6 d-flex">
          {/* Blog Item */}
          <div
            className="blog-item-seven flex-fill wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="blog-img">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  className="img-fluid"
                  src="assets/img/blog/blog-15.jpg"
                  alt="blog"
                />
              </Link>
            </div>
            <div className="blog-content">
              <h3 className="custom-title">
                <Link href={all_routes.blogDetails}>
                  Early Signs of Heart Failure You Shouldn’t Ignore
                </Link>
              </h3>
              <div className="blog-info">
                <Link href="#" className="badge">
                  Heart Health
                </Link>
                <p className="date">25, Nov 2026</p>
              </div>
            </div>
          </div>
          {/* Blog Item End */}
        </div>
        <div className="col-xl-4 col-md-6 d-flex">
          {/* Blog Item */}
          <div
            className="blog-item-seven flex-fill wow fadeInUp"
            data-wow-duration="1s"
          >
            <div className="blog-img">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  className="img-fluid"
                  src="assets/img/blog/blog-16.jpg"
                  alt="blog"
                />
              </Link>
            </div>
            <div className="blog-content">
              <h3 className="custom-title">
                <Link href={all_routes.blogDetails}>
                  Cholesterol &amp; Your Heart What Actually Happens Inside{" "}
                </Link>
              </h3>
              <div className="blog-info">
                <Link href="#" className="badge">
                  Lifestyle
                </Link>
                <p className="date">18, Nov 2026</p>
              </div>
            </div>
          </div>
          {/* Blog Item End */}
        </div>
      </div>
      <div className="more-btn text-center">
        <Link href={all_routes.blogGrid} className="btn btn-white theme-7-btn">
          View All Blogs
          <span className="icon">
            <i className="isax isax-arrow-right-3" />
          </span>
        </Link>
      </div>
    </div>
    <ImageWithBasePath src="assets/img/bg/blog-bg-01.png" alt="bg" className="blog-bg-01" />
    <ImageWithBasePath src="assets/img/bg/blog-bg-02.png" alt="bg" className="blog-bg-02" />
  </section>
  {/* Blog Section End */}
</>

  )
}

export default BlogSection