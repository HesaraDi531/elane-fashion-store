import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Globe, Mail } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function MobileMenu() {
  const { isMobileMenuOpen, setIsMobileMenuOpen } = useApp();
  const navigate = useNavigate();

  if (!isMobileMenuOpen) return null;

  const handleNav = (path) => {
    setIsMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Dark backdrop */}
      <div 
        className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsMobileMenuOpen(false)} 
      />

      {/* Drawer panel */}
      <div className="relative w-4/5 max-w-sm bg-ivory-50 h-full p-8 flex flex-col justify-between z-10 border-r border-beige-300 shadow-2xl overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-beige-300">
            <span className="font-serif text-2xl tracking-widest text-charcoal-900">ÉLANE</span>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1 text-charcoal-900 hover:text-muted-600"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 mt-8 text-xs font-medium uppercase tracking-[0.25em] text-charcoal-900">
            <button onClick={() => handleNav('/shop?category=new')} className="text-left hover:text-bronze-500 transition-colors">
              NEW IN
            </button>
            <button onClick={() => handleNav('/women')} className="text-left hover:text-bronze-500 transition-colors">
              WOMEN
            </button>
            <button onClick={() => handleNav('/men')} className="text-left hover:text-bronze-500 transition-colors">
              MEN
            </button>
            <button onClick={() => handleNav('/shop')} className="text-left hover:text-bronze-500 transition-colors">
              COLLECTIONS
            </button>
            <button onClick={() => handleNav('/sale')} className="text-left text-sale-red hover:opacity-80 transition-opacity">
              SALE
            </button>
            <button onClick={() => handleNav('/journal')} className="text-left hover:text-bronze-500 transition-colors">
              JOURNAL
            </button>
            <button onClick={() => handleNav('/about')} className="text-left hover:text-bronze-500 transition-colors">
              ABOUT
            </button>
          </nav>
        </div>

        <div className="pt-8 border-t border-beige-300 space-y-6">
          <div className="flex items-center justify-between text-xs text-muted-600 font-medium uppercase tracking-widest">
            <button onClick={() => handleNav('/account')} className="hover:text-charcoal-900">Account</button>
            <button onClick={() => handleNav('/wishlist')} className="hover:text-charcoal-900">Wishlist</button>
          </div>

          <div className="flex items-center justify-center gap-4 text-muted-600">
            <Globe className="w-4 h-4" />
            <Mail className="w-4 h-4" />
          </div>

          <p className="text-[10px] text-muted-500 uppercase tracking-widest text-center">
            Modern essentials. Timeless attitude.
          </p>
        </div>
      </div>
    </div>
  );
}