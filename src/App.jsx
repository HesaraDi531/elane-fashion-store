import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

import AnnouncementBar from './components/layout/AnnouncementBar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import MobileMenu from './components/layout/MobileMenu';
import SearchOverlay from './components/ui/SearchOverlay';
import MiniCart from './components/cart/MiniCart';

import Home from './pages/Home';
import Shop from './pages/Shop';
import Women from './pages/Women';
import Men from './pages/Men';
import Category from './pages/Category';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import About from './pages/About';
import Journal from './pages/Journal';
import Article from './pages/Article';
import Sale from './pages/Sale';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <AppProvider>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <div className="min-h-screen flex flex-col bg-ivory-50 text-charcoal-900 selection:bg-charcoal-900 selection:text-ivory-50">
              <AnnouncementBar />
              <Navbar />
              <SearchOverlay />
              <MobileMenu />
              <MiniCart />
              
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/women" element={<Women />} />
                  <Route path="/men" element={<Men />} />
                  <Route path="/category/:category" element={<Category />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/account" element={<Account />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/journal" element={<Journal />} />
                  <Route path="/journal/:slug" element={<Article />} />
                  <Route path="/sale" element={<Sale />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>

              <Footer />
            </div>
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </AppProvider>
  );
}