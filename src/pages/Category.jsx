import React from 'react';
import { useParams } from 'react-router-dom';
import ProductGrid from '../components/products/ProductGrid';
import { products } from '../data/products';

export default function Category() {
  const { category } = useParams();
  const filtered = products.filter(
    (p) => p.category.toLowerCase() === category?.toLowerCase()
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <div className="border-b border-[#E8E5DD] pb-6">
        <h1 className="text-4xl font-serif text-[#1A1A1A] capitalize">{category}</h1>
        <p className="text-xs text-[#8C867A] uppercase tracking-widest mt-1">Selected pieces for {category}</p>
      </div>
      <ProductGrid products={filtered.length ? filtered : products} />
    </div>
  );
}