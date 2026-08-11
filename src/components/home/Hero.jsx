import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] bg-ivory-50 flex items-center overflow-hidden border-b border-beige-200">
      <div className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Text */}
          <motion.div 
            className="lg:col-span-6 space-y-6 lg:pr-8 z-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-block">
              <span className="text-[11px] uppercase tracking-[0.3em] text-muted-600 font-medium px-3 py-1.5 border border-beige-300 bg-ivory-100/80">
                THE NEW EDIT
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-5xl sm:text-6xl md:text-7xl font-serif text-charcoal-900 tracking-tight leading-[1.08]"
            >
              Designed for the way you move.
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-sm md:text-base text-muted-700 font-light leading-relaxed max-w-xl"
            >
              Refined silhouettes, elevated essentials, and timeless pieces designed for everyday expression. Crafted with intention to outlast seasonal trends.
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div variants={itemVariants} className="pt-4 flex flex-col sm:flex-row gap-4">
              <Link 
                to="/women" 
                className="group inline-flex items-center justify-between px-8 py-4 bg-charcoal-900 text-ivory-50 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal-800 transition-colors duration-300 min-w-[190px]"
              >
                <span>SHOP WOMEN</span>
                <ArrowRight className="w-4 h-4 text-bronze-400 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>

              <Link 
                to="/men" 
                className="group inline-flex items-center justify-between px-8 py-4 border border-charcoal-900 text-charcoal-900 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal-900 hover:text-ivory-50 transition-colors duration-300 min-w-[190px]"
              >
                <span>SHOP MEN</span>
                <ArrowRight className="w-4 h-4 text-charcoal-900 group-hover:text-ivory-50 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column: Editorial Photography */}
          <motion.div 
            className="lg:col-span-6 relative"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative group overflow-hidden bg-beige-200 aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1200" 
                alt="ÉLANE Editorial Collection — Autumn Winter"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-charcoal-900/5 group-hover:bg-transparent transition-colors duration-500" />
              
              <div className="absolute bottom-6 left-6 bg-ivory-50/90 backdrop-blur-sm px-4 py-2 text-[10px] uppercase tracking-widest text-charcoal-900 border border-beige-300">
                AUTUMN WINTER 2026
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}