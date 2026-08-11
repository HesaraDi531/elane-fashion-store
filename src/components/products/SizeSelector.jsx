import React from 'react';

export default function SizeSelector({ sizes = [], selectedSize = '', onSelectSize = () => {} }) {
  if (!sizes.length) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal-900">
          Size: <span className="font-normal text-muted-600">{selectedSize || 'Select Size'}</span>
        </span>
        <a href="#size-guide" className="text-[10px] uppercase tracking-widest text-muted-600 hover:text-charcoal-900 underline">
          Size Guide
        </a>
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const isSelected = selectedSize === size;
          return (
            <button
              key={size}
              type="button"
              onClick={() => onSelectSize(size)}
              className={`min-w-[48px] px-3 py-2.5 text-xs uppercase tracking-wider border transition-all duration-200 ${
                isSelected
                  ? 'bg-charcoal-900 text-ivory-50 border-charcoal-900 font-medium shadow-xs'
                  : 'bg-ivory-50 text-charcoal-900 border-beige-300 hover:border-charcoal-900'
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}