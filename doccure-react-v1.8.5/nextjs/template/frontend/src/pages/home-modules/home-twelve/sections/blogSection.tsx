import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const BlogSection = () => {
    return (
        <>
            {/* Blogs Section Start */}
            <section className="blog-section-twelve section">
                <div className="container">
                    <div
                        className="section-header section-header-twelve text-center wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <h2 className="section-title">
                            {" "}
                            Latest From Our <span className="text-primary">
                                Health Blogs
                            </span>{" "}
                        </h2>
                        <p className="description">
                            Discover our most trusted &amp; essential test packages to meet every individual’s needs.
                        </p>
                    </div>
                    {/* start row */}
                    <div className="row g-4">
                        {/* Item 1*/}
                        <div className="col-xl-6 col-lg-12">
                            <div className="blog-item-twelve wow fadeInUp" data-wow-duration="1s">
                                <div className="blog-img">
                                    <ImageWithBasePath
                                        src="assets/img/blog/blog-lab-1.jpg"
                                        alt="blog"
                                        className="img-fluid img-one"
                                    />
                                    <div className="blog-date">
                                        17 <span>Nov </span>
                                    </div>
                                </div>
                                <div className="blog-details">
                                    <div className="blog-content">
                                        <h3 className="custom-title">
                                            <Link href={all_routes.blogDetails}>
                                                The Importance of Blood Tests in Preventive Care
                                            </Link>
                                        </h3>
                                        <p className="description">
                                            Discover how routine blood tests can uncover potential health risks before...
                                        </p>
                                    </div>
                                    <div className="blog-footer">
                                        <span className="badge">Diagnostics</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Item 2*/}
                        <div className="col-xl-6 col-lg-12">
                            <div className="blog-item-twelve wow fadeInUp" data-wow-duration="2s">
                                <div className="blog-img">
                                    <ImageWithBasePath
                                        src="assets/img/blog/blog-lab-2.jpg"
                                        alt="blog"
                                        className="img-fluid img-one"
                                    />
                                    <div className="blog-date">
                                        24 <span>Nov </span>
                                    </div>
                                </div>
                                <div className="blog-details">
                                    <div className="blog-content">
                                        <h3 className="custom-title">
                                            <Link href={all_routes.blogDetails}>
                                                Understanding Your Lab Results: A Guide
                                            </Link>
                                        </h3>
                                        <p className="description">
                                            Learn how to interpret lab results and discuss them effectively with your...
                                        </p>
                                    </div>
                                    <div className="blog-footer">
                                        <span className="badge">Education</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Item 3*/}
                        <div className="col-xl-6 col-lg-12">
                            <div className="blog-item-twelve wow fadeInUp" data-wow-duration="3s">
                                <div className="blog-img">
                                    <ImageWithBasePath
                                        src="assets/img/blog/blog-lab-3.jpg"
                                        alt="blog"
                                        className="img-fluid img-one"
                                    />
                                    <div className="blog-date">
                                        01 <span>Dec </span>
                                    </div>
                                </div>
                                <div className="blog-details">
                                    <div className="blog-content">
                                        <h3 className="custom-title">
                                            <Link href={all_routes.blogDetails}>
                                                Advancements in Genetic Testing: What You Need.
                                            </Link>
                                        </h3>
                                        <p className="description">
                                            Explore the latest innovations in genetic testing and their impact on...
                                        </p>
                                    </div>
                                    <div className="blog-footer">
                                        <span className="badge">Genetics</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Item 4*/}
                        <div className="col-xl-6 col-lg-12">
                            <div className="blog-item-twelve wow fadeInUp" data-wow-duration="4s">
                                <div className="blog-img">
                                    <ImageWithBasePath
                                        src="assets/img/blog/blog-lab-4.jpg"
                                        alt="blog"
                                        className="img-fluid img-one"
                                    />
                                    <div className="blog-date">
                                        05 <span>Dec </span>
                                    </div>
                                </div>
                                <div className="blog-details">
                                    <div className="blog-content">
                                        <h3 className="custom-title">
                                            <Link href={all_routes.blogDetails}>
                                                How Lab Technology is Revolutionizing Care
                                            </Link>
                                        </h3>
                                        <p className="description">
                                            Examine the role of advanced lab technologies in enhancing patient...
                                        </p>
                                    </div>
                                    <div className="blog-footer">
                                        <span className="badge">Technology</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* end row */}
                </div>
            </section>
            {/* Blogs Section End */}
        </>

    )
}

export default BlogSection