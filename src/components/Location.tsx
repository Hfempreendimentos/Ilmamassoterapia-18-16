import React from 'react';
import { MapPin } from 'lucide-react';

const Location = () => {
  return (
    <section id="localizacao" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#f4c8af] mb-4 font-titulos">
            Nossa Localização
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Mapa */}
          <div className="space-y-6">
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d914.2820675944732!2d-46.656244230453574!3d-23.56383619867488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8d31f7575%3A0xdf1b7246af8d9b4!2sEdificio%20Victoria%20Park%20-%20Alameda%20Santos%2C%201470%20-%20Conj%20411%204%C2%BA%20andar%20-%20Jardim%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001418-100!5e0!3m2!1spt-BR!2sbr!4v1757426976551!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="hover:grayscale-0 transition-all duration-300"
              />
            </div>
            
            {/* Card de Endereço */}
            <div className="bg-[#fffaf7] rounded-lg p-6">
              <div className="flex items-start space-x-3">
                <MapPin className="text-[#f4c8af] mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-semibold text-[#2b2b2b] mb-2 font-poppins">
                    Endereço
                  </h3>
                  <address className="text-[#6b6b6b] not-italic font-inter">
                    Alameda Santos, 1470 - Conj 411 - 4º andar<br />
                    Jardim Paulista - São Paulo – CEP: 01418-100 – SP<br />
                    Ref. Região da av.paulista, Metrô Trianon Masp.
                  </address>
                </div>
              </div>
            </div>
          </div>

          {/* Fachada */}
          <div>
            <img 
              src="https://i.ibb.co/5WPjX1G9/Fachada-atual.jpg" 
              alt="Fachada do Edifício Victoria Park" 
              className="w-full max-w-sm mx-auto h-auto rounded-lg shadow-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;