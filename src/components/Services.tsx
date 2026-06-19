import React from 'react';

const Services = () => {
  const services = [
    {
      title: 'Tui-ná cervicalgia e lombalgia',
      description: 'Técnica chinesa específica para dores cervicais e lombares.',
      image: 'https://i.ibb.co/B9jyN54/1.jpg'
    },
    {
      title: 'Massagem Terapêutica e Relaxante',
      description: 'Combinação perfeita de técnicas terapêuticas e relaxantes.',
      image: 'https://i.ibb.co/8gq8PxBT/2.jpg'
    },
    {
      title: 'Reflexologia Podal',
      description: 'Técnica milenar através dos pontos reflexos dos pés.',
      image: 'https://i.ibb.co/HTgs1gv4/3.jpg'
    },
    {
      title: 'Liberação Miofascial',
      description: 'Técnica para liberação de tensões musculares profundas.',
      image: 'https://i.ibb.co/Y4sH162j/4.jpg'
    },
    {
      title: 'Shiatsu',
      description: 'Massagem japonesa através de pressão com os dedos.',
      image: 'https://i.ibb.co/HLXnxFrQ/5.jpg'
    },
    {
      title: 'Massagem Desportiva',
      description: 'Específica para atletas e praticantes de atividades físicas.',
      image: 'https://i.ibb.co/sJDTy30j/6.jpg'
    }
  ];

  return (
    <section id="massagens" className="py-20 bg-[#fffaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#f4c8af] mb-4 font-titulos">
            Confira Nossas Massagens!
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer">
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[#2b2b2b] mb-3 font-poppins">
                  {service.title}
                </h3>
                <p className="text-[#6b6b6b] mb-6 font-inter">
                  {service.description}
                </p>
                <a 
                  href="https://wa.me/5511943002722?text=Ol%C3%A1!%20Vim%20pelo%20site%20Rai%20day%20Massagem%20e%20gostaria%20de%20agendar%20uma%20massagem."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => window.trackLead && window.trackLead(`service_${service.title.toLowerCase().replace(/\s+/g, '_')}`)}
                  className="inline-block bg-[#f4c8af] text-[#2b2b2b] font-semibold px-6 py-3 rounded-full hover:bg-[#e9b79b] active:scale-95 transition-all duration-300 w-full text-center"
                >
                  Agendar Agora
                </a>
              </div>
            </div>
          ))}
        </div>
        
        {/* Palavras-chave ocultas para SEO */}
        <div className="sr-only" aria-hidden="true">
          <span>Massagem, Massagem Terapêutica, Massagem relaxante, Massagem av.paulista, Massagem jardins, Massagem jardim paulista, Massoterapia, Massagista, Massagista jardins, Massagem perto de mim, Massagem são paulo, Massagista são paulo</span>
        </div>
      </div>
    </section>
  );
};

export default Services;