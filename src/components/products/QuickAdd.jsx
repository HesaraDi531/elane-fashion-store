import React from 'react';

export default function QuickAdd({ onQuickAdd = () => {} }) {
  return (
    <button 
      onClick={onQuickAdd}
      className="w-full py-2.5 bg-[#1A1A1A] text-[#FAF9F6] text-xs uppercase tracking-widest hover:bg-[#2A2826] transition-colors"
    >
      Quick Add
    </button>
  );
}