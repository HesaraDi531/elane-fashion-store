import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import EmptyState from '../components/ui/EmptyState';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartSubtotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <EmptyState 
        title="Your shopping bag is empty" 
        subtitle="Explore our minimalist collections and signature essentials." 
        actionText="Shop New Arrivals" 
        actionLink="/shop" 
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      
      {/* Header */}
      <div className="border-b border-beige-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-600 font-medium">YOUR SELECTION</span>
          <h1 className="text-4xl font-serif text-charcoal-900">Shopping Bag</h1>
        </div>

        <Link to="/shop" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-600 hover:text-charcoal-900 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Continue Shopping</span>
        </Link>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Cart Item Column (7 cols) */}
        <div className="lg:col-span-7 divide-y divide-beige-200">
          {cartItems.map((item, idx) => (
            <CartItem 
              key={`${item.id}-${item.color}-${item.size}-${idx}`}
              item={item}
              onUpdateQty={(delta) => updateQuantity(item.id, item.color, item.size, delta)}
              onRemove={() => removeFromCart(item.id, item.color, item.size)}
            />
          ))}
        </div>

        {/* Order Summary Column (5 cols) */}
        <div className="lg:col-span-5">
          <CartSummary subtotal={cartSubtotal} />
        </div>

      </div>

    </div>
  );
}