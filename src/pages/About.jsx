import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="bg-ivory-50 text-charcoal-900 font-sans">
      
      {/* Editorial Header */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center space-y-4">
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-600 font-medium">
          THE ÉLANE STORY
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-charcoal-900 leading-tight">
          Modern essentials. Timeless attitude.
        </h1>
        <p className="text-sm md:text-base text-muted-700 leading-relaxed font-light max-w-2xl mx-auto pt-2">
          Founded on the principle of quiet confidence, ÉLANE creates refined silhouettes and elevated wardrobe essentials designed to move effortlessly with you.
        </p>
      </section>

      {/* Hero Image Banner */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="h-[450px] md:h-[600px] w-full bg-beige-200 border border-beige-300 overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600" 
            alt="ÉLANE Brand Atelier" 
            className="w-full h-full object-cover object-center"
          />
        </div>
      </section>

      {/* Core Philosophies Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-beige-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
          
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-bronze-500 font-medium">01 / PHILOSOPHY</span>
            <h2 className="text-2xl font-serif text-charcoal-900">Less, but better.</h2>
            <p className="text-xs text-muted-700 leading-relaxed font-light">
              We resist the velocity of fast fashion. Every garment is stripped down to its purest form—focusing on proportion, seam placement, and functional movement.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-bronze-500 font-medium">02 / CRAFTSMANSHIP</span>
            <h2 className="text-2xl font-serif text-charcoal-900">Tactile integrity.</h2>
            <p className="text-xs text-muted-700 leading-relaxed font-light">
              From organic French linens and Mongolian cashmere to Italian wool gabardines, our raw textiles are sourced directly from ethical mills dedicated to longevity.
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.25em] text-bronze-500 font-medium">03 / SUSTAINABILITY</span>
            <h2 className="text-2xl font-serif text-charcoal-900">Conscious footprint.</h2>
            <p className="text-xs text-muted-700 leading-relaxed font-light">
              Our small-batch production runs eliminate excess deadstock. Every order is dispatched in plastic-free recyclable packaging.
            </p>
          </div>

        </div>
      </section>

      {/* Split Editorial Showcase */}
      <section className="bg-ivory-100 py-20 border-y border-beige-200">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted-600 font-medium">DESIGN ARCHITECTURE</span>
            <h2 className="text-3xl md:text-4xl font-serif text-charcoal-900">Tailored for modern expression.</h2>
            <p className="text-xs md:text-sm text-muted-700 leading-relaxed font-light">
              Clothing should never constrain identity. By prioritizing relaxed shoulders, fluid drapes, and high-rise tailoring, ÉLANE designs offer effortless adaptability across day and evening.
            </p>
          </div>
          <div className="h-[400px] bg-beige-200 border border-beige-300 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1000" 
              alt="Tailoring detail" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

    </div>
  );
}