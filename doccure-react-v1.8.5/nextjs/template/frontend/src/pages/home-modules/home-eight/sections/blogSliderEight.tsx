"use client";
import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import ImageWithBasePath from "@/components/image-with-base-path";
import { all_routes } from "@/routes/all_routes";
import Link from "next/link";

const BlogSliderEight = () => {
    const blogs = [
        {
            img: "blog-img-one.jpg",
            badge: "Digital Eye Strain",
            title: "Computer Eye Strain: Causes, Symptoms",
            description: "Extended screen time reduces blinking, causes dryness, and strains...",
            date: "25, Nov 2026",
        },
        {
            img: "blog-img-two.jpg",
            badge: "Treatments",
            title: "Expect Before & After Cataract Surgery",
            description: "Cataract surgery replaces the cloudy natural lens with an artificial...",
            date: "25, Nov 2026",
        },
        {
            img: "blog-img-three.jpg",
            badge: "Wellness",
            title: "Daily Habits That Help Maintain Healthy Vision",
            description: "Simple lifestyle changes like proper nutrition, screen breaks, and...",
            date: "28, Nov 2026",
        },
        {
            img: "blog-img-two.jpg",
            badge: "Treatments",
            title: "Expect Before & After Cataract Surgery",
            description: "Cataract surgery replaces the cloudy natural lens with an artificial...",
            date: "25, Nov 2026",
        },
    ];


    useEffect(() => {

    }, []);

    return (
        <div className="blog-slide">
            <Swiper
                modules={[Navigation]}
                loop={true}
                speed={2000}
                slidesPerView={2}    
                centeredSlides={false}
                navigation={{
                    prevEl: ".blogs-prev",
                    nextEl: ".blogs-next",
                }}
                breakpoints={{
                    1400: { slidesPerView: 2 },
                    1200: { slidesPerView: 2 },
                    992: { slidesPerView: 2, centeredSlides: false },
                    768: { slidesPerView: 1, centeredSlides: false },
                }}
                className="blog-slider-eight"
            >
                {blogs.length < 2
                    ? [...blogs, ...blogs].map((blog, index) => (
                          <SwiperSlide key={index} className="slide-item">
                              <div className="blog-item-eight">
                                  <div className="blog-overlay">
                                      <ImageWithBasePath
                                          src={`assets/img/blog/${blog.img}`}
                                          alt="blog-img"
                                          className="img-fluid"
                                      />
                                  </div>
                                  <div className="blog-content">
                                      <span className="badge">{blog.badge}</span>
                                      <h3 className="custom-title">
                                          <Link href={all_routes.blogDetails}>{blog.title}</Link>
                                      </h3>
                                      <p className="description">{blog.description}</p>
                                      <div className="blog-icon">
                                          <i className="isax isax-calendar"></i>
                                          {blog.date}
                                      </div>
                                  </div>
                              </div>
                          </SwiperSlide>
                      ))
                    : blogs.map((blog, index) => (
                          <SwiperSlide key={index} className="slide-item">
                              <div className="blog-item-eight">
                                  <div className="blog-overlay">
                                      <ImageWithBasePath
                                          src={`assets/img/blog/${blog.img}`}
                                          alt="blog-img"
                                          className="img-fluid"
                                      />
                                  </div>
                                  <div className="blog-content">
                                      <span className="badge">{blog.badge}</span>
                                      <h3 className="custom-title">
                                          <Link href={all_routes.blogDetails}>{blog.title}</Link>
                                      </h3>
                                      <p className="description">{blog.description}</p>
                                      <div className="blog-icon">
                                          <i className="isax isax-calendar"></i>
                                          {blog.date}
                                      </div>
                                  </div>
                              </div>
                          </SwiperSlide>
                      ))}
            </Swiper>

            {/* Navigation buttons */}
            <div className="slide-btn">
                <button type="button" className="slick-arrow blogs-prev">
                    <i className="isax isax-arrow-left-2"></i>
                </button>
                <button type="button" className="slick-arrow blogs-next">
                    <i className="isax isax-arrow-right-3"></i>
                </button>
            </div>
        </div>
    );
};

export default BlogSliderEight;
