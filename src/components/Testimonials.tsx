import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      text: "Excelente atendimento, ambiente agradável e profissionais altamente qualificados.",
      author: "Alexandre Soares"
    },
    {
      text: "Lugar maravilhoso para relaxar e cuidar da saúde. A Ilma é uma profissional excepcional, sempre muito atenciosa e dedicada.",
      author: "Maria Silva"
    },
    {
      text: "Frequento há anos e sempre saio renovada. As massagens são incríveis e o ambiente é muito acolhedor. Recomendo demais!",
      author: "Ana Paula"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="depoimentos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#f4c8af] mb-4 font-titulos">
            Nossos Depoimentos
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-[#fffaf7] rounded-lg p-8 shadow-lg text-center">
            <div className="flex justify-center space-x-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="text-[#f4c8af] fill-current" size={24} />
              ))}
            </div>
            
            <blockquote className="text-xl text-[#2b2b2b] mb-6 font-inter italic min-h-[80px] flex items-center justify-center">
              "{testimonials[currentTestimonial].text}"
            </blockquote>
            
            <cite className="text-[#6b6b6b] font-semibold">
              – {testimonials[currentTestimonial].author}
            </cite>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-[#f4c8af] hover:bg-[#e9b79b] text-[#2b2b2b] rounded-full p-3 shadow-lg transition-colors duration-300"
            aria-label="Depoimento anterior"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-[#f4c8af] hover:bg-[#e9b79b] text-[#2b2b2b] rounded-full p-3 shadow-lg transition-colors duration-300"
            aria-label="Próximo depoimento"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentTestimonial ? 'bg-[#f4c8af]' : 'bg-gray-300'
                }`}
                aria-label={`Ir para depoimento ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;