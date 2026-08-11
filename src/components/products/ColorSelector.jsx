import React from 'react';

export default function ColorSelector({ colors = [], selectedColor = '', onSelectColor = () => {} }) {
  if (!colors.length) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal-900">
          Color: <span className="font-normal text-muted-600 capitalize">{selectedColor}</span>
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {colors.map((color) => {
          const isSelected = selectedColor === color;
          return (
            <button
              key={color}
              type="button"
              onClick={() => onSelectColor(color)}
              className={`px-4 py-2 text-xs uppercase tracking-wider border transition-all duration-200 ${
                isSelected
                  ? 'bg-charcoal-900 text-ivory-50 border-charcoal-900 font-medium'
                  : 'bg-ivory-50 text-charcoal-900 border-beige-300 hover:border-charcoal-900'
              }`}
            >
              {color}
            </button>
          );
        })}
      </div>
    </div>
  );
}