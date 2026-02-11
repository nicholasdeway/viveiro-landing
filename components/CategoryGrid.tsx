
import React from 'react';
import { CATEGORIES } from '../constants';

const CategoryGrid: React.FC = () => {
  return (
    <section id="categorias" className="py-16 md:py-32 bg-[#F5F5F1]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 reveal">
          <h2 className="text-4xl md:text-5xl font-serif text-[#1B3022] mb-6">Nossas Coleções</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-light">
            Seja para colher os frutos da terra ou embelezar seu jardim com o que há de mais refinado na botânica ornamental.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="group cursor-pointer reveal">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl mb-6 shadow-lg">
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute bottom-8 left-8 right-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-3xl font-serif mb-2">{cat.title}</h3>
                  <div className="h-0.5 w-12 bg-white mb-4 group-hover:w-full transition-all duration-700" />
                  <p className="text-sm text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Clique para explorar nossa variedade
                  </p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed font-light text-center px-4">
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;