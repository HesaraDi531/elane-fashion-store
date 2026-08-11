import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';

export default function ProductCard({ product }) {
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  if (!product) return null;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultColor = product.colors?.[0] || 'Default';
    const defaultSize = product.sizes?.[0] || 'M';
    addToCart(product, defaultColor, defaultSize, 1);
  };

  const discountPercent = product.sale && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div 
      className="group relative flex flex-col space-y-3 transition-transform duration-300 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full bg-ivory-100 overflow-hidden border border-beige-200">
        
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
          {product.sale && (
            <span className="bg-sale-red text-ivory-50 text-[9px] uppercase tracking-widest px-2 py-0.5 font-medium">
              -{discountPercent}%
            </span>
          )}
          {product.isNew && !product.sale && (
            <span className="bg-charcoal-900 text-ivory-50 text-[9px] uppercase tracking-widest px-2 py-0.5 font-medium">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label="Wishlist"
          className="absolute top-3 right-3 z-10 p-2 bg-ivory-50/90 backdrop-blur-xs rounded-full text-charcoal-900 hover:bg-ivory-50 transition-colors shadow-xs"
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted(product.id) ? 'fill-charcoal-900 text-charcoal-900' : 'text-charcoal-900'}`} />
        </button>

        {/* Product Image Link with Hover Transition */}
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img 
            src={isHovered && product.images?.[1] ? product.images[1] : product.images?.[0]} 
            alt={product.name} 
            className="w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105" 
          />
        </Link>

        {/* Quick Add Overlay */}
        <div className="absolute bottom-0 inset-x-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-charcoal-900/40 to-transparent">
          <button 
            onClick={handleQuickAdd}
            className="w-full py-2.5 bg-ivory-50 text-charcoal-900 text-[10px] uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-1.5 hover:bg-charcoal-900 hover:text-ivory-50 transition-colors duration-300 shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>QUICK ADD</span>
          </button>
        </div>

      </div>

      {/* Details */}
      <div className="space-y-1 text-left pt-1">
        <div className="flex justify-between items-baseline">
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted-500 font-medium">{product.category}</span>
          <span className="text-[10px] text-muted-500">{product.gender}</span>
        </div>

        <h3 className="text-xs font-serif text-charcoal-900 truncate">
          <Link to={`/product/${product.id}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>

        <div className="flex items-center gap-2 text-xs font-medium">
          <span className="text-charcoal-900">{formatCurrency(product.price)}</span>
          {product.sale && (
            <span className="text-muted-500 line-through text-[11px] font-normal">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Color Dots */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1">
            {product.colors.map((c) => (
              <span 
                key={c} 
                title={c}
                className="w-2 h-2 rounded-full border border-beige-300 bg-charcoal-700 inline-block" 
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}