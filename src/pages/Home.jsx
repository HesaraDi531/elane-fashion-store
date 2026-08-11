import React from 'react';
import Hero from '../components/home/Hero';
import NewArrivals from '../components/home/NewArrivals';
import CategoryShowcase from '../components/home/CategoryShowcase';
import EditorialFeature from '../components/home/EditorialFeature';
import Bestsellers from '../components/home/Bestsellers';
import PromoBanner from '../components/home/PromoBanner';
import TrendingProducts from '../components/home/TrendingProducts';
import Lookbook from '../components/home/Lookbook';
import JournalPreview from '../components/home/JournalPreview';
import Newsletter from '../components/home/Newsletter';
import SocialGallery from '../components/home/SocialGallery';
import { products } from '../data/products';

export default function Home() {
  return (
    <div className="space-y-0">
      <Hero />
      <NewArrivals products={products} />
      <CategoryShowcase />
      <EditorialFeature />
      <Bestsellers products={products} />
      <PromoBanner />
      <TrendingProducts products={products} />
      <Lookbook />
      <JournalPreview />
      <Newsletter />
      <SocialGallery />
    </div>
  );
}