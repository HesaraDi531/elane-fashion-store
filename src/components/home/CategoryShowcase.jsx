import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';

export default function CategoryShowcase() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto border-t border-beige-200">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-charcoal-900">Shop by Category</h2>
        <p className="text-xs text-muted-600 uppercase tracking-[0.2em]">Curated essentials organized by silhouette.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link key={cat.id} to={cat.path} className="group relative h-96 overflow-hidden bg-beige-200 border border-beige-300 flex items-end p-8">
            <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
            <div className="absolute inset-0 bg-charcoal-900/30 group-hover:bg-charcoal-900/50 transition-colors duration-300" />
            <div className="relative z-10 text-ivory-50 space-y-1">
              <h3 className="text-2xl font-serif">{cat.name}</h3>
              <span className="text-[10px] uppercase tracking-[0.25em] border-b border-ivory-50 pb-0.5 inline-block text-beige-200">EXPLORE COLLECTION</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}