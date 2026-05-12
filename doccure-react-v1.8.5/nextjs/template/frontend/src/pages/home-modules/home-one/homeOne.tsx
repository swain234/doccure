"use client";
import Offcanvas from "./modal/offcanvas";
import AppSection from "./sections/appSection";
import ArticleSection from "./sections/articleSection";
import Banner from "./sections/banner";
import BookusSection from "./sections/bookusSection";
import CompanySection from "./sections/companySection";
import DoctorSection from "./sections/doctorSection";
import FaqSection from "./sections/faqSection";
import FooterSection from "./sections/footerSection";
import HeaderOne from "./sections/headerOne";
import InfoSection from "./sections/infoSection";
import List from "./sections/list";
import ReasonsSection from "./sections/reasonsSection";
import ServicesSection from "./sections/servicesSection";
import SpecialitySection from "./sections/specialitySection";
import TestimonialSection from "./sections/testimonialSection";

const HomeOneComponent = () => {
  return (
    <>
      <HeaderOne />
      <Banner />
      <List />
      <SpecialitySection />
      <DoctorSection/>
      <ServicesSection/>
      <ReasonsSection/>
      <BookusSection/>
      <TestimonialSection/>
      <CompanySection/>
      <FaqSection/>
      <AppSection/>
      <ArticleSection/>
      <InfoSection/>
      <FooterSection/>
      <Offcanvas/>
    </>
  );
};

export default HomeOneComponent;
