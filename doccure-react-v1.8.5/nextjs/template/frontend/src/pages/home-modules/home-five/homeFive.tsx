"use client";
import AboutSection from "./sections/aboutSection";
import BannerSection from "./sections/bannerSection";
import ChooseSection from "./sections/chooseSection";
import ExperienceSection from "./sections/experienceSection";
import FooterSection from "./sections/footerSection";
import HeaderSection from "./sections/headerSection";
import JourneySection from "./sections/journeySection";
import ReviewsSection from "./sections/reviewsSection";
import ServiceSection from "./sections/serviceSection";
import SliderSection from "./sections/sliderSection";
import StartNewsSection from "./sections/startNewsSection";
import TeamSection from "./sections/teamSection";

const HomeFiveComponent = () => {
  return (
    <>
      <HeaderSection />
      <BannerSection />
      <ChooseSection />
      <ServiceSection />
      <AboutSection />
      <TeamSection />
      <SliderSection />
      <JourneySection />
      <ExperienceSection />
      <ReviewsSection />
      <StartNewsSection />
      <FooterSection />
    </>
  );
};

export default HomeFiveComponent;
