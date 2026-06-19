import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contato" className="bg-[#f4c8af] text-[#2b2b2b] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Logo */}
          <div className="mb-8">
            <img 
              src="https://i.ibb.co/KcM9WRRr/Logo-site.png" 
              alt="Rai day Massagem" 
              className="h-16 w-auto mx-auto mb-6 brightness-0 invert"
            />
            <p className="text-[#2b2b2b] font-inter opacity-80 max-w-md mx-auto">
              Desde 1999 cuidando da sua saúde e bem-estar com dedicação, carinho e respeito.
            </p>
          </div>

          {/* Contato */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-6 font-poppins text-[#2b2b2b]">
              Contato
            </h3>
            <div className="space-y-4 max-w-md mx-auto">
              <div className="flex items-center justify-center space-x-3">
                <Mail className="text-[#2b2b2b]" size={20} />
                <a href="mailto:massoterapiassp@gmail.com" className="text-[#2b2b2b] hover:text-white transition-colors opacity-80 hover:opacity-100">
                  massoterapiassp@gmail.com
                </a>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Phone className="text-[#2b2b2b]" size={20} />
                <a 
                  href="https://wa.me/5511943002722" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => window.trackLead && window.trackLead('footer_whatsapp')}
                  className="text-[#2b2b2b] hover:text-white transition-colors opacity-80 hover:opacity-100"
                >
                  (11) 94300-2722
                </a>
              </div>
              <div className="flex items-start justify-center space-x-3">
                <MapPin className="text-[#2b2b2b] mt-1" size={20} />
                <address className="text-[#2b2b2b] not-italic opacity-80">
                  Alameda Santos, 1470 - Conj 411 - 4º andar<br />
                  Jardim Paulista - São Paulo – CEP: 01418-100 – SP<br />
                  Ref. Região da av.paulista, Metrô Trianon Masp.
                </address>
              </div>
            </div>

            {/* Redes Sociais */}
            <div className="flex justify-center space-x-4 mt-6">
              <a 
                href="https://www.instagram.com/raidayspa.oficial" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#2b2b2b] hover:text-white transition-colors opacity-80 hover:opacity-100"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="https://www.facebook.com/massagem24jardins" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#2b2b2b] hover:text-white transition-colors opacity-80 hover:opacity-100"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#2b2b2b] border-opacity-20 mt-12 pt-8 text-center">
          <div className="flex justify-center space-x-6 mb-4">
            <a 
              href="/politica-privacidade"
              className="text-[#2b2b2b] hover:text-white transition-colors opacity-80 hover:opacity-100 font-inter text-sm"
            >
              Política de Privacidade
            </a>
            <span className="text-[#2b2b2b] opacity-60">|</span>
            <a 
              href="/termos-uso"
              className="text-[#2b2b2b] hover:text-white transition-colors opacity-80 hover:opacity-100 font-inter text-sm"
            >
              Termos de Uso
            </a>
          </div>
          <p className="text-[#2b2b2b] font-inter opacity-80">
            © 2025 Rai day Massagem. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;