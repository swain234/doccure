"use client";
import Offcanvas from "./modal/offcanvas";
import AboutSection from "./sections/aboutSection";
import BlogsSection from "./sections/blogsSection";
import ChooseusSection from "./sections/chooseusSection";
import FooterSection from "./sections/footerSection";
import HeaderSection from "./sections/headerSection";
import ServicesSection from "./sections/servicesSection";
import TeamsSection from "./sections/teamsSection";
import TestimonailSection from "./sections/testimonailSection";
import WorkSection from "./sections/workSection";

const HomeElevenComponent = () => {
  return (
    <>
      <HeaderSection />
      <AboutSection />
      <ServicesSection />
      <TeamsSection />
      <WorkSection />
      <TestimonailSection />
      <ChooseusSection />
      <BlogsSection />
      <FooterSection />
      <Offcanvas/>
    </>
  );
};

export default HomeElevenComponent;
