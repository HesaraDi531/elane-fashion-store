import React from 'react';
import ProductGrid from '../components/products/ProductGrid';
import { products } from '../data/products';

export default function Women() {
  const womenProducts = products.filter((p) => p.gender === 'Women');
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <div className="border-b border-[#E8E5DD] pb-6">
        <h1 className="text-4xl font-serif text-[#1A1A1A]">Women's Collection</h1>
        <p className="text-xs text-[#8C867A] uppercase tracking-widest mt-1">Refined outerwear, knits, and structural pieces</p>
      </div>
      <ProductGrid products={womenProducts} />
    </div>
  );
}