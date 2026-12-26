import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WorksSection } from "@/components/WorksSection";
import { MotionPlaygroundSection } from "@/components/MotionPlaygroundSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectInquirySection } from "@/components/ProjectInquirySection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-canvas text-ink-primary flex flex-col justify-between selection:bg-accent selection:text-zinc-950 overflow-x-clip w-full">
      {/* Sticky Header Navigation with Universal Return Gateway */}
      <Navbar />

      <div className="flex-1">
        <HeroSection />
        {/* Three films that the page draws itself, src/films */}
        <WorksSection />
        {/* A curve that can be bent, src/films/CurveLab.tsx */}
        <MotionPlaygroundSection />
        <ServicesSection />
        <ProcessSection />
        <ProjectInquirySection />
      </div>

      {/* [7] Clean Closing Gateway and Footer with Universal Return Gateway */}
      <Footer />
    </main>
  );
}
