import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HeroSection from "./components/sections/HeroSection";
import ServicesSection from "./components/sections/ServicesSection";
import JourneySection from "./components/sections/JourneySection";
import DeskBannerSection from "./components/sections/DeskBannerSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import DozaiSection from "./components/sections/DozaiSection";
import ProjectsSection from "./components/sections/ProjectsSection";
import SkillsSection from "./components/sections/SkillsSection";
import CertificationsSection from "./components/sections/CertificationsSection";
import ContactSection from "./components/sections/ContactSection";

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col bg-[#F4F8F9] text-[#294D61]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <JourneySection />
        <DeskBannerSection />
        <ExperienceSection />
        <DozaiSection />
        <ProjectsSection />
        <SkillsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
