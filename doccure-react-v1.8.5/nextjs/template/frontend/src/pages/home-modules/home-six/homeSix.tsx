"use client";

import AboutusSection from "./sections/aboutusSection";
import BannerSection from "./sections/bannerSection";
import FaqSection from "./sections/faqSection";
import FooterSection from "./sections/footerSection";
import HeaderSection from "./sections/headerSection";
import ServiceSection from "./sections/serviceSection";
import SlideSection from "./sections/slideSection";
import SubscribeSection from "./sections/subscribeSection";
import TeamSection from "./sections/teamSection";
import TestimonialSection from "./sections/testimonialSection";
import TestimonialSectionTwo from "./sections/testimonialSectionTwo";
import WhySection from "./sections/whySection";


const HomeSixComponent = () => {
  return (
    <>
      <HeaderSection />
      <BannerSection />
      <AboutusSection />
      <ServiceSection />
      <TeamSection />
      <WhySection />
      <TestimonialSection />
      <FaqSection />
      <SlideSection />
      <TestimonialSectionTwo />
      <SubscribeSection />
      <FooterSection />
    </>
  );
};

export default HomeSixComponent;
