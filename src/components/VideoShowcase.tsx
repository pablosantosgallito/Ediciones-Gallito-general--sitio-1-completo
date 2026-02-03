import React from 'react';
import { Play, BookOpen, Sparkles, Star, Video, ExternalLink } from 'lucide-react';

export default function VideoShowcase() {
  const youtubeVideoId = '9-rMQI90gkg';
  const youtubeUrl = `https://www.youtube.com/watch?v=${youtubeVideoId}`;

  const openVideo = () => {
    window.open(youtubeUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-purple-500 via-blue-500 to-indigo-600">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 right-10 w-64 h-64 bg-purple-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-600 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-green-500 text-white px-6 py-2 rounded-full text-sm font-bold mb-6 shadow-lg animate-pulse">
              <Video className="w-5 h-5" />
              ¡Nuevo Video!
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Descubre Todo lo que{' '}
              <span className="text-gradient bg-gradient-to-r from-orange-400 via-yellow-300 to-orange-400 bg-clip-text text-transparent">
                Ediciones Gallito
              </span>
              {' '}Puede Hacer por Ti
            </h2>

            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              ¿Te gustaría conocer en detalle nuestras ofertas exclusivas y los diferentes tipos de libros que creamos por encargo?
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-2 border-orange-200 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-3 rounded-xl shadow-lg">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      En este video descubrirás:
                    </h3>
                  </div>
                </div>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 leading-relaxed">
                      <strong className="text-gray-900">Ofertas Especiales:</strong> Precios y promociones exclusivas que tenemos para ti
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 leading-relaxed">
                      <strong className="text-gray-900">Tipos de Libros:</strong> Conoce todos los formatos y estilos que podemos crear
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 leading-relaxed">
                      <strong className="text-gray-900">Proceso Creativo:</strong> Cómo transformamos tu idea en un libro profesional
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 leading-relaxed">
                      <strong className="text-gray-900">Casos de Éxito:</strong> Ejemplos reales de proyectos que hemos completado
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-green-500 p-8 rounded-2xl shadow-2xl text-center transform hover:scale-105 transition-all duration-300">
                <p className="text-white text-2xl font-bold mb-4">
                  ¡No te pierdas esta información valiosa!
                </p>
                <button
                  onClick={openVideo}
                  className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center gap-3 mx-auto group"
                >
                  <Play className="w-6 h-6 group-hover:animate-pulse" />
                  VER VIDEO EN YOUTUBE
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative">
              <div
                onClick={openVideo}
                className="relative cursor-pointer group"
              >
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform group-hover:scale-105 transition-all duration-300">
                  <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-orange-500/20 to-green-500/20 backdrop-blur-sm">
                    <div className="relative">
                      <div className="absolute inset-0 bg-white rounded-full blur-xl opacity-50 animate-pulse"></div>
                      <div className="relative bg-gradient-to-br from-orange-500 to-green-500 w-24 h-24 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300">
                        <Play className="w-12 h-12 text-white ml-2" />
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end">
                    <div className="p-6 w-full">
                      <div className="flex items-center justify-center gap-3 text-white">
                        <BookOpen className="w-6 h-6" />
                        <span className="font-bold text-lg">Ver en YouTube</span>
                        <ExternalLink className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -top-6 -right-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white px-6 py-3 rounded-full font-bold shadow-xl transform rotate-12 animate-bounce">
                  ¡Míralo Ya!
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-green-500 to-green-600 text-white p-4 rounded-full shadow-xl">
                <Sparkles className="w-8 h-8" />
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="inline-block bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border-2 border-green-200">
              <p className="text-lg text-gray-700 mb-2">
                <strong className="text-gray-900 text-xl">¿Listo para crear tu libro?</strong>
              </p>
              <p className="text-gray-600">
                Después de ver el video, contáctanos y empecemos a trabajar juntos
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .text-gradient {
          background-size: 200% auto;
          animation: gradientFlow 3s ease infinite;
        }

        @keyframes gradientFlow {
          0%, 100% {
            background-position: 0% center;
          }
          50% {
            background-position: 100% center;
          }
        }
      `}</style>
    </section>
  );
}
