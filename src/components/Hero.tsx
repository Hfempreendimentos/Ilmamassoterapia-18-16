import React, { useState } from 'react';
import { MessageCircle, Play, X } from 'lucide-react';

const VideoPlayer = ({ src, index }: { src: string; index: number }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const handleOpenFullscreen = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    setIsFullscreen(true);
  };

  const handleCloseFullscreen = () => {
    setIsFullscreen(false);
  };

  return (
    <>
      <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg cursor-pointer" onClick={handleOpenFullscreen}>
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src={src} type="video/mp4" />
          Seu navegador não suporta o elemento de vídeo.
        </video>

        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="bg-[#f4c8af] bg-opacity-90 rounded-full p-6 shadow-lg hover:bg-opacity-100 transition-all duration-300 pointer-events-auto cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsFullscreen(true);
              }}
            >
              <Play className="text-[#2b2b2b] w-8 h-8 ml-1" fill="currentColor" />
            </div>
          </div>
        )}
      </div>

      {isFullscreen && (
        <div className="fixed inset-0 bg-black bg-opacity-95 flex items-center justify-center z-50 p-4">
          <div className="relative w-full h-full max-w-6xl max-h-[90vh]">
            <button
              onClick={handleCloseFullscreen}
              className="absolute -top-10 right-0 text-white hover:text-[#f4c8af] transition-colors duration-200"
            >
              <X size={32} />
            </button>
            <video
              controls
              autoPlay
              className="w-full h-full object-contain"
            >
              <source src={src} type="video/mp4" />
              Seu navegador não suporta o elemento de vídeo.
            </video>
          </div>
        </div>
      )}
    </>
  );
};

const Hero = () => {
  return (
    <>
      {/* Hero Section with Background */}
      <section 
        id="inicio" 
        className="relative h-screen sm:min-h-screen flex items-center justify-center bg-cover bg-center sm:bg-center bg-no-repeat pt-40 pb-8 sm:pb-16"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://i.ibb.co/FbT9gcvN/background-sess-o-1.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-left">
            <div className="mb-8 text-left">
              <img 
                src="https://i.ibb.co/Mkkmzfw7/Nova-logo.png" 
                alt="Rai day Massagem" 
                className="h-40 w-auto"
              />
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight font-titulos">
              <span className="block sm:hidden">SE AS DORES TRAVAM<br />O SEU DIA, <span className="text-[#f4c8af]">SEJA LIVRE</span><br />COM A MASSOTERAPIA.</span>
              <span className="hidden sm:block">SE AS DORES TRAVAM O SEU DIA,<br /><span className="text-[#f4c8af]">SEJA LIVRE</span> COM A MASSOTERAPIA.
              </span>
            </h1>
            
            <div className="mb-12 sm:mb-16">
              <a 
                href="https://wa.me/5511943002722?text=Ol%C3%A1!%20Vim%20pelo%20site%20Rai%20day%20Massagem%20e%20gostaria%20de%20agendar%20uma%20massagem."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => window.trackLead && window.trackLead('hero_whatsapp')}
                className="inline-flex items-center space-x-2 bg-[#f4c8af] text-[#2b2b2b] font-semibold px-8 py-4 rounded-full hover:bg-[#e9b79b] transition-colors duration-300 text-lg"
              >
                <MessageCircle size={20} />
                <span>Agendar pelo WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Vídeos Section - Below Hero */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <VideoPlayer
              src="https://res.cloudinary.com/dew0u8nyx/video/upload/v1771956419/video_rayday_dentro_rqnqr1.mp4"
              index={0}
            />
            <VideoPlayer
              src="https://res.cloudinary.com/dew0u8nyx/video/upload/v1774062406/WhatsApp_Video_2026-03-20_at_15.23.26_dqk3pq.mp4"
              index={1}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;