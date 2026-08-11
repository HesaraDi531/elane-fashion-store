import React from 'react';

export default function Lookbook() {
  const lookbookItems = [
    {
      id: 1,
      title: "Quiet Confidence",
      subtitle: "Autumn Winter 2026",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000",
      aspect: "aspect-[3/4]"
    },
    {
      id: 2,
      title: "Structured Motion",
      subtitle: "Tailored Series",
      image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1000",
      aspect: "aspect-[4/5]"
    },
    {
      id: 3,
      title: "Tactile Simplicity",
      subtitle: "Core Knitwear",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000",
      aspect: "aspect-[3/4]"
    }
  ];

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto border-t border-beige-200">
      <div className="text-center space-y-2 mb-16 max-w-xl mx-auto">
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-600 font-medium">EDITORIAL VISION</span>
        <h2 className="text-4xl md:text-5xl font-serif text-charcoal-900">LOOKBOOK 2026</h2>
        <p className="text-xs text-muted-600 uppercase tracking-[0.2em] pt-1">Quiet confidence in movement and form.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {lookbookItems.map((item) => (
          <div key={item.id} className="group relative overflow-hidden bg-beige-200 border border-beige-300">
            <div className={`${item.aspect} w-full overflow-hidden`}>
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/70 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
            <div className="absolute bottom-6 left-6 text-ivory-50 space-y-1">
              <span className="text-[9px] uppercase tracking-[0.25em] text-bronze-400 font-medium block">{item.subtitle}</span>
              <h3 className="text-xl font-serif text-ivory-50">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}