import ImageWithBasePath from "@/components/image-with-base-path"
import { all_routes } from "@/routes/all_routes"
import Link from "next/link"

const BlogSection = () => {
    return (
        <>
            {/* Blogs Section Start */}
            <section className="blog-section-thirteen section pt-0">
                <div className="container">
                    <div
                        className="section-header section-header-thirteen wow fadeInUp"
                        data-wow-duration="1s"
                    >
                        <h2 className="section-title"> Our Updated Articles and Tips </h2>
                        <Link href={all_routes.blogDetails} className="btn theme-12-btn">
                            View All
                            <i className="isax isax-arrow-right-1 ms-2" />{" "}
                        </Link>
                    </div>
                    {/* start row */}
                    <div className="row g-4">
                        {/* Item 1 */}
                        <div className="col-lg-4 col-md-6 col-sm-6">
                            <div
                                className="blog-item-thirteen wow fadeInUp"
                                data-wow-duration="1s"
                            >
                                <div className="blog-overlay">
                                    <ImageWithBasePath
                                        src="assets/img//blog/blogs-img-one.jpg"
                                        alt="blogs"
                                        className="img-fluid img-1"
                                    />
                                </div>
                                <div className="blog-content">
                                    <p className="text">
                                        <span>Health Insights</span>
                                        <span className="divide">|</span>
                                        <span>14 Jan 2026</span>
                                    </p>
                                    <h3 className="custom-title">
                                        <Link href={all_routes.blogDetails}>
                                            Top 10 Daily Vitamins You Shouldn’t Skip in 2025
                                        </Link>
                                    </h3>
                                </div>
                            </div>
                        </div>
                        {/* Item 2 */}
                        <div className="col-lg-4 col-md-6 col-sm-6">
                            <div
                                className="blog-item-thirteen wow fadeInUp"
                                data-wow-duration="2s"
                            >
                                <div className="blog-overlay">
                                    <ImageWithBasePath
                                        src="assets/img//blog/blogs-img-two.jpg"
                                        alt="blogs"
                                        className="img-fluid img-1"
                                    />
                                </div>
                                <div className="blog-content">
                                    <p className="text">
                                        <span>Medicine</span>
                                        <span className="divide">|</span>
                                        <span>02 Feb 2026</span>
                                    </p>
                                    <h3 className="custom-title">
                                        <Link href={all_routes.blogDetails}>
                                            A Beginner’s Guide to Over the Counter Medicines
                                        </Link>
                                    </h3>
                                </div>
                            </div>
                        </div>
                        {/* Item 3 */}
                        <div className="col-lg-4 col-md-6 col-sm-6">
                            <div
                                className="blog-item-thirteen wow fadeInUp"
                                data-wow-duration="3s"
                            >
                                <div className="blog-overlay">
                                    <ImageWithBasePath
                                        src="assets/img//blog/blogs-img-three.jpg"
                                        alt="blogs"
                                        className="img-fluid img-1"
                                    />
                                </div>
                                <div className="blog-content">
                                    <p className="text">
                                        <span>E-Pharmacy</span>
                                        <span className="divide">|</span>
                                        <span>18 Jan 2026</span>
                                    </p>
                                    <h3 className="custom-title">
                                        <Link href={all_routes.blogDetails}>
                                            How to Choose the Right Online Pharmacy Safely
                                        </Link>
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* end row */}
                </div>
            </section>
            {/* Blogs Section end */}
        </>

    )
}

export default BlogSection