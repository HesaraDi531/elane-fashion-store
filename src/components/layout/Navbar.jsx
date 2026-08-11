import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useApp } from '../../context/AppContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const { wishlist } = useWishlist();
  const { setIsSearchOpen, setIsMobileMenuOpen } = useApp();
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled || !isHomePage
          ? 'bg-ivory-50/95 backdrop-blur-md border-b border-beige-200 shadow-xs text-charcoal-900'
          : 'bg-transparent text-charcoal-900 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Mobile Hamburger */}
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-2 text-charcoal-900 hover:text-muted-600 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Brand Logo */}
        <Link 
          to="/" 
          className="text-2xl md:text-3xl font-serif tracking-[0.2em] font-normal text-charcoal-900 hover:opacity-80 transition-opacity"
        >
          ÉLANE
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-medium uppercase tracking-[0.2em] text-charcoal-900">
          <Link to="/shop?category=new" className="hover:text-bronze-500 transition-colors">NEW IN</Link>
          <Link to="/women" className="hover:text-bronze-500 transition-colors">WOMEN</Link>
          <Link to="/men" className="hover:text-bronze-500 transition-colors">MEN</Link>
          <Link to="/shop" className="hover:text-bronze-500 transition-colors">COLLECTIONS</Link>
          <Link to="/sale" className="text-sale-red hover:opacity-80 transition-opacity">SALE</Link>
          <Link to="/journal" className="hover:text-bronze-500 transition-colors">JOURNAL</Link>
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-5 text-charcoal-900">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-1 hover:text-bronze-500 transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          <Link 
            to="/account" 
            className="hidden sm:block p-1 hover:text-bronze-500 transition-colors"
            aria-label="Account"
          >
            <User className="w-4 h-4" />
          </Link>

          <Link 
            to="/wishlist" 
            className="hidden sm:block p-1 hover:text-bronze-500 transition-colors relative"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-bronze-500 text-ivory-50 text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button 
            onClick={() => setIsCartOpen(true)}
            className="p-1 hover:text-bronze-500 transition-colors relative"
            aria-label="Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-charcoal-900 text-ivory-50 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}