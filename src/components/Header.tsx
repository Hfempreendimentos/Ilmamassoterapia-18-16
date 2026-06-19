import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Nossa História', href: '#historia' },
    { label: 'Massagens', href: '#massagens' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Espaço', href: '#espaco' },
    { label: 'Localização', href: '#localizacao' },
    { label: 'Contato', href: '#contato' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        'bg-white shadow-lg'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="https://i.ibb.co/Mkkmzfw7/Nova-logo.png" 
              alt="Rai day Massagem" 
             className="h-16 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <nav className="flex space-x-8">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-gray-700 hover:text-[#f4c8af] transition-colors duration-200 font-medium"
                >
                  {item.label}
                </button>
              ))}
            </nav>
            
            {/* WhatsApp Button Desktop */}
            <a 
              href="https://wa.me/5511943002722"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => window.trackLead && window.trackLead('header_whatsapp')}
              className="flex items-center space-x-2 bg-[#f4c8af] text-[#2b2b2b] px-4 py-2 rounded-full hover:bg-[#e9b79b] transition-colors duration-300 font-medium"
            >
              <Phone size={16} />
              <span>(11) 94300-2722</span>
            </a>
          </div>

          {/* Mobile Menu Button and WhatsApp */}
          <div className="lg:hidden flex items-center space-x-3">
            {/* WhatsApp Button Mobile */}
            <a 
              href="https://wa.me/5511943002722"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => window.trackLead && window.trackLead('header_mobile_whatsapp')}
              className="flex items-center space-x-1 bg-[#f4c8af] text-[#2b2b2b] px-3 py-2 rounded-full hover:bg-[#e9b79b] transition-colors duration-300 text-sm font-medium"
            >
              <Phone size={14} />
              <span>(11) 94300-2722</span>
            </a>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-[#f4c8af] transition-colors duration-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md rounded-lg mt-2 shadow-lg">
              {menuItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="block px-3 py-2 text-gray-700 hover:text-[#f4c8af] transition-colors duration-200 font-medium w-full text-left"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;