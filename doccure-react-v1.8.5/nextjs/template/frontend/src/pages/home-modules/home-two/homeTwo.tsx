"use client";
import AboutSection from "./sections/aboutSection";
import AppSection from "./sections/appSection";
import BannerSection from "./sections/bannerSection";
import BlogSection from "./sections/blogSection";
import DoctorSection from "./sections/doctorSection";
import FooterSection from "./sections/footerSection";
import HeaderSection from "./sections/headerSection";
import HealthSection from "./sections/healthSection";
import ServiceSection from "./sections/serviceSection";
import SliderSection from "./sections/sliderSection";
import SpecialitySection from "./sections/specialitySection";
import SpecialitySectionTwo from "./sections/specialitySectionTwo";
import TestimonialSection from "./sections/testimonialSection";
import WorkSection from "./sections/workSection";

const HomeTwoComponent = () => {
  return (
    <>
      <HeaderSection />
      <BannerSection />
      <SliderSection />
      <ServiceSection />
      <AboutSection />
      <SpecialitySection />
      <DoctorSection/>
      <SpecialitySectionTwo/>
      <WorkSection/>
      <TestimonialSection/>
      <AppSection/>
      <BlogSection/>
      <HealthSection/>
      <FooterSection/>
    </>
  );
};

export default HomeTwoComponent;
