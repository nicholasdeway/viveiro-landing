
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ParallaxPanel from './components/ParallaxPanel';
import CategoryGrid from './components/CategoryGrid';
import Differentials from './components/Differentials';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import Catalog from './components/Catalog';
import { STORYTELLING_PANELS } from './constants';

type ViewState = 'landing' | 'catalog';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('landing');

  // Limpa o hash da URL ao carregar para evitar #categorias
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  useEffect(() => {
    // Reinicia o observador de animação quando a tela muda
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

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, [currentView]);

  const handleNavigation = (view: ViewState) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#F5F5F1] selection:bg-[#1B3022] selection:text-white">
      <Navbar onNavigate={handleNavigation} currentView={currentView} />
      
      <main>
        {currentView === 'landing' ? (
          <>
            <Hero onNavigate={handleNavigation} />
            
            <section id="storytelling" className="bg-white">
              {STORYTELLING_PANELS.map((panel, index) => (
                <ParallaxPanel 
                  key={panel.id} 
                  panel={panel} 
                  isEven={index % 2 !== 0} 
                />
              ))}
            </section>

            <CategoryGrid />
            
            <Differentials />
            
            <Gallery />

            {/* Seção Final (Chamada para Ação) */}
            <section className="py-24 px-6">
              <div className="max-w-5xl mx-auto relative rounded-[3rem] overflow-hidden group">
                <div 
                  className="absolute inset-0 parallax-bg opacity-30 transition-transform duration-[3s] group-hover:scale-110" 
                  style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1599422315624-c1180d321074?auto=format&fit=crop&q=80&w=1920")' }}
                />
                <div className="relative z-10 bg-[#1B3022]/90 p-16 md:p-24 text-center">
                  <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 reveal">Seja bem-vindo à <br/><span className="italic">Nossa Casa</span>.</h2>
                  <p className="text-white/70 max-w-xl mx-auto mb-10 text-lg font-light reveal">
                    Estamos localizados em uma área privilegiada para produção botânica. Venha nos visitar e sinta a diferença de uma planta cuidada com alma.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4 reveal">
                     <button 
                      onClick={() => handleNavigation('catalog')}
                      className="bg-[#A3B18A] text-[#1B3022] px-12 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white transition-all shadow-xl"
                    >
                      Ver Catálogo Completo
                    </button>
                    <a 
                      href="https://wa.me/553499690452"
                      className="bg-transparent border border-white/30 text-white px-12 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-all"
                    >
                      Solicitar Orçamento
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <Catalog />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;