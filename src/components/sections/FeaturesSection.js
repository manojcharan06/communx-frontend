"use client";

import { Mic, TrendingUp, Trophy, Users } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: <Mic className="w-8 h-8 text-[#a855f7]" />,
      title: "Voice, Writing & Hybrid Challenges",
      description: "Practice speaking, writing, or both with AI-crafted challenges."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-[#22c55e]" />,
      title: "Personalized Feedback",
      description: "Get AI-powered feedback that's actionable and easy to apply."
    },
    {
      icon: <Trophy className="w-8 h-8 text-[#eab308]" />,
      title: "Track Your Progress",
      description: "Visualize your improvement and stay motivated every day."
    },
    {
      icon: <Users className="w-8 h-8 text-[#3b82f6]" />,
      title: "Community & Leaderboards",
      description: "Compete and collaborate with learners around the world."
    }
  ];

  return (
    <section id="features" className="py-24 border-t border-white/5 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-white">Everything you need to communicate with confidence</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
        {features.map((feature, idx) => (
          <div key={idx} className="flex flex-col items-center text-center group">
            <div className="mb-6 transform transition-transform group-hover:scale-110 group-hover:-translate-y-1 duration-300">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-[250px]">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
