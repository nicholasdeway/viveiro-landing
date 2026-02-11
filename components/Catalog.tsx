
import { motion } from 'framer-motion';
import React, { useState, useMemo, useEffect } from 'react';
import { PLANTS } from '../constants';
import { PlantCategory, PlantEnvironment } from '../types';

type ViewMode = 'grid' | 'list';

const Catalog: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>(() => 
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'list' : 'grid'
  );
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<PlantCategory | 'Todos'>('Todos');
  const [activeEnv, setActiveEnv] = useState<PlantEnvironment | 'Todos'>('Todos');

  const filteredPlants = useMemo(() => {
    return PLANTS.filter(plant => {
      const matchesSearch = plant.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'Todos' || plant.category === activeCategory;
      const matchesEnv = activeEnv === 'Todos' || plant.environment === activeEnv;
      return matchesSearch && matchesCategory && matchesEnv;
    });
  }, [search, activeCategory, activeEnv]);

  // Reinicia a animação quando o conteúdo muda
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Pequeno atraso para garantir que a tela carregou
    setTimeout(() => {
      const revealElements = document.querySelectorAll('.catalog-reveal');
      revealElements.forEach(el => observer.observe(el));
    }, 100);

    return () => observer.disconnect();
  }, [filteredPlants, viewMode]);

  const categories: (PlantCategory | 'Todos')[] = ['Todos', 'Frutífera', 'Ornamental', 'Nativa', 'Insumos'];
  const environments: (PlantEnvironment | 'Todos')[] = ['Todos', 'Sol', 'Meia Sombra', 'Sombra'];

  return (
    <section className="pt-32 pb-24 bg-[#F5F5F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Cabeçalho e Busca */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8 catalog-reveal">
          <div className="max-w-xl">
            <span className="text-[#A3B18A] uppercase tracking-[0.3em] text-xs font-bold block mb-4">Catálogo Premium</span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1B3022]">Encontre sua planta ideal</h2>
          </div>
          
          <div className="w-full md:w-80 relative">
            <input 
              type="text" 
              placeholder="Buscar pelo nome..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-full px-6 py-3 pl-12 text-sm focus:outline-none focus:ring-2 focus:ring-[#1B3022]/20 transition-all shadow-sm"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Filtros e Visualização */}
        <div className="flex flex-col xl:flex-row justify-between items-center mb-12 gap-6 catalog-reveal">
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full xl:w-auto">
            <div className="flex items-center overflow-x-auto w-full sm:w-auto bg-white/50 p-1 rounded-full border border-gray-200 scrollbar-hide">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative whitespace-nowrap px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-colors ${activeCategory === cat ? 'text-white' : 'text-gray-500 hover:text-[#1B3022]'}`}
                >
                  {activeCategory === cat && (
                    <motion.div
                      layoutId="activeCategory"
                      className="absolute inset-0 bg-[#1B3022] rounded-full shadow-md"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>
            
            <div className="flex items-center overflow-x-auto w-full sm:w-auto bg-white/50 p-1 rounded-full border border-gray-200 scrollbar-hide">
              {environments.map(env => (
                <button
                  key={env}
                  onClick={() => setActiveEnv(env)}
                  className={`relative whitespace-nowrap px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-colors ${activeEnv === env ? 'text-[#1B3022]' : 'text-gray-500 hover:text-[#1B3022]'}`}
                >
                  {activeEnv === env && (
                    <motion.div
                      layoutId="activeEnv"
                      className="absolute inset-0 bg-[#A3B18A] rounded-full shadow-md"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{env}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[#F5F5F1] text-[#1B3022]' : 'text-gray-300 hover:text-gray-500'}`}
              title="Visualização em Grade"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z" />
              </svg>
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-[#F5F5F1] text-[#1B3022]' : 'text-gray-300 hover:text-gray-500'}`}
              title="Visualização em Lista"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Resultados */}
        <div className={`grid gap-8 transition-all duration-500 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {filteredPlants.length > 0 ? (
            filteredPlants.map((plant) => (
              <div 
                key={plant.id} 
                className={`group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 catalog-reveal ${viewMode === 'list' ? 'flex flex-row items-stretch' : 'flex-col'}`}
              >
                {/* Área da Imagem */}
                <div className={`relative overflow-hidden shrink-0 ${viewMode === 'list' ? 'w-28 sm:w-72 aspect-[3/4] sm:aspect-square' : 'aspect-square w-full'}`}>
                  <img 
                    src={plant.image} 
                    alt={plant.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-2 left-2 sm:top-4 sm:left-4 flex gap-2">
                    <span className="bg-[#1B3022]/80 backdrop-blur-md text-white text-[8px] sm:text-[10px] uppercase tracking-widest font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full">
                      {plant.category}
                    </span>
                  </div>
                </div>

                {/* Área do Conteúdo */}
                <div className={`p-4 sm:p-8 flex flex-col justify-between flex-1`}>
                  <div>
                    <div className="flex justify-between items-start mb-2 sm:mb-4">
                      <h3 className="text-lg sm:text-2xl font-serif text-[#1B3022] group-hover:text-[#A3B18A] transition-colors line-clamp-1 sm:line-clamp-none">{plant.name}</h3>
                      {viewMode === 'grid' && (
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{plant.size}</span>
                      )}
                    </div>
                    
                    <p className={`text-gray-500 font-light text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 ${viewMode === 'list' ? 'line-clamp-2 sm:line-clamp-none' : ''}`}>
                      {plant.description}
                    </p>

                    {viewMode === 'list' && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-8">
                        <div>
                          <p className="text-[8px] sm:text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-0.5 sm:mb-1">Ambiente</p>
                          <p className="text-xs sm:text-sm text-[#1B3022] font-medium">{plant.environment}</p>
                        </div>
                        <div>
                          <p className="text-[8px] sm:text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-0.5 sm:mb-1">Porte</p>
                          <p className="text-xs sm:text-sm text-[#1B3022] font-medium">{plant.size}</p>
                        </div>
                        <div className="hidden sm:block">
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Categoria</p>
                          <p className="text-sm text-[#1B3022] font-medium">{plant.category}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <a 
                    href={`https://wa.me/553499690452?text=Olá, gostaria de saber mais sobre a ${plant.name}`}
                    target="_blank"
                    className="w-full py-4 bg-[#F5F5F1] group-hover:bg-[#1B3022] group-hover:text-white text-[#1B3022] text-center text-xs font-bold uppercase tracking-[0.2em] rounded-2xl transition-all duration-300"
                  >
                    Consultar WhatsApp
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-24 text-center">
              <p className="text-xl text-gray-400 font-serif italic">Nenhuma planta encontrada com os filtros selecionados.</p>
              <button 
                onClick={() => {setSearch(''); setActiveCategory('Todos'); setActiveEnv('Todos');}}
                className="mt-6 text-[#1B3022] underline font-medium hover:text-[#A3B18A]"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Catalog;