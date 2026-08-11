import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { products } from '../../data/products';
import { formatCurrency } from '../../utils/formatCurrency';

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const popularSearches = ['Wool Coat', 'Linen Shirt', 'Tailored Trousers', 'Knitwear', 'Blazer'];

  const searchResults = query.trim()
    ? products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.gender.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 4)
    : [];

  const handleSelectProduct = (id) => {
    setIsSearchOpen(false);
    setQuery('');
    navigate(`/product/${id}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-ivory-50/98 backdrop-blur-md flex flex-col p-6 md:p-12 transition-all duration-300">
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between pb-8 border-b border-beige-300">
        <span className="font-serif text-xl tracking-widest text-charcoal-900">ÉLANE</span>
        <button 
          onClick={() => setIsSearchOpen(false)}
          className="p-2 text-charcoal-900 hover:text-muted-600 transition-colors"
          aria-label="Close search"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="max-w-4xl mx-auto w-full mt-10">
        <div className="relative border-b-2 border-charcoal-900 pb-4 flex items-center">
          <Search className="w-6 h-6 text-muted-500 mr-4" />
          <input 
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by collection, garment, or keyword..."
            className="w-full bg-transparent text-xl md:text-3xl font-serif text-charcoal-900 placeholder:text-muted-500 focus:outline-none"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-xs uppercase tracking-widest text-muted-600 hover:text-charcoal-900">
              Clear
            </button>
          )}
        </div>

        {/* Dynamic Results vs Popular Searches */}
        {query.trim() === '' ? (
          <div className="mt-12 space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-500">Popular Searches</p>
            <div className="flex flex-wrap gap-3">
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setQuery(term)}
                  className="px-4 py-2 border border-beige-300 bg-ivory-100 text-xs uppercase tracking-widest text-charcoal-900 hover:border-charcoal-900 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-500">
              {searchResults.length} {searchResults.length === 1 ? 'Result' : 'Results'} Found
            </p>
            
            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {searchResults.map((p) => (
                  <div 
                    key={p.id}
                    onClick={() => handleSelectProduct(p.id)}
                    className="cursor-pointer group space-y-2 bg-ivory-100 p-3 border border-beige-200 hover:border-charcoal-900 transition-colors"
                  >
                    <div className="h-48 overflow-hidden bg-beige-200">
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-muted-500">{p.category}</p>
                    <h4 className="text-xs font-serif text-charcoal-900 group-hover:underline truncate">{p.name}</h4>
                    <p className="text-xs font-medium text-charcoal-900">{formatCurrency(p.price)}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm font-serif text-muted-600">No items match "{query}". Try checking spelling or using general terms.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}