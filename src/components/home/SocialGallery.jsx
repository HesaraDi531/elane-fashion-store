import React from 'react';

export default function SocialGallery() {
  const images = [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400",
    "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=400",
    "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=400",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400",
    "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=400",
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=400"
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto border-t border-beige-200 text-center">
      <span className="text-[11px] uppercase tracking-[0.25em] text-muted-600 font-medium block mb-8">FOLLOW @ELANE</span>
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
        {images.map((img, i) => (
          <div key={i} className="h-48 bg-beige-200 overflow-hidden border border-beige-300">
            <img src={img} alt={`Social ${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}