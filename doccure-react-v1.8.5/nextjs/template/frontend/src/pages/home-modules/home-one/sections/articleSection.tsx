
import Link from "next/link"
import ImageWithBasePath from "../../../../components/image-with-base-path"
import { all_routes } from "../../../../routes/all_routes"


const ArticleSection = () => {
  return (
    <>
  {/* Article Section */}
  <section className="article-section section">
    <div className="container">
      <div
        className="section-header section-header-one text-center wow slideInLeft"
        data-wow-duration="1s"
      >
        <div className="title">Recent Blogs</div>
        <h2 className="section-title">
          {" "}
          Stay Updated With Our{" "}
          <span className="text-primary">Latest Articles </span>{" "}
        </h2>
      </div>
      {/* start row */}
      <div className="row g-4">
        {/* start itme */}
        <div className="col-lg-6">
          <div className="article-item wow fadeOutDown" data-wow-duration="1s">
            <div className="article-img">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  src="assets/img/blog/article-01.jpg"
                  className="img-fluid"
                  alt="img"
                />
              </Link>
              <div className="date-icon">
                <span>15</span>May
              </div>
            </div>
            <div className="article-info">
              <span className="badge badge-cyan mb-2">Treatments</span>
              <h3 className="mb-1 custom-title">
                <Link href={all_routes.blogDetails}>
                  Understanding and Preventing Glaucoma: A Detailed Guide
                </Link>
              </h3>
              <p>
                Glaucoma is a leading cause of blind worldwide, yet many....
              </p>
              <Link href="#" className="link">
                Read More
              </Link>
            </div>
          </div>
        </div>
        {/* start itme */}
        <div className="col-lg-6">
          <div className="article-item wow fadeOutDown" data-wow-duration="1s">
            <div className="article-img">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  src="assets/img/blog/article-02.jpg"
                  className="img-fluid"
                  alt="img"
                />
              </Link>
              <div className="date-icon">
                <span>18</span>May
              </div>
            </div>
            <div className="article-info">
              <span className="badge badge-cyan mb-2">Neurology</span>
              <h3 className="mb-1 custom-title">
                <Link href={all_routes.blogDetails}>
                  Neurology & Technology: A New Frontier in Brain
                </Link>
              </h3>
              <p>
                Discover the intersection of technology and neurology,
                transforming....
              </p>
              <Link href="#" className="link">
                Read More
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
      <div
        className="text-center load-item wow fadeOutDown"
        data-wow-duration="1s"
      >
        <Link
          href={all_routes.blogGrid}
          className="btn btn-dark d-inline-flex align-items-center"
        >
          View All Articles
          <i className="isax isax-arrow-right-3 ms-2" />
        </Link>
      </div>
    </div>
  </section>
  {/* /Article Section */}
</>

  )
}

export default ArticleSection