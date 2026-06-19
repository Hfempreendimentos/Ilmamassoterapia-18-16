import React, { useState } from 'react';
import { X, Play } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [playingVideos, setPlayingVideos] = useState<{ [key: number]: boolean }>({});

  const handleVideoPlay = (index: number) => {
    setPlayingVideos(prev => ({ ...prev, [index]: true }));
  };

  const galleryItems = [
    { type: 'image', src: 'https://i.ibb.co/jZ5471cQ/Nova-imagem-local-5.jpg' },
    { type: 'image', src: 'https://i.ibb.co/k2jVjkg7/Nova-imagem-local-1.jpg' },
    { type: 'image', src: 'https://i.ibb.co/fdB4WYts/Nova-imagem-local-2.jpg' },
    { type: 'video', src: 'https://res.cloudinary.com/dew0u8nyx/video/upload/v1774062760/v%C3%ADdeo_apresenta%C3%A7%C3%A3o_jnomzj.mp4' },
    { type: 'image', src: 'https://i.ibb.co/7x8GfDgn/2.jpg' },
    { type: 'image', src: 'https://i.ibb.co/kgrBN88v/cortada.webp' },
    { type: 'image', src: 'https://i.ibb.co/5XB9fpvD/1.jpg' }
  ];

  return (
    <section id="espaco" className="py-20 bg-[#fffaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#f4c8af] mb-4 font-titulos">
            Descubra seu Refúgio de Bem Estar e Relaxamento. Você Merece o Melhor.
          </h2>
        </div>

        {/* Galeria de Imagens e Vídeos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {item.type === 'image' ? (
                <img
                  src={item.src}
                  alt={`Espaço ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                  onClick={() => setSelectedImage(item.src)}
                />
              ) : (
                <div className="relative w-full h-full cursor-pointer" onClick={() => setSelectedVideo(item.src)}>
                  <video
                    className="w-full h-full object-cover"
                    onPlay={() => handleVideoPlay(index + 100)}
                  >
                    <source src={item.src} type="video/mp4" />
                    Seu navegador não suporta o elemento de vídeo.
                  </video>

                  {!playingVideos[index + 100] && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="bg-[#f4c8af] bg-opacity-90 rounded-full p-6 shadow-lg hover:bg-opacity-100 transition-all duration-300 pointer-events-auto cursor-pointer"
                           onClick={(e) => {
                             e.preventDefault();
                             e.stopPropagation();
                             const video = e.currentTarget.parentElement?.parentElement?.querySelector('video') as HTMLVideoElement;
                             if (video) {
                               video.play();
                               handleVideoPlay(index + 100);
                             }
                           }}>
                        <Play className="text-[#2b2b2b] w-8 h-8 ml-1" fill="currentColor" />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Vídeo do Espaço */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">
              Tour Virtual pelo Nosso Espaço
            </h3>
            <p className="text-[#6b6b6b] font-inter">
              Faça um tour virtual e conheça cada detalhe do nosso ambiente relaxante
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {/* Único Vídeo */}
            <div className="relative cursor-pointer" onClick={() => setSelectedVideo('https://res.cloudinary.com/dew0u8nyx/video/upload/v1771956674/AQOxUEFfYqzhvr6hYCjzDmZlvamrW5uRu95qQ0VqErJrLXOnRnSgfjnadbs8tQQA1wU8eEnKTm-KFuN6atg4vJjGeekNQG5U_odav5q.mp4')}>
              <video
                className="w-full h-auto rounded-lg"
                poster="https://i.ibb.co/Myj8vNXk/sobre-ela.jpg"
                onPlay={() => handleVideoPlay(1)}
              >
                <source src="https://res.cloudinary.com/dew0u8nyx/video/upload/v1771956674/AQOxUEFfYqzhvr6hYCjzDmZlvamrW5uRu95qQ0VqErJrLXOnRnSgfjnadbs8tQQA1wU8eEnKTm-KFuN6atg4vJjGeekNQG5U_odav5q.mp4" type="video/mp4" />
                Seu navegador não suporta o elemento de vídeo.
              </video>

              {/* Botão de Play Customizado */}
              {!playingVideos[1] && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-[#f4c8af] bg-opacity-90 rounded-full p-6 shadow-lg hover:bg-opacity-100 transition-all duration-300 pointer-events-auto cursor-pointer"
                       onClick={(e) => {
                         e.preventDefault();
                         e.stopPropagation();
                         const video = e.currentTarget.parentElement?.parentElement?.querySelector('video') as HTMLVideoElement;
                         if (video) {
                           video.play();
                           handleVideoPlay(1);
                         }
                       }}>
                    <Play className="text-[#2b2b2b] w-8 h-8 ml-1" fill="currentColor" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Lightbox para Imagens */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-10 right-0 text-white hover:text-[#f4c8af] transition-colors duration-200"
              >
                <X size={32} />
              </button>
              <img
                src={selectedImage}
                alt="Espaço ampliado"
                className="w-full h-auto max-h-[80vh] object-contain"
              />
            </div>
          </div>
        )}

        {/* Modal para Vídeos em Tela Cheia */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50 p-4">
            <div className="relative w-full h-full max-w-6xl max-h-[90vh]">
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute -top-10 right-0 text-white hover:text-[#f4c8af] transition-colors duration-200"
              >
                <X size={32} />
              </button>
              <video
                controls
                autoPlay
                className="w-full h-full object-contain"
              >
                <source src={selectedVideo} type="video/mp4" />
                Seu navegador não suporta o elemento de vídeo.
              </video>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;