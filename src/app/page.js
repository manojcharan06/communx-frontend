import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-blue-500/30 font-sans">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
      </main>
      
      <footer className="border-t border-white/5 py-8 mt-20 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} CommunX Platform. Practice. Analyze. Improve.</p>
      </footer>
    </div>
  );
}
