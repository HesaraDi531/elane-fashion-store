import React from 'react';
import { Link } from 'react-router-dom';

export default function EditorialFeature() {
  return (
    <section className="py-24 bg-ivory-100 border-y border-beige-200">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="h-[520px] bg-beige-200 overflow-hidden border border-beige-300 shadow-xs">
          <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200" alt="Editorial" className="w-full h-full object-cover" />
        </div>
        <div className="space-y-6 lg:pl-6">
          <span className="text-[11px] uppercase tracking-[0.3em] text-muted-600 font-medium px-3 py-1.5 border border-beige-300 bg-ivory-50 inline-block">
            THE ÉLANE EDIT
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal-900 leading-tight">Less, but better.</h2>
          <p className="text-sm md:text-base text-muted-700 leading-relaxed font-light">
            We build pieces designed to transcend fleeting trends. Each design focuses on refined structural line, soft tactile fabrics, and quiet versatility that fits into modern movement.
          </p>
          <div className="pt-2">
            <Link to="/about" className="inline-block px-8 py-4 bg-charcoal-900 text-ivory-50 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal-800 transition-colors">
              DISCOVER OUR STORY
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}