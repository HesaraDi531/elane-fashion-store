import React from 'react';
import ProductGrid from '../components/products/ProductGrid';
import { products } from '../data/products';

export default function Men() {
  const menProducts = products.filter((p) => p.gender === 'Men');
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <div className="border-b border-[#E8E5DD] pb-6">
        <h1 className="text-4xl font-serif text-[#1A1A1A]">Men's Collection</h1>
        <p className="text-xs text-[#8C867A] uppercase tracking-widest mt-1">Minimalist tailoring and modern layering</p>
      </div>
      <ProductGrid products={menProducts} />
    </div>
  );
}