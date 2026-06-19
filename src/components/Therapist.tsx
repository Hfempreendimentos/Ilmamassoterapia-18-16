import React from 'react';
import { Instagram, Facebook } from 'lucide-react';

const Therapist = () => {
  return (
    <section id="massoterapeuta" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-2">
            <img 
              src="https://i.ibb.co/xVSXmMs/nova-foto-jpeg-atualizada.jpg" 
              alt="Ilma - Massoterapeuta" 
              className="w-full max-w-md mx-auto h-auto object-contain rounded-lg shadow-xl"
            />
          </div>
          
          <div className="order-1 lg:order-1">
            <h2 className="text-4xl font-bold text-[#f4c8af] mb-6 font-titulos">
              Conheça Nossa Massoterapeuta
            </h2>
            
            <p className="text-[#6b6b6b] text-lg leading-relaxed mb-8 font-inter">
              Ilma massoterapeuta há 25 anos certificada. Uma profissional que vem mantendo sempre a qualidade e 
              tradição desde 1999 em atividades de saúde e bem-estar. Aplicando várias técnicas em massoterapia, 
              terapias orientais. Venho convidar você a conhecer os benefícios da massagem!
            </p>

            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/raidayspa.oficial" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-[#f4c8af] text-[#2b2b2b] px-6 py-3 rounded-full hover:bg-[#e9b79b] transition-colors duration-300"
              >
                <Instagram size={20} />
                <span className="font-medium">Instagram</span>
              </a>
              
              <a 
                href="https://www.facebook.com/massagem24jardins" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 bg-[#f4c8af] text-[#2b2b2b] px-6 py-3 rounded-full hover:bg-[#e9b79b] transition-colors duration-300"
              >
                <Facebook size={20} />
                <span className="font-medium">Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Therapist;