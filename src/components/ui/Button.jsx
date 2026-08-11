import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = "px-6 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300";
  const variants = {
    primary: "bg-[#1A1A1A] text-[#FAF9F6] hover:bg-[#2A2826]",
    secondary: "border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FAF9F6]",
    outline: "border border-[#D8D4CD] text-[#1A1A1A] hover:border-[#1A1A1A]"
  };

  return (
    <button className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </button>
  );
}