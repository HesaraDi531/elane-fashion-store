import React from 'react';
import { Star } from 'lucide-react';

export default function Rating({ rating = 5, reviews = 0 }) {
  return (
    <div className="flex items-center gap-2 text-xs text-muted-600 font-sans">
      <div className="flex text-bronze-500">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-3.5 h-3.5 ${i < Math.floor(rating) ? 'fill-bronze-500 text-bronze-500' : 'text-beige-300'}`} 
          />
        ))}
      </div>
      <span className="font-medium text-charcoal-900">{rating}</span>
      <span className="text-muted-500">({reviews} reviews)</span>
    </div>
  );
}