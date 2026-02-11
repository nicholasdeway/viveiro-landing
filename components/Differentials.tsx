
import React from 'react';
import { DIFFERENTIALS } from '../constants';

const Differentials: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-[#1B3022] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8 reveal">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Por que escolher o Viveiro Gama e Filha?</h2>
            <p className="text-white/60 font-light leading-relaxed">
              Dedicamos décadas ao aprimoramento genético e cuidado técnico, trazendo para você o melhor da natureza brasileira.
            </p>
          </div>
          <a 
            href="https://wa.me/553499690452"
            className="px-8 py-4 border border-white/30 rounded-full hover:bg-white hover:text-[#1B3022] transition-all duration-500 font-medium"
          >
            Fale Conosco agora
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {DIFFERENTIALS.map((diff) => (
            <div key={diff.id} className="reveal">
              <div className="text-4xl mb-6">{diff.icon}</div>
              <h3 className="text-xl font-serif mb-4">{diff.title}</h3>
              <p className="text-white/50 font-light leading-relaxed text-sm">
                {diff.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentials;