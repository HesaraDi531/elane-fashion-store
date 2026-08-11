import React from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';
import { formatCurrency } from '../../utils/formatCurrency';

export default function MiniCart() {
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, cartSubtotal, cartCount } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-charcoal-900/50 backdrop-blur-xs transition-opacity" 
        onClick={() => setIsCartOpen(false)} 
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-ivory-50 h-full p-6 flex flex-col justify-between z-10 shadow-2xl border-l border-beige-300">
        
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-4 border-b border-beige-200">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-charcoal-900" />
              <span className="font-serif text-lg tracking-widest text-charcoal-900">SHOPPING BAG</span>
              <span className="text-xs text-muted-500 font-medium">({cartCount})</span>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-1 text-charcoal-900 hover:text-muted-600 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item Scroll List */}
          <div className="divide-y divide-beige-200 max-h-[62vh] overflow-y-auto pr-1">
            {cartItems.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <p className="text-xs text-muted-600 font-light">Your shopping bag is currently empty.</p>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="inline-block text-[11px] uppercase tracking-widest text-charcoal-900 font-medium underline"
                >
                  Explore New Arrivals
                </button>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <CartItem 
                  key={`${item.id}-${item.color}-${item.size}-${idx}`} 
                  item={item} 
                  onUpdateQty={(delta) => updateQuantity(item.id, item.color, item.size, delta)}
                  onRemove={() => removeFromCart(item.id, item.color, item.size)}
                />
              ))
            )}
          </div>
        </div>

        {/* Drawer Footer */}
        {cartItems.length > 0 && (
          <div className="pt-4 border-t border-beige-200 space-y-4">
            <div className="flex justify-between items-baseline text-sm font-serif">
              <span className="text-muted-600">Subtotal</span>
              <span className="text-base font-medium text-charcoal-900">{formatCurrency(cartSubtotal)}</span>
            </div>
            <p className="text-[10px] text-muted-500 uppercase tracking-wider">
              Taxes and shipping calculated during checkout.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <Link 
                to="/cart" 
                onClick={() => setIsCartOpen(false)} 
                className="py-3.5 border border-charcoal-900 text-charcoal-900 text-center text-[11px] uppercase tracking-widest font-medium hover:bg-charcoal-900 hover:text-ivory-50 transition-colors"
              >
                VIEW BAG
              </Link>
              <Link 
                to="/checkout" 
                onClick={() => setIsCartOpen(false)} 
                className="py-3.5 bg-charcoal-900 text-ivory-50 text-center text-[11px] uppercase tracking-widest font-medium hover:bg-charcoal-800 transition-colors"
              >
                CHECKOUT
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}