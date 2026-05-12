import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"


const TestimonialSectionTwo = () => {
  return (
  <>
  {/* Start Testimonial */}
  <section className="article-section-six section">
    <div className="container">
      <div className="section-header-six text-center">
        <div className="section-sub-title"> Latest Blogs </div>
        <h2 className="section-title">
          Explore Our Latest <span className="line-6"> Articles </span>
        </h2>
      </div>
      {/* start row */}
      <div className="row justify-content-center g-5">
        {/* Item 1 */}
        <div className="col-xl-4 col-md-6">
          <div className="blog-item-six">
            <div className="blog-image">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  className="img-fluid"
                  src="assets/img/blog/blog-img-1.png"
                  alt="Post Image"
                />
              </Link>
              <div className="post-author">
                <Link href={all_routes.doctorProfile1}>
                  <ImageWithBasePath
                    src="assets/img/patients/patient5.jpg"
                    alt="Post Author"
                  />
                  <span>Daniel Scott</span>
                </Link>
              </div>
            </div>
            <div className="blog-content">
              <h3 className="custom-title line-clamp-2">
                <Link href={all_routes.blogDetails}>
                  How to Keep Your Pet Healthy All Year Round
                </Link>
              </h3>
            </div>
          </div>
        </div>
        {/* Item 2 */}
        <div className="col-xl-4 col-md-6">
          <div className="blog-item-six">
            <div className="blog-image">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  className="img-fluid"
                  src="assets/img/blog/blog-img-2.png"
                  alt="Post Image"
                />
              </Link>
              <div className="post-author">
                <Link href={all_routes.doctorProfile1}>
                  <ImageWithBasePath
                    src="assets/img/patients/patient6.jpg"
                    alt="Post Author"
                  />
                  <span> Sofia Doe</span>
                </Link>
              </div>
            </div>
            <div className="blog-content">
              <h3 className="custom-title line-clamp-2">
                <Link href={all_routes.blogDetails}>
                  The Ultimate Guide to Pet Nutrition and Diet
                </Link>
              </h3>
            </div>
          </div>
        </div>
        {/* Item 3 */}
        <div className="col-xl-4 col-md-6">
          <div className="blog-item-six">
            <div className="blog-image">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  className="img-fluid"
                  src="assets/img/blog/blog-img-3.png"
                  alt="Post Image"
                />
              </Link>
              <div className="post-author">
                <Link href={all_routes.doctorProfile1}>
                  <ImageWithBasePath
                    src="assets/img/patients/patient7.jpg"
                    alt="Post Author"
                  />
                  <span>Lisa Labon</span>
                </Link>
              </div>
            </div>
            <div className="blog-content">
              <h3 className="custom-title line-clamp-2">
                <Link href={all_routes.blogDetails}>
                  Building a Strong Bond with Your Pet Through Proper Care
                </Link>
              </h3>
            </div>
          </div>
        </div>
      </div>
      {/* end row */}
    </div>
  </section>
</>

  )
}

export default TestimonialSectionTwo