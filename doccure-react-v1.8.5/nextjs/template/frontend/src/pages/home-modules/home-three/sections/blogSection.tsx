import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"



const BlogSection = () => {
  return (
   <>
  {/* Blog Section */}
  <section className="blog-section section pt-0">
    <div className="container">
      <div
        className="section-header section-header-three text-center aos"
        data-aos="fade-up"
      >
        <div className="title">
          <i className="fa-solid fa-circle" />
          Latest Articles
        </div>
        <h2 className="section-title"> Resources &amp; Blog </h2>
        <p className="subtitle">
          Expert advice, tips, and insights to help you maintain a healthy,
          beautiful smile
        </p>
      </div>
      <div className="row blog-grid-row justify-content-center g-4">
        <div className="col-md-6 col-lg-4 col-sm-12 aos" data-aos="fade-up">
          {/* Blog Post */}
          <div className="blog grid-blog blog-item-three mb-0">
            <div className="blog-image">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  className="img-fluid"
                  src="assets/img/blog/blog-38.jpg"
                  alt="Post Image"
                />
              </Link>
              <p className="date">29, Nov 2026</p>
            </div>
            <div className="blog-content">
              <h3 className="custom-title line-clamp-2">
                <Link href={all_routes.blogDetails}>
                  Dental Myths vs Facts: What You Need to Know
                </Link>
              </h3>
              <div className="blog-info">
                <div className="author">
                  <Link href={all_routes.doctorProfile1}>
                    <ImageWithBasePath
                      src="assets/img/patients/patient14.jpg"
                      alt="Post Author"
                    />
                    <span>Dr. Ruby Perrin</span>
                  </Link>
                </div>
                <p className="badge bg-light">Cosmetics</p>
              </div>
            </div>
          </div>
          {/* /Blog Post */}
        </div>
        <div className="col-md-6 col-lg-4 col-sm-12 aos" data-aos="fade-up">
          {/* Blog Post */}
          <div className="blog grid-blog blog-item-three mb-0">
            <div className="blog-image">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  className="img-fluid"
                  src="assets/img/blog/blog-39.jpg"
                  alt="Post Image"
                />
              </Link>
              <p className="date">15, Sep 2026</p>
            </div>
            <div className="blog-content">
              <h3 className="custom-title line-clamp-2">
                <Link href={all_routes.blogDetails}>
                  The Connection Between Oral Health and Overall Wellness
                </Link>
              </h3>
              <div className="blog-info">
                <div className="author">
                  <Link href="doctor-profile{all_routes.doctorProfile1}">
                    <ImageWithBasePath
                      src="assets/img/patients/patient15.jpg"
                      alt="Post Author"
                    />
                    <span>Daniel Scott</span>
                  </Link>
                </div>
                <p className="badge bg-light">Oral Surgery</p>
              </div>
            </div>
          </div>
          {/* /Blog Post */}
        </div>
        <div className="col-md-6 col-lg-4 col-sm-12 aos" data-aos="fade-up">
          {/* Blog Post */}
          <div className="blog grid-blog blog-item-three mb-0">
            <div className="blog-image">
              <Link href={all_routes.blogDetails}>
                <ImageWithBasePath
                  className="img-fluid"
                  src="assets/img/blog/blog-40.jpg"
                  alt="Post Image"
                />
              </Link>
              <p className="date">16, Aug 2026</p>
            </div>
            <div className="blog-content">
              <h3 className="custom-title line-clamp-2">
                <Link href={all_routes.blogDetails}>
                  How to Choose the Right Toothbrush and Toothpaste
                </Link>
              </h3>
              <div className="blog-info">
                <div className="author">
                  <Link href="doctor-profile{all_routes.doctorProfile1}">
                    <ImageWithBasePath
                      src="assets/img/patients/patient17.jpg"
                      alt="Post Author"
                    />
                    <span>Jacob Allen</span>
                  </Link>
                </div>
                <p className="badge bg-light">General Dentistry</p>
              </div>
            </div>
          </div>
          {/* /Blog Post */}
        </div>
      </div>
    </div>
  </section>
</>

  )
}

export default BlogSection