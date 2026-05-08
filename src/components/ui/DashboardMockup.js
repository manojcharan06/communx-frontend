"use client";

import { Search, Home, Target, BarChart2, Users, User, Settings, Mic, BookOpen, Trophy, Play, Zap, Flame } from "lucide-react";

export default function DashboardMockup() {
  return (
    <div className="w-full max-w-[800px] h-full bg-[#0B1121] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col transform perspective-1000 rotate-y-[-2deg] rotate-x-[2deg] scale-[1.02]">
      {/* Top Header */}
      <div className="h-14 border-b border-white/5 flex items-center justify-between px-4">
        <div className="flex items-center gap-2 w-1/4">
           <div className="w-6 h-6 rounded-full border border-blue-500 flex items-center justify-center relative overflow-hidden">
               <div className="absolute inset-0 bg-blue-500/20"></div>
               <div className="flex items-center gap-[1px]">
                  <div className="w-0.5 h-2 bg-blue-500 rounded-full"></div>
                  <div className="w-0.5 h-3 bg-white rounded-full"></div>
                  <div className="w-0.5 h-1.5 bg-blue-500 rounded-full"></div>
               </div>
            </div>
            <span className="font-bold tracking-widest text-white text-xs">COMMUNX</span>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-3 h-3" />
            <input 
              type="text" 
              placeholder="Search challenges, skills, users..." 
              className="w-full bg-[#1e293b] text-white text-xs rounded-full py-1.5 pl-8 pr-4 border border-white/5 focus:outline-none"
              disabled
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/10 rounded px-1 text-[10px] text-gray-400">⌘K</div>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 w-1/4">
          <div className="w-6 h-6 rounded-full bg-[#1e293b] flex items-center justify-center border border-white/5">
            <User className="w-3 h-3 text-gray-300" />
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-48 border-r border-white/5 p-3 flex flex-col gap-1 hidden sm:flex">
          <div className="px-3 py-2 bg-blue-600 rounded-lg text-white text-xs font-medium flex items-center gap-2">
            <Home className="w-3 h-3" /> Home
          </div>
          <div className="px-3 py-2 text-gray-400 hover:text-white text-xs font-medium flex items-center gap-2">
            <Target className="w-3 h-3" /> Challenges
          </div>
          <div className="px-3 py-2 text-gray-400 hover:text-white text-xs font-medium flex items-center gap-2">
            <BarChart2 className="w-3 h-3" /> Leaderboard
          </div>
          <div className="px-3 py-2 text-gray-400 hover:text-white text-xs font-medium flex items-center gap-2">
            <BarChart2 className="w-3 h-3" /> Progress
          </div>
          <div className="px-3 py-2 text-gray-400 hover:text-white text-xs font-medium flex items-center gap-2">
            <Users className="w-3 h-3" /> Community
          </div>
          <div className="px-3 py-2 text-gray-400 hover:text-white text-xs font-medium flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2"><Settings className="w-3 h-3" /> AI Coach</div>
            <span className="bg-blue-500/20 text-blue-400 text-[9px] px-1.5 rounded">New</span>
          </div>

          <div className="mt-auto pt-4 border-t border-white/5 flex flex-col gap-1">
             <div className="px-3 py-2 text-gray-400 text-xs font-medium flex items-center justify-between">
                <div className="flex items-center gap-2"><BookOpen className="w-3 h-3" /> Messages</div>
                <div className="bg-blue-600 text-white w-4 h-4 rounded-full flex items-center justify-center text-[10px]">3</div>
             </div>
             <div className="px-3 py-2 text-gray-400 text-xs font-medium flex items-center gap-2">
                <BookOpen className="w-3 h-3" /> Bookmarks
             </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 p-4 bg-[#0f172a] flex flex-col gap-4 overflow-hidden relative">
           
          {/* Top Banner */}
          <div className="bg-gradient-to-r from-[#1e293b] to-[#0f172a] rounded-xl p-4 border border-white/5 flex items-center justify-between relative overflow-hidden">
             <div className="absolute right-0 top-0 w-64 h-full bg-blue-500/10 blur-2xl"></div>
             <div className="relative z-10 w-2/3">
                <h2 className="text-xl font-bold text-white mb-1 tracking-tight">Speak. Write.<br/>Grow. Together.</h2>
                <p className="text-xs text-gray-400 mb-3 w-5/6">AI-powered challenges to sharpen your communication and express your best self.</p>
                <div className="flex gap-2">
                   <button className="bg-blue-600 text-white text-[10px] font-medium px-3 py-1.5 rounded-full flex items-center gap-1">
                      Start a Challenge &rarr;
                   </button>
                   <button className="bg-[#1e293b] text-white border border-white/10 text-[10px] font-medium px-3 py-1.5 rounded-full flex items-center gap-1">
                      Watch How It Works <Play className="w-2.5 h-2.5 fill-white" />
                   </button>
                </div>
             </div>
             <div className="relative z-10 w-1/3 flex justify-center items-center">
                 <div className="w-16 h-16 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                    <Mic className="w-6 h-6 text-blue-400" />
                 </div>
                 {/* Decorative waveform lines */}
                 <div className="absolute left-[-10px] h-0.5 w-6 bg-blue-500/40 rounded-full"></div>
                 <div className="absolute left-[-20px] h-0.5 w-4 bg-blue-500/30 rounded-full"></div>
                 <div className="absolute right-[-10px] h-0.5 w-6 bg-blue-500/40 rounded-full"></div>
                 <div className="absolute right-[-20px] h-0.5 w-4 bg-blue-500/30 rounded-full"></div>
             </div>
          </div>

          {/* Today's Challenge */}
          <div>
            <div className="flex items-center gap-2 mb-2">
               <h3 className="text-xs font-bold text-white">Today&apos;s Challenge</h3>
               <span className="bg-blue-500/20 text-blue-400 text-[9px] px-1.5 py-0.5 rounded">New</span>
            </div>
            <div className="bg-[#1e293b] border border-white/5 rounded-xl p-3 flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                     <Mic className="w-5 h-5 text-white" />
                  </div>
                  <div>
                     <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[9px] font-medium bg-white/10 text-white px-1.5 rounded">VOICE</span>
                     </div>
                     <h4 className="text-xs font-bold text-white">The Power of Pause</h4>
                     <p className="text-[10px] text-gray-400">Speak for 60 seconds about a time you made a tough decision. Focus on pace, clarity, and emotion.</p>
                     <div className="flex items-center gap-3 mt-1 text-[9px] text-gray-500">
                        <span className="flex items-center gap-1">⏱️ 30s - 60s</span>
                        <span className="flex items-center gap-1">📊 Intermediate</span>
                     </div>
                  </div>
               </div>
               <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white text-[10px] font-medium px-3 py-1.5 rounded-full whitespace-nowrap">
                  Take Challenge &rarr;
               </button>
            </div>
          </div>

          {/* Explore Challenges */}
          <div>
            <div className="flex items-center justify-between mb-2">
               <h3 className="text-xs font-bold text-white">Explore Challenges</h3>
               <span className="text-[10px] text-blue-400 cursor-pointer">View all v</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
               <div className="bg-[#1e293b] border border-white/5 rounded-xl p-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-green-500/20 flex items-center justify-center">
                     <Mic className="w-3 h-3 text-green-400" />
                  </div>
                  <div>
                     <h4 className="text-[10px] font-bold text-white">Voice</h4>
                     <p className="text-[8px] text-gray-400">Speak with impact</p>
                  </div>
               </div>
               <div className="bg-[#1e293b] border border-white/5 rounded-xl p-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-purple-500/20 flex items-center justify-center">
                     <BookOpen className="w-3 h-3 text-purple-400" />
                  </div>
                  <div>
                     <h4 className="text-[10px] font-bold text-white">Writing</h4>
                     <p className="text-[8px] text-gray-400">Write with clarity</p>
                  </div>
               </div>
               <div className="bg-[#1e293b] border border-white/5 rounded-xl p-2 flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-orange-500/20 flex items-center justify-center">
                     <Trophy className="w-3 h-3 text-orange-400" />
                  </div>
                  <div>
                     <h4 className="text-[10px] font-bold text-white">Hybrid</h4>
                     <p className="text-[8px] text-gray-400">Both voice & writing</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar (Trending & Activity) */}
        <div className="w-52 border-l border-white/5 p-4 flex flex-col gap-4 hidden lg:flex bg-[#0B1121]">
           <div>
              <div className="flex items-center justify-between mb-3">
                 <h3 className="text-[10px] font-bold text-white flex items-center gap-1"><Flame className="w-3 h-3 text-orange-500"/> Trending Challenges</h3>
                 <span className="text-[9px] text-blue-400">View all</span>
              </div>
              <div className="space-y-2">
                 <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded bg-blue-500/20 mt-0.5 flex items-center justify-center flex-shrink-0"><Mic className="w-2.5 h-2.5 text-blue-400"/></div>
                    <div>
                       <h4 className="text-[10px] text-white leading-tight">Lead with Confidence <span className="text-[8px] bg-blue-500/20 text-blue-400 px-1 rounded ml-1">VOICE</span></h4>
                       <p className="text-[8px] text-gray-500">1.2k participants</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded bg-purple-500/20 mt-0.5 flex items-center justify-center flex-shrink-0"><BookOpen className="w-2.5 h-2.5 text-purple-400"/></div>
                    <div>
                       <h4 className="text-[10px] text-white leading-tight">Write to Persuade <span className="text-[8px] bg-purple-500/20 text-purple-400 px-1 rounded ml-1">WRITING</span></h4>
                       <p className="text-[8px] text-gray-500">957 participants</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded bg-orange-500/20 mt-0.5 flex items-center justify-center flex-shrink-0"><Zap className="w-2.5 h-2.5 text-orange-400"/></div>
                    <div>
                       <h4 className="text-[10px] text-white leading-tight">Storytelling Sprint <span className="text-[8px] bg-orange-500/20 text-orange-400 px-1 rounded ml-1">HYBRID</span></h4>
                       <p className="text-[8px] text-gray-500">768 participants</p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="mt-auto">
              <div className="flex items-center justify-between mb-3 border-t border-white/5 pt-3">
                 <h3 className="text-[10px] font-bold text-white">Your Activity</h3>
                 <span className="text-[9px] text-blue-400">View all</span>
              </div>
              <div className="space-y-3 relative before:absolute before:inset-y-0 before:left-2 before:w-[1px] before:bg-white/10">
                 <div className="flex items-start gap-2 relative">
                    <div className="w-4 h-4 rounded-full bg-[#1e293b] border border-orange-500/50 flex items-center justify-center z-10"><Trophy className="w-2 h-2 text-orange-400"/></div>
                    <div>
                       <h4 className="text-[9px] text-white leading-tight">You earned a new badge</h4>
                       <p className="text-[8px] text-gray-500">Consistent Sharer</p>
                    </div>
                    <span className="text-[8px] text-gray-600 ml-auto">2h ago</span>
                 </div>
                 <div className="flex items-start gap-2 relative">
                    <div className="w-4 h-4 rounded-full bg-[#1e293b] border border-blue-500/50 flex items-center justify-center z-10"><Mic className="w-2 h-2 text-blue-400"/></div>
                    <div>
                       <h4 className="text-[9px] text-white leading-tight">Feedback ready</h4>
                       <p className="text-[8px] text-gray-500">The Power of Pause</p>
                    </div>
                    <span className="text-[8px] text-gray-600 ml-auto">4h ago</span>
                 </div>
                 <div className="flex items-start gap-2 relative">
                    <div className="w-4 h-4 rounded-full bg-[#1e293b] border border-green-500/50 flex items-center justify-center z-10"><BarChart2 className="w-2 h-2 text-green-400"/></div>
                    <div>
                       <h4 className="text-[9px] text-white leading-tight">New rank achieved</h4>
                       <p className="text-[8px] text-gray-500">Top 10 this week</p>
                    </div>
                    <span className="text-[8px] text-gray-600 ml-auto">1d ago</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
