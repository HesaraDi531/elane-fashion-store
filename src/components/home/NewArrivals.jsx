import React from 'react';
import ProductGrid from '../products/ProductGrid';

export default function NewArrivals({ products = [] }) {
  const newProducts = products.filter(p => p.isNew).slice(0, 4);

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-charcoal-900">New Arrivals</h2>
        <p className="text-xs text-muted-600 uppercase tracking-[0.2em]">Fresh silhouettes for the season ahead.</p>
      </div>
      <ProductGrid products={newProducts.length ? newProducts : products.slice(0, 4)} />
    </section>
  );
}