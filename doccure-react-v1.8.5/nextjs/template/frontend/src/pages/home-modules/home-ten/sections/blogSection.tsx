import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";


const BlogSection = () => {
  return (
    <>
      {/* Blog Section */}
      <section className="blog-section-ten section">
        <div className="container">
          <div className="section-header section-header-ten text-center">
            <div className="section-sub-title">
              <span className="sec-circle" aria-hidden="true" />
              Blog
            </div>
            <h2 className="section-title">
              Helpful Reads for Growing Families
            </h2>
          </div>
          <div className="row justify-content-center g-4">
            <div className="col-xl-4 col-md-6 d-flex">
              {/* Blog Item */}
              <div
                className="blog-item-ten w-100 wow fadeInUp"
                data-wow-duration="1s"
              >
                <div className="blog-img">
                  <Link href={all_routes.blogDetails}>
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/blog-17.jpg"
                      alt="blog"
                    />
                  </Link>
                </div>
                <div className="blog-content">
                  <h3 className="custom-title">
                    <Link href={all_routes.blogDetails}>
                      Understanding Your Fertility Health
                    </Link>
                  </h3>
                  <p>
                    Many couples don’t realize that simple lifestyle factors,
                    and timing all play a major role in conception.
                  </p>
                </div>
              </div>
              {/* Blog Item End */}
            </div>
            <div className="col-xl-4 col-md-6 d-flex">
              {/* Blog Item */}
              <div
                className="blog-item-ten w-100 wow fadeInUp"
                data-wow-duration="1s"
              >
                <div className="blog-img">
                  <Link href={all_routes.blogDetails}>
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/blog-18.jpg"
                      alt="blog"
                    />
                  </Link>
                </div>
                <div className="blog-content">
                  <h3 className="custom-title">
                    <Link href={all_routes.blogDetails}>
                      The Role of Nutrition in Fertility
                    </Link>
                  </h3>
                  <p>
                    This blog shares simple nutrition tips that support improve
                    egg and sperm quality
                  </p>
                </div>
              </div>
              {/* Blog Item End */}
            </div>
            <div className="col-xl-4 col-md-6 d-flex">
              {/* Blog Item */}
              <div
                className="blog-item-ten w-100 wow fadeInUp"
                data-wow-duration="1s"
              >
                <div className="blog-img">
                  <Link href={all_routes.blogDetails}>
                    <ImageWithBasePath
                      className="img-fluid"
                      src="assets/img/blog/blog-19.jpg"
                      alt="blog"
                    />
                  </Link>
                </div>
                <div className="blog-content">
                  <h3 className="custom-title">
                    <Link href={all_routes.blogDetails}>
                      Lifestyle Habits That Boost Fertility
                    </Link>
                  </h3>
                  <p>
                    This article covers everyday habits that support
                    reproductive health naturally.
                  </p>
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
