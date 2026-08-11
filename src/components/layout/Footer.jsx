import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-ivory-50 pt-20 pb-12 border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-charcoal-800">
        
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-6">
          <Link to="/" className="font-serif text-3xl tracking-[0.2em] block text-ivory-50">
            ÉLANE
          </Link>
          <p className="text-xs text-muted-500 leading-relaxed max-w-sm font-light">
            Modern essentials designed with timeless attitude. Crafted for everyday movement, understated elegance, and conscious longevity.
          </p>
          <div className="space-y-2 pt-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-beige-300 block">Stay Connected</span>
            <form onSubmit={(e) => e.preventDefault()} className="flex max-w-sm">
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="bg-charcoal-800 border border-charcoal-700 text-xs px-4 py-2.5 text-ivory-50 focus:outline-none focus:border-bronze-500 flex-1 placeholder:text-muted-500"
              />
              <button type="submit" aria-label="Subscribe" className="bg-ivory-50 text-charcoal-900 px-4 hover:bg-beige-200 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Collection Links */}
        <div className="space-y-4">
          <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-beige-300">Shop</h4>
          <ul className="space-y-2.5 text-xs text-muted-500 font-light">
            <li><Link to="/women" className="hover:text-ivory-50 transition-colors">Women</Link></li>
            <li><Link to="/men" className="hover:text-ivory-50 transition-colors">Men</Link></li>
            <li><Link to="/category/outerwear" className="hover:text-ivory-50 transition-colors">Outerwear</Link></li>
            <li><Link to="/category/knitwear" className="hover:text-ivory-50 transition-colors">Knitwear</Link></li>
            <li><Link to="/accessories" className="hover:text-ivory-50 transition-colors">Accessories</Link></li>
            <li><Link to="/sale" className="hover:text-sale-red transition-colors">Sale</Link></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div className="space-y-4">
          <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-beige-300">Client Care</h4>
          <ul className="space-y-2.5 text-xs text-muted-500 font-light">
            <li><Link to="/account" className="hover:text-ivory-50 transition-colors">Account Dashboard</Link></li>
            <li><a href="#shipping" className="hover:text-ivory-50 transition-colors">Shipping & Returns</a></li>
            <li><a href="#size-guide" className="hover:text-ivory-50 transition-colors">Size Guide</a></li>
            <li><a href="#contact" className="hover:text-ivory-50 transition-colors">Contact Support</a></li>
            <li><a href="#faq" className="hover:text-ivory-50 transition-colors">FAQs</a></li>
          </ul>
        </div>

        {/* Brand Editorial */}
        <div className="space-y-4">
          <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-beige-300">Editorial</h4>
          <ul className="space-y-2.5 text-xs text-muted-500 font-light">
            <li><Link to="/about" className="hover:text-ivory-50 transition-colors">About ÉLANE</Link></li>
            <li><Link to="/journal" className="hover:text-ivory-50 transition-colors">Brand Journal</Link></li>
            <li><a href="#sustainability" className="hover:text-ivory-50 transition-colors">Sustainability</a></li>
            <li><a href="#careers" className="hover:text-ivory-50 transition-colors">Careers</a></li>
          </ul>
        </div>

      </div>

      {/* Copyright & Legal */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-muted-500 font-light space-y-4 sm:space-y-0">
        <p>© 2026 ÉLANE. Designed for modern expression.</p>
        <div className="flex gap-6 uppercase tracking-widest text-[10px]">
          <a href="#privacy" className="hover:text-ivory-50 transition-colors">Privacy Policy</a>
          <a href="#terms" className="hover:text-ivory-50 transition-colors">Terms of Service</a>
          <a href="#accessibility" className="hover:text-ivory-50 transition-colors">Accessibility</a>
        </div>
      </div>
    </footer>
  );
}