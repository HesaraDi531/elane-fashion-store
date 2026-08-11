import React from 'react';

export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="text-center space-y-2 mb-12">
      <h2 className="text-3xl font-serif text-[#1A1A1A]">{title}</h2>
      {subtitle && <p className="text-xs text-[#8C867A] uppercase tracking-widest">{subtitle}</p>}
    </div>
  );
}