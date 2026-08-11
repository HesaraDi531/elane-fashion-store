import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShieldCheck, Truck, RefreshCw, ChevronDown } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductGallery from '../components/products/ProductGallery';
import SizeSelector from '../components/products/SizeSelector';
import ColorSelector from '../components/products/ColorSelector';
import Rating from '../components/products/Rating';
import ProductCard from '../components/products/ProductCard';
import { formatCurrency } from '../utils/formatCurrency';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id)) || products[0];
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [validationError, setValidationError] = useState('');

  // Accordion toggle states
  const [activeTab, setActiveTab] = useState('details');

  const handleAddToCart = () => {
    if (!selectedSize) {
      setValidationError('Please select a size before adding to bag.');
      return;
    }
    setValidationError('');
    addToCart(product, selectedColor, selectedSize, quantity);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      
      {/* Product View Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Left Column: Image Gallery (7 cols) */}
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} />
        </div>

        {/* Right Column: Product Meta & Purchase Panel (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="space-y-3 pb-6 border-b border-beige-200">
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted-500 font-medium">
              {product.gender} — {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-serif text-charcoal-900">{product.name}</h1>
            
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-3">
                <span className="text-xl font-serif font-medium text-charcoal-900">{formatCurrency(product.price)}</span>
                {product.sale && (
                  <span className="text-sm text-muted-500 line-through">{formatCurrency(product.originalPrice)}</span>
                )}
              </div>
              <Rating rating={product.rating} reviews={product.reviews} />
            </div>
          </div>

          <p className="text-sm text-muted-700 leading-relaxed font-light">
            {product.description}
          </p>

          {/* Color Selector */}
          <ColorSelector 
            colors={product.colors} 
            selectedColor={selectedColor} 
            onSelectColor={setSelectedColor} 
          />

          {/* Size Selector */}
          <SizeSelector 
            sizes={product.sizes} 
            selectedSize={selectedSize} 
            onSelectSize={(size) => {
              setSelectedSize(size);
              setValidationError('');
            }} 
          />

          {/* Validation Warning */}
          {validationError && (
            <div className="p-3 bg-sale-red/10 border border-sale-red/30 text-sale-red text-xs font-medium uppercase tracking-wider">
              {validationError}
            </div>
          )}

          {/* Quantity and CTA Buttons */}
          <div className="space-y-4 pt-2">
            <div className="flex gap-4">
              {/* Quantity Picker */}
              <div className="flex items-center border border-beige-300 bg-ivory-50 text-xs text-charcoal-900">
                <button 
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-3 hover:bg-beige-200 transition-colors"
                >-</button>
                <span className="px-4 font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-3 hover:bg-beige-200 transition-colors"
                >+</button>
              </div>

              {/* Add to Bag Button */}
              <button
                onClick={handleAddToCart}
                className="flex-1 py-4 bg-charcoal-900 text-ivory-50 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal-800 transition-colors shadow-sm"
              >
                ADD TO BAG
              </button>

              {/* Wishlist Toggle Button */}
              <button
                onClick={() => toggleWishlist(product)}
                aria-label="Wishlist"
                className="p-4 border border-beige-300 bg-ivory-50 text-charcoal-900 hover:border-charcoal-900 transition-colors"
              >
                <Heart className={`w-5 h-5 ${isWishlisted(product.id) ? 'fill-charcoal-900' : ''}`} />
              </button>
            </div>
          </div>

          {/* Value Props */}
          <div className="grid grid-cols-3 gap-2 pt-6 border-t border-beige-200 text-[10px] uppercase tracking-wider text-muted-600 text-center">
            <div className="space-y-1">
              <Truck className="w-4 h-4 mx-auto text-charcoal-900" />
              <span>Complimentary Shipping</span>
            </div>
            <div className="space-y-1 border-x border-beige-200">
              <RefreshCw className="w-4 h-4 mx-auto text-charcoal-900" />
              <span>30-Day Returns</span>
            </div>
            <div className="space-y-1">
              <ShieldCheck className="w-4 h-4 mx-auto text-charcoal-900" />
              <span>Conscious Materials</span>
            </div>
          </div>

          {/* Specification Accordions */}
          <div className="border-t border-beige-200 pt-4 divide-y divide-beige-200 text-xs text-charcoal-900">
            {/* Details */}
            <div className="py-3">
              <button 
                onClick={() => setActiveTab(activeTab === 'details' ? '' : 'details')}
                className="w-full flex justify-between items-center py-1 font-serif text-sm text-charcoal-900"
              >
                <span>Material & Composition</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${activeTab === 'details' ? 'rotate-180' : ''}`} />
              </button>
              {activeTab === 'details' && (
                <div className="pt-2 pb-1 space-y-1.5 text-muted-600 font-light leading-relaxed">
                  <p><strong className="font-medium text-charcoal-900">Composition:</strong> {product.material}</p>
                  <p><strong className="font-medium text-charcoal-900">Fit Silhouette:</strong> {product.fit}</p>
                  <p><strong className="font-medium text-charcoal-900">Care Instructions:</strong> {product.care}</p>
                </div>
              )}
            </div>

            {/* Shipping & Returns */}
            <div className="py-3">
              <button 
                onClick={() => setActiveTab(activeTab === 'shipping' ? '' : 'shipping')}
                className="w-full flex justify-between items-center py-1 font-serif text-sm text-charcoal-900"
              >
                <span>Shipping & Returns</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${activeTab === 'shipping' ? 'rotate-180' : ''}`} />
              </button>
              {activeTab === 'shipping' && (
                <p className="pt-2 pb-1 text-muted-600 font-light leading-relaxed">
                  Complimentary standard shipping on orders over $100. Delivered in eco-friendly reusable packaging within 3-5 business days.
                </p>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-16 border-t border-beige-200 space-y-8">
          <div className="text-center space-y-1">
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted-500 font-medium">CURATED PAIRINGS</span>
            <h2 className="text-3xl font-serif text-charcoal-900">Complete the Look</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}