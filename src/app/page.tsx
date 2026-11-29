import HeroSection from "@/components/sections/hero";
import MarqueeSection from "@/components/sections/marquee";
import AboutStackSection from "@/components/sections/about-stack";
import CareerSection from "@/components/sections/career";
import LifecycleSection from "@/components/sections/lifecycle";
import ProjectsSection from "@/components/sections/projects";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <AboutStackSection />
      <CareerSection />
      <LifecycleSection />
      <ProjectsSection />
    </>
  );
}
