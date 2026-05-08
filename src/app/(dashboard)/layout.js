"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();

  const navItems = [
    { name: "Overview", href: "/dashboard" },
    { name: "Practice", href: "/practice" },
    { name: "Leaderboard", href: "#" },
    { name: "Settings", href: "#" },
  ];

  return (
    <div className="flex h-screen bg-black text-white selection:bg-white/30 selection:text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-[#050505] flex-col hidden md:flex">
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
              <span className="font-bold text-sm tracking-tighter">CX</span>
            </div>
            <span className="font-semibold text-white tracking-tight text-lg">CommunX</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 font-medium text-sm ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="flex items-center gap-3 px-4 py-2.5 w-full text-left rounded-lg transition-all duration-200 font-medium text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/10">
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative overflow-y-auto">
        <header className="md:hidden p-4 border-b border-white/10 bg-[#050505] sticky top-0 z-50">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
              <span className="font-bold text-sm tracking-tighter">CX</span>
            </div>
          </Link>
        </header>

        <div className="flex-1 p-6 lg:p-10 max-w-6xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
