import React from 'react';
import ProductGrid from '../components/products/ProductGrid';
import { products } from '../data/products';

export default function Sale() {
  const saleProducts = products.filter((p) => p.sale);
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <div className="border-b border-[#E8E5DD] pb-6">
        <h1 className="text-4xl font-serif text-[#A83232]">Seasonal Sale</h1>
        <p className="text-xs text-[#8C867A] uppercase tracking-widest mt-1">Archival designs and selected seasonal reductions</p>
      </div>
      <ProductGrid products={saleProducts} />
    </div>
  );
}