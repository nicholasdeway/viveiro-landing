
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const heroImages = [
  "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1542601906990-b4d3fb7d5c73?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&q=80&w=1920",
  "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=1920"
];

const Hero: React.FC = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header id="landing" className="relative h-screen flex items-center justify-center overflow-hidden bg-[#1B3022]">
      {/* Carrossel de Fundo */}
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={currentImage}
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '-100%', opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("${heroImages[currentImage]}")` 
            }}
          />
        </motion.div>
      </AnimatePresence>
      
      <div className="relative z-10 text-center px-6 max-w-4xl animate-[fadeIn_1.5s_ease-out]">
        <span className="inline-block px-4 py-1 mb-6 border border-white/30 rounded-full text-white/90 text-xs uppercase tracking-[0.3em] backdrop-blur-sm">
          Entregamos em toda Uberlândia
        </span>
        <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif text-white mb-8 leading-[1.1]">
          Plantas frutíferas e ornamentais <span className="italic">direto do viveiro</span>.
        </h1>
        <p className="text-base md:text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Cultivamos o verde que transforma sua casa, sítio ou chácara em um paraíso produtivo e sofisticado.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="https://wa.me/553499690452"
            className="w-full sm:w-auto group relative px-10 py-5 bg-white text-[#1B3022] font-semibold rounded-full transition-all duration-500 hover:pr-14 overflow-hidden shadow-2xl"
          >
            <span className="relative z-10">Falar no WhatsApp</span>
            <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
              →
            </span>
          </a>
          <button 
            onClick={() => {
              const el = document.getElementById('categorias');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-10 py-5 bg-transparent border border-white/50 text-white font-semibold rounded-full hover:bg-white/10 transition-all backdrop-blur-sm"
          >
            Ver Catálogo
          </button>
        </div>
      </div>

      {/* Elementos Decorativos */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/50 animate-pulse">
        <span className="text-[10px] uppercase tracking-[0.3em] mb-2 ml-1">Descubra</span>
        <div className="w-[1px] h-12 bg-white/30" />
      </div>
    </header>
  );
};

export default Hero;