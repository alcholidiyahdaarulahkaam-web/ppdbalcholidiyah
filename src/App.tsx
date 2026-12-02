import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ProgramsSection from "./components/ProgramsSection";
import ExtracurricularSection from "./components/ExtracurricularSection";
import GallerySection from "./components/GallerySection";
import PpdbSection from "./components/PpdbSection";
import LocationSection from "./components/LocationSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 scroll-smooth selection:bg-emerald-200 selection:text-emerald-900">
      {/* Floating Header Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative overflow-hidden">
        {/* Banner & Hero Welcoming Area */}
        <Hero />

        {/* Vision, Visi & Respected Founders Profile Area */}
        <AboutSection />

        {/* Study Levels & Specialized Islamic Programs Area */}
        <ProgramsSection />

        {/* Talent Extracurricular Skills Area */}
        <ExtracurricularSection />

        {/* Image Gallery documentation */}
        <GallerySection />

        {/* PPDB Requirements & Auto-WhatsApp Form Area */}
        <PpdbSection />

        {/* Interactive Google Map Area */}
        <LocationSection />
      </main>

      {/* Structured Footer */}
      <Footer />
    </div>
  );
}
