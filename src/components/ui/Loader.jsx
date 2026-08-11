import React from 'react';

export default function Loader() {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="w-8 h-8 border-2 border-[#D8D4CD] border-t-[#1A1A1A] rounded-full animate-spin" />
    </div>
  );
}