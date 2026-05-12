"use client";

import AboutSection from "./sections/aboutSection";
import ArticleSection from "./sections/articleSection";
import BannerSection from "./sections/bannerSection";
import FooterSection from "./sections/footerSection";
import HealthSection from "./sections/healthSection";
import JourneySection from "./sections/journeySection";
import ServiceSection from "./sections/serviceSection";
import HorizontalSwiperSlider from "./sections/serviceSlider";
import TeamSection from "./sections/teamSection";
import TestimonialSection from "./sections/testimonialSection";
import WhyChooseSection from "./sections/whyChooseSection";


const HomeNineComponents = () => {
  return (
    <>
      <BannerSection />
      <ServiceSection />
      <HorizontalSwiperSlider />
      <AboutSection />
      <TeamSection />
      <JourneySection />
      <WhyChooseSection />
      <TestimonialSection />
      <HealthSection />
      <ArticleSection />
      <FooterSection />
    </>
  );
};

export default HomeNineComponents;
