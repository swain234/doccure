"use client";
import AboutSection from "./sections/aboutSection";
import BannerSection from "./sections/bannerSection";
import BlogSection from "./sections/blogSection";
import CategorySection from "./sections/categorySection";
import FooterSection from "./sections/footerSection";
import HeaderSection from "./sections/headerSection";
import HeaderOffcanvas from "./sections/offcanvas/offcanvas";
import ServiceSection from "./sections/serviceSection";
import HorizontalServicesMarquee from "./sections/serviceSlider";
import TeamSection from "./sections/teamSection";
import TestimonialSection from "./sections/testimonialSection";
import TestPlanSection from "./sections/testPlanSection";
import TestSection from "./sections/testSection";
import WorkSection from "./sections/workSection";


const HomeTwelveComponent = () => {
  return (
    <>
      <HeaderSection />
      <BannerSection />
      <TestPlanSection />
      <ServiceSection />
      <WorkSection />
      <HorizontalServicesMarquee />
      <CategorySection />
      <AboutSection />
      <TeamSection />
      <TestSection />
      <TestimonialSection />
      <BlogSection />
      <FooterSection />
      <HeaderOffcanvas />
    </>
  );
};

export default HomeTwelveComponent;
