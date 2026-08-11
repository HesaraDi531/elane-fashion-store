import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/products/ProductCard';
import EmptyState from '../components/ui/EmptyState';
import { Trash2, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <EmptyState 
        title="Your wishlist is empty" 
        subtitle="Save your favorite tailored silhouettes to review anytime." 
        actionText="Explore Catalogue" 
        actionLink="/shop" 
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      
      {/* Header */}
      <div className="border-b border-beige-200 pb-6 flex items-baseline justify-between">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-600 font-medium">SAVED PIECES</span>
          <h1 className="text-4xl font-serif text-charcoal-900">Wishlist</h1>
        </div>
        <span className="text-xs text-muted-600 uppercase tracking-widest">
          {wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'} Saved
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <div key={product.id} className="space-y-3 group">
            <ProductCard product={product} />
            
            <div className="flex gap-2 pt-1">
              <button 
                onClick={() => {
                  const color = product.colors?.[0] || 'Default';
                  const size = product.sizes?.[0] || 'M';
                  addToCart(product, color, size, 1);
                }}
                className="flex-1 py-2.5 bg-charcoal-900 text-ivory-50 text-[10px] uppercase tracking-widest font-medium flex items-center justify-center gap-1.5 hover:bg-charcoal-800 transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Move to Bag</span>
              </button>

              <button 
                onClick={() => toggleWishlist(product)}
                className="p-2.5 border border-beige-300 text-muted-600 hover:text-sale-red hover:border-sale-red transition-colors"
                aria-label="Remove from wishlist"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}