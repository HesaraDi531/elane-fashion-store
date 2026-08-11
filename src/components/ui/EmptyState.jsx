import React from 'react';
import { Link } from 'react-router-dom';

export default function EmptyState({ title = 'Nothing here yet', subtitle = '', actionText = 'Explore Shop', actionLink = '/shop' }) {
  return (
    <div className="text-center py-20 px-6 max-w-md mx-auto space-y-4">
      <h2 className="text-2xl font-serif text-[#1A1A1A]">{title}</h2>
      {subtitle && <p className="text-xs text-[#8C867A]">{subtitle}</p>}
      <div className="pt-2">
        <Link to={actionLink} className="inline-block px-8 py-3.5 bg-[#1A1A1A] text-[#FAF9F6] text-xs uppercase tracking-widest hover:bg-[#2A2826]">
          {actionText}
        </Link>
      </div>
    </div>
  );
}