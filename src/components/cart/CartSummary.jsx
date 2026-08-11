import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CartSummary({ subtotal = 0 }) {
  const shippingThreshold = 100;
  const shippingCost = subtotal >= shippingThreshold || subtotal === 0 ? 0 : 15;
  const total = subtotal + shippingCost;
  const progressToFreeShipping = Math.min(100, (subtotal / shippingThreshold) * 100);

  return (
    <div className="bg-ivory-100 p-6 md:p-8 space-y-6 border border-beige-200 shadow-xs">
      <h3 className="text-sm font-serif text-charcoal-900 uppercase tracking-[0.2em] border-b border-beige-200 pb-4">
        Order Summary
      </h3>

      {/* Free Shipping Progress Indicator */}
      <div className="space-y-2">
        <div className="flex justify-between text-[11px] text-muted-600 font-medium uppercase tracking-wider">
          <span className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-bronze-500" />
            Shipping Progress
          </span>
          <span>
            {subtotal >= shippingThreshold ? 'Free Shipping Earned' : `$${shippingThreshold - subtotal} away from Free Shipping`}
          </span>
        </div>
        <div className="h-1.5 w-full bg-beige-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-charcoal-900 transition-all duration-500"
            style={{ width: `${progressToFreeShipping}%` }}
          />
        </div>
      </div>

      {/* Calculation breakdown */}
      <div className="space-y-3 text-xs text-muted-700 pt-2 border-t border-beige-200">
        <div className="flex justify-between">
          <span>Bag Subtotal</span>
          <span className="font-medium text-charcoal-900">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Standard Shipping</span>
          <span className="font-medium text-charcoal-900">
            {shippingCost === 0 ? 'COMPLIMENTARY' : formatCurrency(shippingCost)}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Estimated Tax</span>
          <span className="text-muted-500 italic">Calculated at checkout</span>
        </div>

        <div className="flex justify-between text-sm font-serif font-medium text-charcoal-900 pt-4 border-t border-beige-200">
          <span>Estimated Total</span>
          <span className="text-base">{formatCurrency(total)}</span>
        </div>
      </div>

      <Link 
        to="/checkout" 
        className="group w-full py-4 bg-charcoal-900 text-ivory-50 text-xs uppercase tracking-[0.2em] font-medium flex items-center justify-center gap-2 hover:bg-charcoal-800 transition-colors shadow-sm"
      >
        <span>PROCEED TO CHECKOUT</span>
        <ArrowRight className="w-4 h-4 text-bronze-400 group-hover:translate-x-1 transition-transform" />
      </Link>

      <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider text-muted-500 pt-2">
        <ShieldCheck className="w-3.5 h-3.5 text-bronze-500" />
        <span>Encrypted 256-bit Secure Checkout</span>
      </div>
    </div>
  );
}