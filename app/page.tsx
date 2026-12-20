import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import AwardsSection from "@/components/AwardsSection";
import ContactSection from "@/components/ContactSection";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <HeroSection />
      {/* The rest of the page slides up over the pinned hero */}
      <div className="after-hero">
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <AwardsSection />
        <ContactSection />
      </div>
    </>
  );
}
