import { Hero } from "@/components/Hero";
import { AboutBento } from "@/components/AboutBento";
import { Experience } from "@/components/Experience";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AcademicsBento } from "@/components/AcademicsBento";
import { JourneyTimeline } from "@/components/JourneyTimeline";
import { Achievements } from "@/components/Achievements";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main>
        <Hero />
        <AboutBento />
        <Experience />
        <ProjectsSection />
        <AcademicsBento />
        <JourneyTimeline />
        <Achievements />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
