import React from "react";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import CompanyLogo from "../Components/CompanyLogo";
import PurposeSection from "../Components/PurposeSection";
import FeaturesSection from "../Components/FeaturesSection";
import ScheduleSection from "../Components/ScheduleSection";
import MonitorSection from "../Components/MonitorSection";
import PricingSection from "../Components/PricingSection";
import ServicesSection from "../Components/ServicesSection";
import TestemonaillSection from "../Components/TestemonaillSection";
import NewslatterSections from "../Components/NewslatterSections";
import Footer from "../Components/Footer";

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Navbar />
      <Hero />
      <CompanyLogo />
      <PurposeSection />
      <FeaturesSection />
      <ScheduleSection />
      <MonitorSection />
      <PricingSection />
      <ServicesSection />
      <TestemonaillSection />
      <NewslatterSections />
      <Footer />
    </div>
  );
};

export default Home;
