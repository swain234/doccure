"use client";

import Offcanvas from "./modal/offcanvas";
import AboutSection from "./sections/aboutSection";
import BannerSection from "./sections/bannerSection";
import BlogSection from "./sections/blogSection";
import CategorySection from "./sections/categorySection";
import CounterSection from "./sections/counterSection";
import DoctorSection from "./sections/doctorSection";
import FaqSection from "./sections/faqSection";
import FooterSection from "./sections/footerSection";
import HeaderSection from "./sections/headerSection";
import PartnersSection from "./sections/partnersSection";
import ServiceSectiion from "./sections/serviceSectiion";
import SliderSection from "./sections/sliderSection";
import TestimonialSection from "./sections/testimonialSection";
import VideoSection from "./sections/videoSection";


const HomeFourComponent = () => {
  return (
    <>
      <HeaderSection />
      <BannerSection />
      <ServiceSectiion />
      <CounterSection/>
      <AboutSection/>
      <CategorySection/>
      <DoctorSection/>
      <SliderSection/>
      <FaqSection/>
      <VideoSection/>
      <TestimonialSection/>
      <BlogSection/>
      <PartnersSection/>
      <FooterSection/>
      <Offcanvas/>
    </>
  );
};

export default HomeFourComponent;
