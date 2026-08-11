import React from 'react';
import { X, RotateCcw } from 'lucide-react';

export default function ProductFilters({ 
  filters = {}, 
  setFilters = () => {}, 
  resetFilters = () => {}, 
  totalResults = 0,
  isMobile = false,
  onCloseMobile = () => {}
}) {
  const categories = ['All', 'Outerwear', 'Shirts', 'Trousers', 'Knitwear', 'Denim', 'Bags', 'Dresses', 'Shoes', 'Accessories'];
  const genders = ['All', 'Women', 'Men'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'];
  const colors = [
    { name: 'Black', hex: '#1A1A1A' },
    { name: 'Charcoal', hex: '#3D3A36' },
    { name: 'Camel', hex: '#C19A6B' },
    { name: 'Cream', hex: '#F5F5DC' },
    { name: 'Navy', hex: '#000080' },
    { name: 'Stone', hex: '#D3D3D3' },
    { name: 'Olive', hex: '#556B2F' },
    { name: 'Off-White', hex: '#FAF9F6' }
  ];
  const collections = ['All', 'Autumn Winter 2026', 'Core Essentials', 'Tailored Series', 'Accessories'];

  const handleGenderChange = (gender) => {
    setFilters({ ...filters, gender });
  };

  const handleCategoryChange = (category) => {
    setFilters({ ...filters, category });
  };

  const handleCollectionChange = (collection) => {
    setFilters({ ...filters, collection });
  };

  const handleSizeToggle = (size) => {
    const currentSizes = filters.sizes || [];
    const newSizes = currentSizes.includes(size)
      ? currentSizes.filter((s) => s !== size)
      : [...currentSizes, size];
    setFilters({ ...filters, sizes: newSizes });
  };

  const handleColorToggle = (colorName) => {
    const currentColors = filters.colors || [];
    const newColors = currentColors.includes(colorName)
      ? currentColors.filter((c) => c !== colorName)
      : [...currentColors, colorName];
    setFilters({ ...filters, colors: newColors });
  };

  const handleMaxPriceChange = (e) => {
    setFilters({ ...filters, maxPrice: Number(e.target.value) });
  };

  const filterContent = (
    <div className="space-y-8 text-xs text-charcoal-900 font-sans">
      
      {/* Header / Active Count */}
      <div className="flex items-center justify-between pb-4 border-b border-beige-200">
        <span className="font-serif text-base text-charcoal-900">Filters</span>
        <button 
          onClick={resetFilters}
          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-muted-600 hover:text-charcoal-900 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset All</span>
        </button>
      </div>

      {/* Gender Selection */}
      <div className="space-y-3">
        <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal-900">Gender</h3>
        <div className="flex flex-wrap gap-2">
          {genders.map((g) => (
            <button
              key={g}
              onClick={() => handleGenderChange(g)}
              className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border transition-colors ${
                (filters.gender || 'All') === g
                  ? 'bg-charcoal-900 text-ivory-50 border-charcoal-900'
                  : 'bg-ivory-50 text-charcoal-900 border-beige-300 hover:border-charcoal-900'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Category Selection */}
      <div className="space-y-3">
        <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal-900">Category</h3>
        <div className="space-y-1.5 text-muted-700">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`block w-full text-left py-1 text-xs tracking-wide transition-colors ${
                (filters.category || 'All') === cat
                  ? 'font-medium text-charcoal-900 pl-2 border-l-2 border-charcoal-900'
                  : 'hover:text-charcoal-900 hover:pl-1'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Collection Selection */}
      <div className="space-y-3">
        <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal-900">Collection</h3>
        <div className="space-y-1.5 text-muted-700">
          {collections.map((col) => (
            <button
              key={col}
              onClick={() => handleCollectionChange(col)}
              className={`block w-full text-left py-1 text-xs tracking-wide transition-colors ${
                (filters.collection || 'All') === col
                  ? 'font-medium text-charcoal-900 pl-2 border-l-2 border-charcoal-900'
                  : 'hover:text-charcoal-900 hover:pl-1'
              }`}
            >
              {col}
            </button>
          ))}
        </div>
      </div>

      {/* Size Selector */}
      <div className="space-y-3">
        <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal-900">Size</h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => {
            const isSelected = (filters.sizes || []).includes(s);
            return (
              <button
                key={s}
                onClick={() => handleSizeToggle(s)}
                className={`px-3 py-1.5 text-[10px] border transition-colors ${
                  isSelected
                    ? 'bg-charcoal-900 text-ivory-50 border-charcoal-900 font-medium'
                    : 'bg-ivory-50 text-charcoal-900 border-beige-300 hover:border-charcoal-900'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Swatch Selector */}
      <div className="space-y-3">
        <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal-900">Color</h3>
        <div className="grid grid-cols-4 gap-2">
          {colors.map((c) => {
            const isSelected = (filters.colors || []).includes(c.name);
            return (
              <button
                key={c.name}
                onClick={() => handleColorToggle(c.name)}
                title={c.name}
                className={`flex items-center gap-1.5 p-1.5 border text-[10px] transition-all ${
                  isSelected ? 'border-charcoal-900 font-medium bg-ivory-100' : 'border-beige-200 hover:border-beige-300'
                }`}
              >
                <span 
                  className="w-3 h-3 rounded-full border border-beige-300 flex-shrink-0" 
                  style={{ backgroundColor: c.hex }}
                />
                <span className="truncate text-[9px] text-muted-700">{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3 pt-2">
        <div className="flex justify-between items-center">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal-900">Max Price</h3>
          <span className="text-xs font-serif text-charcoal-900">${filters.maxPrice || 500}</span>
        </div>
        <input 
          type="range"
          min="50"
          max="500"
          step="10"
          value={filters.maxPrice || 500}
          onChange={handleMaxPriceChange}
          className="w-full accent-charcoal-900 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-muted-500">
          <span>$50</span>
          <span>$500</span>
        </div>
      </div>

      {/* Sale Only Switch */}
      <div className="pt-2 border-t border-beige-200 flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal-900">Sale Items Only</span>
        <input 
          type="checkbox"
          checked={!!filters.saleOnly}
          onChange={(e) => setFilters({ ...filters, saleOnly: e.target.checked })}
          className="w-4 h-4 accent-charcoal-900 cursor-pointer"
        />
      </div>

    </div>
  );

  if (isMobile) {
    return (
      <div className="fixed inset-0 z-50 flex justify-end">
        <div className="fixed inset-0 bg-charcoal-900/50 backdrop-blur-xs" onClick={onCloseMobile} />
        <div className="relative w-full max-w-xs bg-ivory-50 h-full p-6 z-10 shadow-2xl overflow-y-auto">
          <div className="flex items-center justify-between pb-4 border-b border-beige-200 mb-6">
            <span className="font-serif text-lg tracking-widest text-charcoal-900">FILTERS</span>
            <button onClick={onCloseMobile} className="p-1 text-charcoal-900">
              <X className="w-5 h-5" />
            </button>
          </div>
          {filterContent}
          <div className="mt-8 pt-4 border-t border-beige-200">
            <button 
              onClick={onCloseMobile} 
              className="w-full py-3 bg-charcoal-900 text-ivory-50 text-xs uppercase tracking-widest font-medium"
            >
              Apply Filters ({totalResults})
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <aside className="w-64 flex-shrink-0 pr-8 hidden md:block border-r border-beige-200">
      {filterContent}
    </aside>
  );
}