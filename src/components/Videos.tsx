import React, { useState } from 'react';
import { Play } from 'lucide-react';

const Videos = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleVideoPlay = () => {
    setIsPlaying(true);
  };

  return (
    <section id="videos" className="py-20 bg-[#fffaf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-[#f4c8af] mb-12 font-titulos">
          Confira os Vídeos sobre Nossas Massagens!
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-video rounded-lg overflow-hidden shadow-xl">
            <video
              width="100%"
              height="100%"
              controls
              className="w-full h-full"
              onPlay={handleVideoPlay}
            >
              <source src="https://res.cloudinary.com/dew0u8nyx/video/upload/v1771956124/RaiDay_SPA_-_Editado_lxvehj.mp4" type="video/mp4" />
              Seu navegador não suporta a reprodução de vídeos.
            </video>

            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-[#f4c8af] bg-opacity-90 rounded-full p-6 shadow-lg hover:bg-opacity-100 transition-all duration-300 pointer-events-auto cursor-pointer"
                     onClick={(e) => {
                       e.preventDefault();
                       const video = e.currentTarget.parentElement?.parentElement?.querySelector('video') as HTMLVideoElement;
                       if (video) {
                         video.play();
                         handleVideoPlay();
                       }
                     }}>
                  <Play className="text-[#2b2b2b] w-8 h-8 ml-1" fill="currentColor" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Videos;