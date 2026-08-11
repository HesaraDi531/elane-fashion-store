import React from 'react';
import ProductGrid from '../products/ProductGrid';

export default function Bestsellers({ products = [] }) {
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 8);
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-3xl md:text-4xl font-serif text-charcoal-900">Signature Pieces</h2>
        <p className="text-xs text-muted-600 uppercase tracking-[0.2em]">Our most sought-after tailored essentials.</p>
      </div>
      <ProductGrid products={bestsellers.length ? bestsellers : products.slice(0, 8)} />
    </section>
  );
}