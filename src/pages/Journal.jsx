import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../data/articles';

export default function Journal() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <div className="border-b border-beige-200 pb-6">
        <h1 className="text-4xl font-serif text-charcoal-900">Brand Journal</h1>
        <p className="text-xs text-muted-600 uppercase tracking-widest mt-1">Editorial guides, collection notes, and style philosophies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((art) => (
          <article key={art.id} className="space-y-3">
            <div className="h-64 bg-beige-200 overflow-hidden border border-beige-300">
              <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-muted-500">{art.category} — {art.date}</span>
            <h3 className="text-lg font-serif text-charcoal-900">{art.title}</h3>
            <p className="text-xs text-muted-700 font-light leading-relaxed">{art.summary}</p>
            <Link to={`/journal/${art.slug}`} className="text-xs font-medium uppercase tracking-widest text-charcoal-900 block pt-1 hover:underline">Read Story</Link>
          </article>
        ))}
      </div>
    </div>
  );
}