import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const announcements = [
  "Complimentary shipping on orders over $100",
  "Autumn Winter 2026 Collection — Now Live",
  "Enjoy complimentary gift packaging on all orders"
];

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % announcements.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + announcements.length) % announcements.length);
  };

  return (
    <div className="bg-charcoal-900 text-ivory-50 border-b border-charcoal-800 text-[11px] font-medium tracking-[0.2em] uppercase py-2.5 px-4 relative z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <button 
          onClick={handlePrev} 
          className="text-muted-500 hover:text-ivory-50 transition-colors p-1"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <p className="text-center truncate px-4">
          {announcements[currentIndex]}
        </p>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleNext} 
            className="text-muted-500 hover:text-ivory-50 transition-colors p-1"
            aria-label="Next announcement"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          
          <button 
            onClick={() => setIsVisible(false)} 
            className="text-muted-500 hover:text-ivory-50 transition-colors p-1 ml-2 border-l border-charcoal-700 pl-3"
            aria-label="Close announcement bar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}