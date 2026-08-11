import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/articles';

export default function Article() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug) || articles[0];

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 space-y-6">
      <Link to="/journal" className="text-xs font-medium uppercase tracking-widest text-muted-600 hover:text-charcoal-900">← Back to Journal</Link>
      <div className="space-y-1">
        <span className="text-[10px] uppercase tracking-widest text-bronze-500 font-medium block">{article.category} — {article.date}</span>
        <h1 className="text-4xl font-serif text-charcoal-900">{article.title}</h1>
      </div>
      <div className="h-80 bg-beige-200 overflow-hidden border border-beige-300">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
      </div>
      <p className="text-sm text-muted-700 leading-relaxed font-light">{article.content}</p>
    </div>
  );
}