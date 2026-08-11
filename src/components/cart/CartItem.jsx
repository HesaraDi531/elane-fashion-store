import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CartItem({ item, onUpdateQty = () => {}, onRemove = () => {} }) {
  if (!item) return null;

  return (
    <div className="flex gap-4 py-6 border-b border-beige-200">
      
      {/* Thumbnail */}
      <Link to={`/product/${item.id}`} className="w-20 h-28 bg-beige-200 flex-shrink-0 overflow-hidden border border-beige-300">
        <img 
          src={item.images?.[0]} 
          alt={item.name} 
          className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500" 
        />
      </Link>

      {/* Meta details */}
      <div className="flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <div className="flex justify-between items-start">
            <h4 className="text-sm font-serif text-charcoal-900">
              <Link to={`/product/${item.id}`} className="hover:underline">{item.name}</Link>
            </h4>
            <button 
              onClick={onRemove} 
              className="text-muted-500 hover:text-sale-red transition-colors p-1"
              aria-label="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[10px] uppercase tracking-widest text-muted-500">
            Color: <span className="text-charcoal-900 font-medium">{item.color}</span> | Size: <span className="text-charcoal-900 font-medium">{item.size}</span>
          </p>

          <p className="text-xs font-medium text-charcoal-900 pt-1">
            {formatCurrency(item.price)}
          </p>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3 pt-2">
          <div className="inline-flex items-center border border-beige-300 bg-ivory-50 text-xs text-charcoal-900">
            <button 
              onClick={() => onUpdateQty(-1)} 
              className="p-1.5 hover:bg-beige-200 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="px-3 font-medium text-[11px]">{item.quantity}</span>
            <button 
              onClick={() => onUpdateQty(1)} 
              className="p-1.5 hover:bg-beige-200 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <span className="text-[11px] text-muted-500">
            Subtotal: <strong className="text-charcoal-900">{formatCurrency(item.price * item.quantity)}</strong>
          </span>
        </div>
      </div>

    </div>
  );
}