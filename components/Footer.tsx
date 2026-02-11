
import React from 'react';
import { Instagram, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F5F5F1] pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20">
          
          <div className="reveal">
            <img src="/logo.png" alt="Gama e Filha Logo" className="h-16 mb-6" />
            <p className="text-gray-500 font-light leading-relaxed mb-8">
              Levando vida e sabor para os seus ambientes favoritos através de mudas de excelência e consultoria botânica.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1B3022] hover:bg-[#E4405F] hover:text-white transition-all shadow-sm">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1B3022] hover:bg-[#1877F2] hover:text-white transition-all shadow-sm">
                <Facebook size={20} />
              </a>
              <a href="https://wa.me/553499690452" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1B3022] hover:bg-[#25D366] hover:text-white transition-all shadow-sm group">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="transition-colors">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="reveal">
            <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-8">Contato & Visita</h4>
            <div className="space-y-4 text-gray-600 font-light">
              <p>📍 Rua Irmãos Maristas, 645, Aclimação, Uberlândia, Minas Gerais, 38406-058</p>
              <p>🚛 Entregamos em toda Uberlândia</p>
              <p>📞 (34) 99690-452</p>
              <div className="pt-4">
                <p className="font-semibold text-[#1B3022]">Horários:</p>
                <p>Segunda a Sexta: 08h às 18h</p>
                <p>Sábados: 08h às 14h</p>
              </div>
            </div>
          </div>

          <div className="reveal flex flex-col items-center lg:items-end justify-center">
            <div className="bg-[#1B3022] p-10 rounded-3xl text-white text-center w-full shadow-2xl">
              <h4 className="text-2xl font-serif mb-4">Pronto para o plantio?</h4>
              <p className="text-white/60 text-sm mb-8 font-light">Peça nosso catálogo completo com preços e disponibilidade atualizada.</p>
              <a 
                href="https://wa.me/553499690452"
                className="inline-block w-full py-4 bg-[#A3B18A] hover:bg-[#8da06e] transition-colors rounded-full font-bold uppercase tracking-widest text-xs"
              >
                Solicitar via WhatsApp
              </a>
            </div>
          </div>

        </div>

        <div className="pt-12 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-light tracking-wide space-y-4 md:space-y-0">
          <p>© 2021 Viveiro Gama e Filha. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;