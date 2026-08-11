import React from 'react';

export default function ProductSort({ sortBy = 'featured', setSortBy = () => {} }) {
  return (
    <div className="flex items-center gap-3 text-xs text-charcoal-900">
      <label htmlFor="shop-sort-select" className="uppercase tracking-[0.2em] text-[10px] text-muted-600 font-medium">
        Sort By
      </label>
      <select 
        id="shop-sort-select"
        value={sortBy} 
        onChange={(e) => setSortBy(e.target.value)}
        className="bg-ivory-50 border border-beige-300 py-2 px-3 text-xs text-charcoal-900 focus:outline-none focus:border-charcoal-900 font-sans tracking-wide cursor-pointer"
      >
        <option value="featured">Featured Selection</option>
        <option value="newest">Newest Arrivals</option>
        <option value="price-low">Price: Low to High</option>
        <option value="price-high">Price: High to Low</option>
        <option value="rating">Highest Rated</option>
      </select>
    </div>
  );
}