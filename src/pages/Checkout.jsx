import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, ArrowLeft, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';

export default function Checkout() {
  const { cartItems, cartSubtotal, clearCart } = useCart();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    country: 'United States',
    postalCode: '',
    paymentMethod: 'card'
  });

  const shippingCost = cartSubtotal > 100 ? 0 : 15;
  const grandTotal = cartSubtotal + shippingCost;

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center space-y-6">
        <div className="w-16 h-16 bg-ivory-100 border border-beige-300 rounded-full flex items-center justify-center mx-auto text-bronze-500">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-600 font-medium">ORDER CONFIRMED</span>
          <h1 className="text-4xl font-serif text-charcoal-900">Thank you for your order.</h1>
          <p className="text-xs text-muted-600 font-light max-w-md mx-auto pt-1 leading-relaxed">
            Your demo order #ELN-2026-8942 has been placed successfully. A confirmation summary has been logged for this session.
          </p>
        </div>

        <div className="p-4 bg-ivory-100 border border-beige-300 text-[11px] uppercase tracking-widest text-charcoal-900 font-medium">
          Demo Checkout — No real payment was processed
        </div>

        <div className="pt-4">
          <Link 
            to="/" 
            className="inline-block px-8 py-4 bg-charcoal-900 text-ivory-50 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal-800 transition-colors"
          >
            RETURN TO HOMEPAGE
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center space-y-4">
        <h2 className="text-2xl font-serif text-charcoal-900">No items in checkout</h2>
        <p className="text-xs text-muted-600">Please add items to your shopping bag before proceeding to checkout.</p>
        <Link to="/shop" className="inline-block px-8 py-3.5 bg-charcoal-900 text-ivory-50 text-xs uppercase tracking-widest">
          RETURN TO SHOP
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      
      {/* Disclaimer Banner */}
      <div className="bg-charcoal-900 text-ivory-50 text-[11px] font-medium uppercase tracking-[0.2em] py-3 px-4 text-center">
        Demo Checkout Mode — No real credit card or payment processing required
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Form Inputs (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="flex items-center justify-between border-b border-beige-200 pb-4">
            <h1 className="text-3xl font-serif text-charcoal-900">Checkout</h1>
            <Link to="/cart" className="text-xs uppercase tracking-widest text-muted-600 hover:text-charcoal-900 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Bag</span>
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal-900">01. Contact Details</h3>
              <input 
                type="email" 
                placeholder="Email Address" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-ivory-50 border border-beige-300 text-xs text-charcoal-900 focus:outline-none focus:border-charcoal-900"
              />
            </div>

            {/* Shipping Address */}
            <div className="space-y-4">
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal-900">02. Shipping Address</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="First Name" 
                  required 
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-4 py-3 bg-ivory-50 border border-beige-300 text-xs text-charcoal-900 focus:outline-none focus:border-charcoal-900"
                />
                <input 
                  type="text" 
                  placeholder="Last Name" 
                  required 
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-4 py-3 bg-ivory-50 border border-beige-300 text-xs text-charcoal-900 focus:outline-none focus:border-charcoal-900"
                />
              </div>

              <input 
                type="text" 
                placeholder="Street Address" 
                required 
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-3 bg-ivory-50 border border-beige-300 text-xs text-charcoal-900 focus:outline-none focus:border-charcoal-900"
              />

              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="City" 
                  required 
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 bg-ivory-50 border border-beige-300 text-xs text-charcoal-900 focus:outline-none focus:border-charcoal-900"
                />
                <input 
                  type="text" 
                  placeholder="Postal Code" 
                  required 
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="w-full px-4 py-3 bg-ivory-50 border border-beige-300 text-xs text-charcoal-900 focus:outline-none focus:border-charcoal-900"
                />
              </div>
            </div>

            {/* Payment Section */}
            <div className="space-y-4 pt-4 border-t border-beige-200">
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal-900 flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-bronze-500" />
                <span>03. Payment Method</span>
              </h3>

              <div className="p-4 bg-ivory-100 border border-beige-300 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer text-xs font-medium text-charcoal-900">
                  <input type="radio" name="payment" defaultChecked className="accent-charcoal-900" />
                  <span>Demo Card Payment (Test Mode)</span>
                </label>
                <p className="text-[11px] text-muted-600 leading-relaxed font-light pl-6">
                  Clicking place order will simulate a successful transaction without charging any card.
                </p>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full py-4 bg-charcoal-900 text-ivory-50 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal-800 transition-colors shadow-sm"
            >
              PLACE DEMO ORDER ({formatCurrency(grandTotal)})
            </button>

          </form>

        </div>

        {/* Right Column: Mini Summary Sidebar (5 cols) */}
        <div className="lg:col-span-5 bg-ivory-100 p-6 md:p-8 border border-beige-200 space-y-6">
          <h3 className="text-sm font-serif text-charcoal-900 uppercase tracking-widest border-b border-beige-200 pb-3">
            Order Items ({cartItems.length})
          </h3>

          <div className="divide-y divide-beige-200 max-h-80 overflow-y-auto pr-1">
            {cartItems.map((item, idx) => (
              <div key={idx} className="py-3 flex gap-4 items-center">
                <img src={item.images?.[0]} alt={item.name} className="w-12 h-16 object-cover bg-beige-200" />
                <div className="flex-1 text-xs">
                  <h4 className="font-serif text-charcoal-900">{item.name}</h4>
                  <p className="text-[10px] text-muted-500">{item.color} / {item.size} x {item.quantity}</p>
                </div>
                <span className="text-xs font-medium text-charcoal-900">{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs text-muted-700 pt-4 border-t border-beige-200">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-charcoal-900">{formatCurrency(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="font-medium text-charcoal-900">{shippingCost === 0 ? 'FREE' : formatCurrency(shippingCost)}</span>
            </div>
            <div className="flex justify-between text-sm font-serif font-medium text-charcoal-900 pt-3 border-t border-beige-200">
              <span>Total Due</span>
              <span className="text-base">{formatCurrency(grandTotal)}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}