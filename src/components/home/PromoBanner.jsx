import React from 'react';
import { Link } from 'react-router-dom';

export default function PromoBanner() {
  return (
    <section className="bg-charcoal-900 text-ivory-50 py-24 px-6 text-center border-y border-charcoal-800 relative overflow-hidden">
      <div className="max-w-3xl mx-auto space-y-6 relative z-10">
        <span className="text-[10px] uppercase tracking-[0.3em] text-bronze-400 font-medium">THE EVERYDAY COLLECTION</span>
        <h2 className="text-4xl md:text-5xl font-serif text-ivory-50 leading-tight">Pieces designed to become part of your everyday.</h2>
        <div className="pt-2">
          <Link to="/shop" className="inline-block px-8 py-4 bg-ivory-50 text-charcoal-900 text-xs uppercase tracking-[0.2em] font-medium hover:bg-beige-200 transition-colors">
            SHOP THE COLLECTION
          </Link>
        </div>
      </div>
    </section>
  );
}