import React, { useState } from 'react';

export default function ProductGallery({ images = [] }) {
  const [activeImage, setActiveImage] = useState(0);

  if (!images || images.length === 0) {
    return <div className="aspect-[3/4] bg-beige-200 border border-beige-300 w-full" />;
  }

  return (
    <div className="space-y-4">
      {/* Main Image Display with Subtle Hover Scale */}
      <div className="relative aspect-[3/4] bg-beige-200 border border-beige-300 overflow-hidden group">
        <img
          src={images[activeImage]}
          alt="Product gallery focus"
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Thumbnail Selector List */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImage(idx)}
              className={`aspect-[3/4] overflow-hidden border bg-beige-200 transition-all ${
                activeImage === idx ? 'border-charcoal-900 ring-1 ring-charcoal-900' : 'border-beige-300 opacity-70 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}