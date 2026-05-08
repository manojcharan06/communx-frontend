"use client";

import Button from "@/components/ui/Button";
import DashboardMockup from "@/components/ui/DashboardMockup";
import { Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse-glow"></div>

      <div className="flex-1 flex flex-col items-start text-left relative z-10 w-full">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-in-up">
          Speak. Write.<br/>
          <span className="text-blue-500">Grow.</span> Together.
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-10 animation-delay-200 animate-fade-in-up opacity-0" style={{ animationFillMode: 'forwards' }}>
          AI-powered challenges that help you communicate with confidence and express your best self.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 animation-delay-400 animate-fade-in-up opacity-0 w-full sm:w-auto mb-16" style={{ animationFillMode: 'forwards' }}>
          <Button variant="glow" size="lg" className="w-full sm:w-auto gap-2">
            Start a Challenge <span className="text-xl leading-none">&rarr;</span>
          </Button>
          <Button variant="secondary" size="lg" className="w-full sm:w-auto gap-2">
            Watch How It Works <Play className="fill-white w-4 h-4" />
          </Button>
        </div>

        <div className="animation-delay-600 animate-fade-in-up opacity-0 w-full" style={{ animationFillMode: 'forwards' }}>
          <p className="text-sm text-gray-500 mb-6 font-medium">Trusted by 1M+ learners worldwide</p>
          <div className="flex items-center gap-8 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Fake logos representing Google, Microsoft, Spotify, HubSpot as seen in screenshot */}
            <div className="flex items-center gap-2 font-bold text-xl"><span className="w-5 h-5 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-blue-500"></span> Google</div>
            <div className="flex items-center gap-2 font-bold text-xl"><div className="grid grid-cols-2 gap-0.5"><div className="w-2.5 h-2.5 bg-[#F25022]"></div><div className="w-2.5 h-2.5 bg-[#7FBA00]"></div><div className="w-2.5 h-2.5 bg-[#00A4EF]"></div><div className="w-2.5 h-2.5 bg-[#FFB900]"></div></div> Microsoft</div>
            <div className="flex items-center gap-2 font-bold text-xl"><span className="w-6 h-6 rounded-full bg-[#1DB954] flex items-center justify-center flex-col gap-[2px]"><span className="w-3 h-[2px] bg-black rounded-full"></span><span className="w-2 h-[2px] bg-black rounded-full"></span><span className="w-1 h-[2px] bg-black rounded-full"></span></span> Spotify</div>
            <div className="flex items-center gap-2 font-bold text-xl"><span className="text-orange-500 text-2xl leading-none">⚙</span> HubSpot</div>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full flex justify-center lg:justify-end relative z-10 animation-delay-400 animate-fade-in-up opacity-0" style={{ animationFillMode: 'forwards' }}>
         <DashboardMockup />
         <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-3xl -z-10 rounded-full"></div>
      </div>
    </section>
  );
}
