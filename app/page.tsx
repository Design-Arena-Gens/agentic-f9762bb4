import { FAQSection } from "./components/FAQSection";
import { CommunitySection } from "./components/CommunitySection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { LessonPlanSection } from "./components/LessonPlanSection";
import { SpotlightSection } from "./components/SpotlightSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { ToolsSection } from "./components/ToolsSection";
import { TracksSection } from "./components/TracksSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <TracksSection />
      <SpotlightSection />
      <LessonPlanSection />
      <CommunitySection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
