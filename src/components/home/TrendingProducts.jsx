import React from 'react';
import ProductCard from '../products/ProductCard';

export default function TrendingProducts({ products = [] }) {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8 border-b border-beige-200 pb-4">
        <div>
          <h2 className="text-2xl font-serif text-charcoal-900">Trending Now</h2>
          <p className="text-xs text-muted-600 uppercase tracking-widest mt-1">Pieces capturing attention this week</p>
        </div>
      </div>
      <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin">
        {products.slice(0, 8).map((product) => (
          <div key={product.id} className="min-w-[260px] sm:min-w-[280px]">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}