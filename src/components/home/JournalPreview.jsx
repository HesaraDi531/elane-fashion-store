import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../../data/articles';

export default function JournalPreview() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto border-t border-beige-200">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-serif text-charcoal-900">Journal</h2>
          <p className="text-xs text-muted-600 uppercase tracking-[0.2em] mt-1">Editorial Guides & Style Philosophies</p>
        </div>
        <Link to="/journal" className="text-xs font-medium uppercase tracking-widest border-b border-charcoal-900 pb-0.5 text-charcoal-900 hover:text-bronze-500">View All</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((art) => (
          <article key={art.id} className="space-y-3">
            <div className="h-64 bg-beige-200 overflow-hidden border border-beige-300">
              <img src={art.image} alt={art.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-muted-500 block">{art.category} — {art.date}</span>
            <h3 className="text-lg font-serif text-charcoal-900">{art.title}</h3>
            <Link to={`/journal/${art.slug}`} className="text-xs font-medium uppercase tracking-widest text-charcoal-900 block pt-1 hover:underline">Read article</Link>
          </article>
        ))}
      </div>
    </section>
  );
}