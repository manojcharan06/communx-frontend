import Link from "next/link";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-black flex flex-col md:flex-row text-white selection:bg-blue-500/30">
      
      {/* Left side: Branding / Visual (Hidden on mobile) */}
      <div className="hidden md:flex flex-1 relative bg-[#050505] border-r border-white/10 overflow-hidden flex-col justify-between p-12">
        <div className="absolute top-1/4 -left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>
        
        <Link href="/" className="relative z-10 flex items-center gap-2 group w-fit">
          <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
            <span className="font-bold text-sm tracking-tighter">CX</span>
          </div>
          <span className="font-semibold text-white tracking-tight text-lg">CommunX</span>
        </Link>

        <div className="relative z-10 max-w-sm">
          <h2 className="text-3xl font-bold mb-4 tracking-tight">Master Communication.</h2>
          <p className="text-gray-400 leading-relaxed">
            Join the platform that leverages Faster-Whisper and OpenRouter to provide real-time, actionable feedback on your speaking and writing.
          </p>
        </div>
      </div>

      {/* Right side: Auth Forms */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        <div className="absolute top-6 left-6 md:hidden">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
              <span className="font-bold text-sm tracking-tighter">CX</span>
            </div>
          </Link>
        </div>
        
        <div className="w-full max-w-sm animate-fade-in-up">
          {children}
        </div>
      </div>
    </div>
  );
}
