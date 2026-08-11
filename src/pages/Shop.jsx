import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductGrid from '../components/products/ProductGrid';
import ProductFilters from '../components/products/ProductFilters';
import ProductSort from '../components/products/ProductSort';
import { products } from '../data/products';
import { sortProducts } from '../utils/filterProducts';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const genderParam = searchParams.get('gender');

  const initialFilters = {
    category: categoryParam === 'new' ? 'All' : (categoryParam ? categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1) : 'All'),
    gender: genderParam ? genderParam.charAt(0).toUpperCase() + genderParam.slice(1) : 'All',
    collection: 'All',
    sizes: [],
    colors: [],
    maxPrice: 500,
    saleOnly: false,
    search: '',
  };

  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState('featured');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync state if URL query changes
  useEffect(() => {
    if (categoryParam) {
      setFilters((prev) => ({
        ...prev,
        category: categoryParam === 'new' ? 'All' : categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)
      }));
    }
    if (genderParam) {
      setFilters((prev) => ({
        ...prev,
        gender: genderParam.charAt(0).toUpperCase() + genderParam.slice(1)
      }));
    }
  }, [categoryParam, genderParam]);

  const resetFilters = () => {
    setFilters({
      category: 'All',
      gender: 'All',
      collection: 'All',
      sizes: [],
      colors: [],
      maxPrice: 500,
      saleOnly: false,
      search: '',
    });
    setSortBy('featured');
  };

  // Filter products dynamically
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category Filter
      if (filters.category && filters.category !== 'All') {
        if (p.category.toLowerCase() !== filters.category.toLowerCase()) return false;
      }
      // Gender Filter
      if (filters.gender && filters.gender !== 'All') {
        if (p.gender.toLowerCase() !== filters.gender.toLowerCase()) return false;
      }
      // Collection Filter
      if (filters.collection && filters.collection !== 'All') {
        if (p.collection.toLowerCase() !== filters.collection.toLowerCase()) return false;
      }
      // Size Filter
      if (filters.sizes && filters.sizes.length > 0) {
        const hasSize = p.sizes?.some((s) => filters.sizes.includes(s));
        if (!hasSize) return false;
      }
      // Color Filter
      if (filters.colors && filters.colors.length > 0) {
        const hasColor = p.colors?.some((c) => filters.colors.includes(c));
        if (!hasColor) return false;
      }
      // Max Price Filter
      if (filters.maxPrice && p.price > filters.maxPrice) return false;
      // Sale Only Filter
      if (filters.saleOnly && !p.sale) return false;

      return true;
    });
  }, [filters]);

  // Sort filtered items
  const sortedProducts = useMemo(() => {
    return sortProducts(filteredProducts, sortBy);
  }, [filteredProducts, sortBy]);

  // Count active filter tags
  const activeTagCount = (filters.category !== 'All' ? 1 : 0) +
    (filters.gender !== 'All' ? 1 : 0) +
    (filters.collection !== 'All' ? 1 : 0) +
    filters.sizes.length +
    filters.colors.length +
    (filters.maxPrice < 500 ? 1 : 0) +
    (filters.saleOnly ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      
      {/* Editorial Header */}
      <div className="border-b border-beige-200 pb-8 space-y-3 text-center md:text-left">
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-600 font-medium">ÉLANE CATALOGUE</span>
        <h1 className="text-4xl md:text-5xl font-serif text-charcoal-900">All Collections</h1>
        <p className="text-xs text-muted-600 uppercase tracking-[0.2em] font-light max-w-xl">
          Refined silhouettes, elevated essentials, and timeless luxury tailored for modern expression.
        </p>
      </div>

      {/* Control Toolbar (Mobile Filter Button, Active Tag Pills, Sort) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-beige-200">
        
        {/* Left: Mobile Filter Trigger & Results Counter */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMobileFiltersOpen(true)}
            className="md:hidden inline-flex items-center gap-2 px-4 py-2.5 bg-charcoal-900 text-ivory-50 text-xs uppercase tracking-widest font-medium"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-bronze-400" />
            <span>Filters {activeTagCount > 0 && `(${activeTagCount})`}</span>
          </button>

          <span className="text-xs text-muted-600 uppercase tracking-widest">
            Showing <strong className="text-charcoal-900 font-medium">{sortedProducts.length}</strong> {sortedProducts.length === 1 ? 'Piece' : 'Pieces'}
          </span>
        </div>

        {/* Right: Sort Selector */}
        <ProductSort sortBy={sortBy} setSortBy={setSortBy} />
      </div>

      {/* Active Filter Pills Bar */}
      {activeTagCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1 pb-3">
          <span className="text-[10px] uppercase tracking-widest text-muted-500 mr-2">Active Filters:</span>
          
          {filters.category !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-ivory-100 border border-beige-300 text-[10px] uppercase tracking-wider text-charcoal-900">
              {filters.category}
              <button onClick={() => setFilters({ ...filters, category: 'All' })}><X className="w-3 h-3 text-muted-500 hover:text-charcoal-900" /></button>
            </span>
          )}

          {filters.gender !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-ivory-100 border border-beige-300 text-[10px] uppercase tracking-wider text-charcoal-900">
              {filters.gender}
              <button onClick={() => setFilters({ ...filters, gender: 'All' })}><X className="w-3 h-3 text-muted-500 hover:text-charcoal-900" /></button>
            </span>
          )}

          {filters.collection !== 'All' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-ivory-100 border border-beige-300 text-[10px] uppercase tracking-wider text-charcoal-900">
              {filters.collection}
              <button onClick={() => setFilters({ ...filters, collection: 'All' })}><X className="w-3 h-3 text-muted-500 hover:text-charcoal-900" /></button>
            </span>
          )}

          {filters.sizes.map((s) => (
            <span key={s} className="inline-flex items-center gap-1.5 px-3 py-1 bg-ivory-100 border border-beige-300 text-[10px] uppercase tracking-wider text-charcoal-900">
              Size: {s}
              <button onClick={() => setFilters({ ...filters, sizes: filters.sizes.filter(sz => sz !== s) })}><X className="w-3 h-3 text-muted-500 hover:text-charcoal-900" /></button>
            </span>
          ))}

          {filters.colors.map((c) => (
            <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1 bg-ivory-100 border border-beige-300 text-[10px] uppercase tracking-wider text-charcoal-900">
              Color: {c}
              <button onClick={() => setFilters({ ...filters, colors: filters.colors.filter(cl => cl !== c) })}><X className="w-3 h-3 text-muted-500 hover:text-charcoal-900" /></button>
            </span>
          ))}

          {filters.maxPrice < 500 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-ivory-100 border border-beige-300 text-[10px] uppercase tracking-wider text-charcoal-900">
              Under ${filters.maxPrice}
              <button onClick={() => setFilters({ ...filters, maxPrice: 500 })}><X className="w-3 h-3 text-muted-500 hover:text-charcoal-900" /></button>
            </span>
          )}

          {filters.saleOnly && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sale-red text-ivory-50 text-[10px] uppercase tracking-wider font-medium">
              Sale Only
              <button onClick={() => setFilters({ ...filters, saleOnly: false })}><X className="w-3 h-3 text-ivory-50 hover:opacity-80" /></button>
            </span>
          )}

          <button 
            onClick={resetFilters} 
            className="text-[10px] uppercase tracking-widest text-muted-600 underline hover:text-charcoal-900 ml-2"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Grid & Desktop Sidebar Layout */}
      <div className="flex gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <ProductFilters 
          filters={filters} 
          setFilters={setFilters} 
          resetFilters={resetFilters} 
          totalResults={sortedProducts.length} 
        />

        {/* Mobile Filter Drawer */}
        {isMobileFiltersOpen && (
          <ProductFilters 
            filters={filters} 
            setFilters={setFilters} 
            resetFilters={resetFilters} 
            totalResults={sortedProducts.length} 
            isMobile={true} 
            onCloseMobile={() => setIsMobileFiltersOpen(false)} 
          />
        )}

        {/* Product Grid Output */}
        <div className="flex-1">
          <ProductGrid products={sortedProducts} />
        </div>
      </div>

    </div>
  );
}