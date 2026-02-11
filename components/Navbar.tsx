
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  onNavigate: (view: 'landing' | 'catalog') => void;
  currentView: 'landing' | 'catalog';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('landing');

  // Sincroniza a aba ativa com a visualização atual caso mude externamente
  useEffect(() => {
    if (currentView === 'catalog') {
      setActiveTab('catalog');
    } else {
      // If switching to landing view, only default to 'landing' if we were previously in catalog
      // and didn't explicitly click a specific section (which would have updated activeTab already)
      setActiveTab(prev => prev === 'catalog' ? 'landing' : prev);
    }
  }, [currentView]);

  // Lógica de Espionagem de Rolagem (Scroll Spy) e Estilização da Barra
  useEffect(() => {
    if (currentView !== 'landing') return;

    // 1. Otimização para estilização da barra (Fundo) - SEM evento de scroll
    // Observamos o topo da página. Se o topo sair da tela, ativamos o fundo.
    const topSentinelObserver = new IntersectionObserver(
      ([entry]) => {
        const shouldBeScrolled = !entry.isIntersecting;
        setIsScrolled(prev => prev !== shouldBeScrolled ? shouldBeScrolled : prev);
      },
      { root: null, threshold: 0, rootMargin: "-50px 0px 0px 0px" } // Margem de 50px para ativar
    );

    // Criamos um elemento sentinela virtual se não existir, ou usamos o Hero
    const heroEl = document.getElementById('landing');
    if (heroEl) {
      topSentinelObserver.observe(heroEl);
    } else {
      // Fallback seguro: adiciona listener de scroll apenas se não achar o Hero (raro)
      const handleScrollFallback = () => {
         const scrolled = window.scrollY > 50;
         setIsScrolled(prev => prev !== scrolled ? scrolled : prev);
      };
      window.addEventListener('scroll', handleScrollFallback, { passive: true });
      return () => window.removeEventListener('scroll', handleScrollFallback);
    }

    // 2. Otimização para Espionagem de Seção (IntersectionObserver)
    const sectionObserverCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          const tabId = sectionId === 'storytelling' ? 'sobre' : sectionId;
          // Guard clause para evitar re-renderizações desnecessárias
          setActiveTab(prev => prev === tabId ? prev : tabId);
        }
      });
    };

    const sectionObserver = new IntersectionObserver(sectionObserverCallback, {
      root: null,
      rootMargin: '-40% 0px -60% 0px', // Ajuste fino para melhor detecção
      threshold: 0
    });

    const sections = ['landing', 'storytelling', 'galeria'];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    return () => {
      topSentinelObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, [currentView]);

  const isDarkTheme = isScrolled || currentView === 'catalog' || isMenuOpen;
  const textColor = isDarkTheme ? 'text-[#1B3022]' : 'text-white';
  const bgColor = isDarkTheme ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent';

  const handleMobileNavigate = (view: 'landing' | 'catalog') => {
    onNavigate(view);
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-4 ${isMenuOpen ? 'h-screen bg-[#F5F5F1]' : 'h-auto'}`}>
      <div className={`max-w-7xl mx-auto transition-all duration-500 ${isMenuOpen ? 'pt-4' : 'pt-4 md:pt-8'}`}>
        <div className={`rounded-full px-6 py-3 transition-all duration-500 ${isDarkTheme && !isMenuOpen ? 'bg-white/70 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
          <div className="flex justify-between items-center w-full">
            <div 
              className="flex items-center space-x-3 cursor-pointer group z-50"
              onClick={() => handleMobileNavigate('landing')}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors shadow-sm overflow-hidden ${isDarkTheme ? 'bg-white/10' : 'bg-transparent'}`}>
                <img src="/logo.png" alt="Gama e Filha Logo" className="w-full h-full object-contain p-1" />
              </div>
              <span className={`text-lg md:text-xl font-serif font-bold tracking-tight transition-colors duration-500 ${textColor}`}>
                GAMA E FILHA
              </span>
            </div>
            
            {/* Menu Desktop */}
            <div className="hidden md:flex items-center space-x-1">
              {[
                { id: 'landing', label: 'INÍCIO', action: () => onNavigate('landing') },
                { 
                  id: 'sobre', 
                  label: 'SOBRE', 
                  action: () => {
                    onNavigate('landing');
                    setTimeout(() => {
                      const el = document.getElementById('storytelling');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  } 
                },
                { 
                  id: 'galeria', 
                  label: 'GALERIA', 
                  action: () => {
                    onNavigate('landing');
                    setTimeout(() => {
                      const el = document.getElementById('galeria');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  } 
                },
                { id: 'catalog', label: 'CATÁLOGO', action: () => onNavigate('catalog') }
              ].map((item) => {

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      item.action();
                    }}
                    className={`relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.15em] transition-colors z-10 ${
                      activeTab === item.id 
                        ? (isDarkTheme ? 'text-white' : 'text-[#1B3022]') 
                        : (isDarkTheme ? 'text-gray-600 hover:text-[#1B3022]' : 'text-white/80 hover:text-white')
                    }`}
                  >
                    {activeTab === item.id && (
                      <motion.div
                        layoutId="navbar-pill"
                        className={`absolute inset-0 rounded-full shadow-sm -z-10 ${isDarkTheme ? 'bg-[#1B3022]' : 'bg-white'}`}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden md:block">
              <a 
                href="https://wa.me/553499690452" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                  isDarkTheme 
                  ? 'bg-[#1B3022] text-white shadow-lg hover:bg-[#2c4a35]' 
                  : 'bg-white text-[#1B3022] hover:bg-gray-100'
                }`}
              >
                Contato
              </a>
            </div>

            {/* Botão do Menu Mobile */}
            <button 
              className="md:hidden z-50 p-2 focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className={`w-6 h-0.5 mb-1.5 transition-all ${isDarkTheme ? 'bg-[#1B3022]' : 'bg-white'} ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <div className={`w-6 h-0.5 mb-1.5 transition-all ${isDarkTheme ? 'bg-[#1B3022]' : 'bg-white'} ${isMenuOpen ? 'opacity-0' : ''}`} />
              <div className={`w-6 h-0.5 transition-all ${isDarkTheme ? 'bg-[#1B3022]' : 'bg-white'} ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Camada do Menu Mobile */}
        <div className={`md:hidden absolute inset-0 top-24 px-6 pb-12 z-40 flex flex-col justify-start items-center space-y-4 transition-all duration-500 overflow-y-auto ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <div className="w-full max-w-sm space-y-3">
            <button 
              onClick={() => handleMobileNavigate('landing')} 
              className="w-full bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center group active:scale-95 transition-all"
            >
              <span className="text-sm font-bold uppercase tracking-widest text-[#1B3022]">Início</span>
              <span className="text-[#A3B18A] opacity-50 group-hover:opacity-100 transition-opacity">→</span>
            </button>
            
            <button 
              onClick={() => handleMobileNavigate('catalog')} 
              className="w-full bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center group active:scale-95 transition-all"
            >
              <span className="text-sm font-bold uppercase tracking-widest text-[#1B3022]">Catálogo</span>
              <span className="text-[#A3B18A] opacity-50 group-hover:opacity-100 transition-opacity">→</span>
            </button>
            
            <button 
              onClick={() => {
                handleMobileNavigate('landing');
                setTimeout(() => {
                  const el = document.getElementById('storytelling');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }} 
              className="w-full bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center group active:scale-95 transition-all"
            >
              <span className="text-sm font-bold uppercase tracking-widest text-[#1B3022]">Sobre</span>
              <span className="text-[#A3B18A] opacity-50 group-hover:opacity-100 transition-opacity">→</span>
            </button>
            
            <button 
              onClick={() => {
                handleMobileNavigate('landing');
                setTimeout(() => {
                  const el = document.getElementById('galeria');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="w-full bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center group active:scale-95 transition-all"
            >
              <span className="text-sm font-bold uppercase tracking-widest text-[#1B3022]">Galeria</span>
              <span className="text-[#A3B18A] opacity-50 group-hover:opacity-100 transition-opacity">→</span>
            </button>

            <a 
              href="https://wa.me/553499690452" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-[#1B3022] p-5 rounded-2xl shadow-xl flex justify-center items-center gap-3 mt-6 active:scale-95 transition-all"
            >
              <span className="text-white text-xs font-bold uppercase tracking-[0.2em]">Falar no WhatsApp</span>
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
            </a>

            <div className="pt-8 text-center">
              <p className="text-[#1B3022]/40 text-[10px] font-serif italic">
                Cultivando histórias desde 1995
              </p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;