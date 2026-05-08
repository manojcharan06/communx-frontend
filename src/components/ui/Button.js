import React from "react";

const variants = {
  primary: "bg-white text-black hover:bg-gray-200 border border-transparent shadow-[0_0_20px_rgba(255,255,255,0.15)]",
  secondary: "bg-[#0f172a] text-white border border-white/10 hover:border-white/20 hover:bg-[#1e293b]",
  glow: "bg-blue-600 text-white hover:bg-blue-500 border border-transparent shadow-[0_0_15px_rgba(37,99,235,0.4)]",
  ghost: "bg-transparent text-gray-400 hover:text-white hover:bg-white/5 border border-transparent",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-6 py-3 text-base md:px-8 md:py-4 md:text-lg",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
