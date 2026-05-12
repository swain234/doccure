"use client";

import Offcanvas from "./modal/offcanvas";
import AboutSection from "./sections/aboutSection";
import AppointmentSection from "./sections/appointmentSection";
import BannerSection from "./sections/bannerSection";
import BlogSection from "./sections/blogSection";
import FooterSection from "./sections/footerSection";
import HeaderSection from "./sections/headerSection";
import ServiceSection from "./sections/serviceSection";
import SliderSection from "./sections/sliderSection";
import TeamSection from "./sections/teamSection";
import TestimonialSection from "./sections/testimonialSection";
import WorkSection from "./sections/workSection";

const HomeSevenComponents = () => {
  return (
    <>
      <HeaderSection />
      <BannerSection/>
      <WorkSection/>
      <SliderSection/>
      <ServiceSection/>
      <AboutSection/>
      <TeamSection/>
      <TestimonialSection/>
      <AppointmentSection/>
      <BlogSection/>
      <FooterSection/>
      <Offcanvas/>
    </>
  );
};

export default HomeSevenComponents;
