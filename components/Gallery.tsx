
import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  return (
    <section id="galeria" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 reveal">
          <span className="text-[#A3B18A] uppercase tracking-[0.3em] text-xs font-bold block mb-4">Portfólio</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1B3022]">Nosso Ambiente</h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 reveal">
          {GALLERY_IMAGES.map((img, idx) => (
            <div key={idx} className="break-inside-avoid group relative overflow-hidden rounded-xl shadow-sm">
              <img 
                src={img} 
                alt={`Viveiro Galeria ${idx}`} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;