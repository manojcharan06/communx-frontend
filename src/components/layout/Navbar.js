"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-white/5 bg-[#030712]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border border-blue-500 flex items-center justify-center relative overflow-hidden">
               {/* Simulating the logo icon */}
               <div className="absolute inset-0 bg-blue-500/20"></div>
               <div className="flex items-center gap-[1px]">
                  <div className="w-0.5 h-3 bg-blue-500 rounded-full"></div>
                  <div className="w-0.5 h-4 bg-white rounded-full"></div>
                  <div className="w-0.5 h-2 bg-blue-500 rounded-full"></div>
               </div>
            </div>
            <span className="font-bold tracking-widest text-white flex items-center gap-1 text-lg">
              <span className="text-blue-500 text-xl">C</span>X <span className="text-white/90 font-medium ml-1 text-base">COMMUNX</span>
            </span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-white transition-colors">How It Works</Link>
          <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          <div className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer group">
            Resources
            <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors hidden sm:block">
            Log in
          </Link>
          <Link href="/signup">
            <Button variant="glow" size="sm" className="font-semibold px-5 py-2">
              Sign up <span className="ml-1 text-lg leading-none">&rarr;</span>
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
