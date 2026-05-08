export default function DashboardOverview() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      <header className="border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Overview</h1>
        <p className="text-gray-400">Track your daily communication progress.</p>
      </header>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Voice Fluency", value: "86/100", change: "+5%" },
          { label: "Words Per Minute", value: "142", change: "+12" },
          { label: "Writing Grammar", value: "92/100", change: "+2%" },
          { label: "Challenges Met", value: "48", change: "1 new" }
        ].map((metric, i) => (
          <div key={i} className="bg-[#050505] border border-white/10 rounded-xl p-5 hover:border-white/20 transition-all">
            <p className="text-sm font-medium text-gray-400 mb-1">{metric.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold text-white">{metric.value}</h3>
              <span className="text-xs font-medium text-green-400 bg-green-500/10 px-2 py-0.5 rounded">
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#050505] border border-white/10 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-4">Latest Analysis</h2>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/5 border border-white/5 flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-white text-sm">Filler Word Detection</h4>
                  <p className="text-xs text-gray-400">Used &apos;um&apos; 4 times.</p>
                </div>
                <span className="text-xs text-red-400 font-medium">Needs Work</span>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/5 flex justify-between items-center">
                <div>
                  <h4 className="font-medium text-white text-sm">Vocabulary Diversity</h4>
                  <p className="text-xs text-gray-400">Top 15% in word variation.</p>
                </div>
                <span className="text-xs text-green-400 font-medium">Excellent</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-2">Daily Challenge</h3>
            <p className="text-sm text-blue-200 mb-6 opacity-90">
              Practice negotiating a project deadline extension.
            </p>
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2.5 rounded-lg transition-colors text-sm">
              Start Challenge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
