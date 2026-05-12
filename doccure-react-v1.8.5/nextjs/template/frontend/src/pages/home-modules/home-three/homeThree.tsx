"use client";
import Offcanvas from "./modal/offcanvas";
import AboutSection from "./sections/aboutSection";
import BannerSection from "./sections/bannerSection";
import BlogSection from "./sections/blogSection";
import CategoriesSection from "./sections/categoriesSection";
import ChooseSection from "./sections/chooseSection";
import FooterSection from "./sections/footerSection";
import HealthSection from "./sections/healthSection";
import MissionSection from "./sections/missionSection";
import ServicesSection from "./sections/servicesSection";
import TeamSection from "./sections/teamSection";
import TechnologySection from "./sections/technologySection";
import TestimonialsSection from "./sections/testimonialsSection";

const HomeThreeComponent = () => {
  return (
    <>
      <BannerSection />
      <AboutSection />
      <ServicesSection />
      <CategoriesSection />
      <MissionSection />
      <ChooseSection/>
      <TeamSection/>
      <TechnologySection/>
      <TestimonialsSection/>
      <HealthSection/>
      <BlogSection/>
      <FooterSection/>
      <Offcanvas/>
    </>
  );
};

export default HomeThreeComponent;
