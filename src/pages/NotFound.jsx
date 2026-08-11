import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="text-center py-24 px-6 max-w-md mx-auto space-y-4">
      <h1 className="text-6xl font-serif text-[#1A1A1A]">404</h1>
      <p className="text-sm text-[#57534E]">This page seems to have gone out of style.</p>
      <div className="pt-4">
        <Link to="/" className="inline-block px-8 py-3.5 bg-[#1A1A1A] text-[#FAF9F6] text-xs uppercase tracking-widest hover:bg-[#2A2826]">
          BACK TO HOME
        </Link>
      </div>
    </div>
  );
}