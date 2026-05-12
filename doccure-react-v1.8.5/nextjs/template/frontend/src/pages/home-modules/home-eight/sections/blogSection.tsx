"use client";
import ImageWithBasePath from "@/components/image-with-base-path"
import BlogSliderEight from "./blogSliderEight"

const BlogSection = () => {
    return (
        <>
            {/* Blog Section */}
            <section
                className="blog-section-eight section wow fadeInUp"
                data-wow-duration="1s"
            >
                <div className="section-header section-header-eight text-center">
                    <h2 className="section-title">
                        Our Updated <br />{" "}
                        <span className="img-container">
                            <ImageWithBasePath
                                src="assets/img/banner/banner-six-img4.jpg"
                                alt="banner-icon"
                                className="img-fluid img-one"
                            />
                        </span>
                        <span className="text-gradient">Blogs &amp; Articles</span>
                    </h2>
                </div>
                <BlogSliderEight />
            </section>
            {/* Blog Section */}
        </>

    )
}

export default BlogSection