"use client";
import AboutSection from "./sections/aboutSection";
import BannerSection from "./sections/bannerSection";
import BlogSection from "./sections/blogSection";
import ChooseusSection from "./sections/chooseusSection";
import FooterSection from "./sections/footerSection";
import HeaderSection from "./sections/headerSection";
import PartnerSection from "./sections/partnerSection";
import ServiceSection from "./sections/serviceSection";
import SliderSection from "./sections/sliderSection";
import TeamSection from "./sections/teamSection";
import TestimonialSection from "./sections/testimonialSection";
import WorkSection from "./sections/workSection";

const HomeTenComponent = () => {
  return (
    <>
      <HeaderSection />
      <BannerSection/>
      <AboutSection/>
      <PartnerSection/>
      <WorkSection/>
      <ServiceSection/>
      <ChooseusSection/>
      <TeamSection/>
      <TestimonialSection/>
      <BlogSection/>
      <SliderSection/>
      <FooterSection/>
    </>
  );
};

export default HomeTenComponent;
