import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { CaseStudies } from "@/components/sections/case-studies";
import { Projects } from "@/components/sections/projects";
import { Career } from "@/components/sections/career";
import { Stack } from "@/components/sections/stack";
import { Contact } from "@/components/sections/contact";
import { useScrollSpy } from "@/hooks/use-scroll-spy";

// Module-level so the scroll-spy effect isn't re-subscribed every render.
const sectionIds = ["top", "case-studies", "projects", "experience", "stack", "contact"];

export default function App() {
  const activeSection = useScrollSpy(sectionIds);

  return (
    <div className="min-h-screen">
      <Header activeSection={activeSection} />
      <main id="main">
        <Hero />
        <CaseStudies />
        <Projects />
        <Career />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
