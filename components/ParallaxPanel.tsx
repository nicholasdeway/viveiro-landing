
import React from 'react';
import { PanelData } from '../types';

interface ParallaxPanelProps {
  panel: PanelData;
  isEven: boolean;
}

const ParallaxPanel: React.FC<ParallaxPanelProps> = ({ panel, isEven }) => {
  return (
    <section className="relative min-h-[70vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-white">
      <div className={`container mx-auto px-6 py-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${isEven ? 'lg:flex-row-reverse' : ''}`}>
        
        {/* Conteúdo de Texto */}
        <div className="w-full lg:w-1/2 reveal">
          <span className="text-[#A3B18A] font-bold text-sm uppercase tracking-widest mb-4 block">
            0{panel.id} — Experiência
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#1B3022] mb-6 leading-tight">
            {panel.title}
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed mb-8 max-w-lg">
            {panel.description}
          </p>
          <div className="h-[2px] w-20 bg-[#8B5E3C]/20" />
        </div>

        {/* Imagem com efeito de zoom/parallax sutil */}
        <div className="w-full lg:w-1/2 relative group reveal">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
            <img 
              src={panel.image} 
              alt={panel.title} 
              className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110"
            />
            {/* Gradiente de Sobreposição */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
          
          {/* Selo Flutuante */}
          <div className={`absolute -bottom-6 ${isEven ? '-left-6' : '-right-6'} bg-[#1B3022] text-white p-6 rounded-xl shadow-xl hidden md:block z-20`}>
            <p className="text-xs uppercase tracking-widest font-bold opacity-70 mb-1">Padrão Viveiro Gama & Filha</p>
            <p className="text-lg font-serif">Qualidade Superior</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ParallaxPanel;