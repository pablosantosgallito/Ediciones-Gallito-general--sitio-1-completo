import React from 'react';
import { Sparkles, BookOpen, FileText, Baby, GraduationCap, Heart, Calendar } from 'lucide-react';

export default function BookDesignService() {
  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-br from-primary-900 via-electric-900 to-primary-800">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-electric-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Diseño Profesional de Libros Digitales
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-white to-electric-200 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div className="order-2 lg:order-1">
            <div className="bg-gradient-to-br from-primary-600/90 to-electric-600/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 md:p-10">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6 text-white">
                  <Sparkles className="w-4 h-4" />
                  Servicio Profesional
                </div>

                <h3 className="text-3xl font-bold text-white mb-4">
                  ¿Quieres crear tu propio libro digital?
                </h3>

                <p className="text-lg text-white/90 mb-6 leading-relaxed">
                  En <span className="font-bold text-white">Ediciones Gallito</span>, transformamos tus ideas en
                  libros digitales profesionales de alta calidad. Ofrecemos diseño personalizado a precios accesibles
                  para todo tipo de contenidos.
                </p>

                <div className="glowing-text-gold text-2xl md:text-3xl font-bold text-center py-6 mb-6">
                  En Ediciones Gallito, creamos tu libro en menos de lo que canta un gallo
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h4 className="text-xl font-semibold text-white mb-4">Creamos todo tipo de libros:</h4>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                    <BookOpen className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white">Libros Electrónicos</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                    <FileText className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white">Formato E-PUB</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                    <FileText className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white">Catálogos Digitales</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                    <Baby className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white">Libros Infantiles</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                    <GraduationCap className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white">Tesis de Grado</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                    <Heart className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white">Historias y Anécdotas</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                    <Calendar className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white">Libros para Eventos</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                    <Sparkles className="w-5 h-5 text-white flex-shrink-0" />
                    <span className="text-white">Y mucho más...</span>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-xl text-white">
                <p className="text-lg font-semibold mb-3">
                  ✨ Diseño profesional a precios módicos
                </p>
                <p className="text-sm opacity-90 mb-4">
                  Deja que nuestro equipo de expertos transforme tu contenido en un libro digital impresionante.
                </p>
                <a
                  href="https://wa.me/598092284942?text=ESTOY%20INTERESADO%2FDA%20EN%20CREAR%20MI%20LIBRO%20DIGITAL-%20SOLICITO%20MAS%20INFORMACI%C3%93N"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-primary-600 px-6 py-3 rounded-lg font-bold hover:shadow-xl transition-all duration-300 w-full hover:scale-105 hover:bg-primary-50 block text-center"
                >
                  Solicitar Cotización
                </a>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center items-center">
            <div className="relative w-full max-w-md">
              <div className="book-3d">
                <div className="book-container">
                  <div className="book">
                    <div className="book-spine"></div>
                    <div className="book-front">
                      <div className="book-cover-content">
                        <div className="text-white text-center p-6">
                          <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-90" />
                          <div className="text-2xl font-bold mb-2">Tu Libro</div>
                          <div className="text-sm opacity-75">Ediciones Gallito</div>
                        </div>
                      </div>
                    </div>
                    <div className="book-back"></div>
                    <div className="book-top"></div>
                    <div className="book-bottom"></div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-10 -right-10 w-24 h-24 bg-electric-400 rounded-full flex items-center justify-center shadow-xl animate-bounce">
                <Sparkles className="w-12 h-12 text-white" />
              </div>

              <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-primary-400 rounded-full flex items-center justify-center shadow-xl animate-bounce" style={{ animationDelay: '0.5s' }}>
                <Heart className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 10px rgba(139, 92, 246, 0.8),
                         0 0 20px rgba(139, 92, 246, 0.6),
                         0 0 30px rgba(14, 165, 233, 0.4),
                         0 0 40px rgba(14, 165, 233, 0.3);
            color: #8b5cf6;
          }
          50% {
            text-shadow: 0 0 20px rgba(139, 92, 246, 1),
                         0 0 30px rgba(139, 92, 246, 0.8),
                         0 0 40px rgba(14, 165, 233, 0.6),
                         0 0 50px rgba(14, 165, 233, 0.4);
            color: #7c3aed;
          }
        }

        .glowing-text {
          animation: glow 2s ease-in-out infinite;
          background: linear-gradient(45deg, #8b5cf6, #0ea5e9, #8b5cf6);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          animation: glow 2s ease-in-out infinite, gradientShift 3s ease infinite;
        }

        .glowing-text-white {
          animation: glowWhite 2s ease-in-out infinite;
          background: linear-gradient(45deg, #fff, #e0f2fe, #fff);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          animation: glowWhite 2s ease-in-out infinite, gradientShift 3s ease infinite;
        }

        @keyframes glowWhite {
          0%, 100% {
            text-shadow: 0 0 10px rgba(255, 255, 255, 0.8),
                         0 0 20px rgba(255, 255, 255, 0.6),
                         0 0 30px rgba(224, 242, 254, 0.4),
                         0 0 40px rgba(224, 242, 254, 0.3);
            color: #fff;
          }
          50% {
            text-shadow: 0 0 20px rgba(255, 255, 255, 1),
                         0 0 30px rgba(255, 255, 255, 0.8),
                         0 0 40px rgba(224, 242, 254, 0.6),
                         0 0 50px rgba(224, 242, 254, 0.4);
            color: #e0f2fe;
          }
        }

        .glowing-text-gold {
          animation: glowGold 2s ease-in-out infinite;
          background: linear-gradient(45deg, #fbbf24, #10b981, #f59e0b, #059669, #fbbf24);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          animation: glowGold 2s ease-in-out infinite, gradientShift 3s ease infinite;
        }

        @keyframes glowGold {
          0%, 100% {
            text-shadow: 0 0 10px rgba(251, 191, 36, 0.8),
                         0 0 20px rgba(16, 185, 129, 0.6),
                         0 0 30px rgba(245, 158, 11, 0.4),
                         0 0 40px rgba(5, 150, 105, 0.3);
            color: #fbbf24;
          }
          50% {
            text-shadow: 0 0 20px rgba(16, 185, 129, 1),
                         0 0 30px rgba(251, 191, 36, 0.8),
                         0 0 40px rgba(5, 150, 105, 0.6),
                         0 0 50px rgba(245, 158, 11, 0.4);
            color: #10b981;
          }
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes rotateBook {
          0% {
            transform: perspective(1000px) rotateY(0deg) rotateX(5deg);
          }
          50% {
            transform: perspective(1000px) rotateY(180deg) rotateX(5deg);
          }
          100% {
            transform: perspective(1000px) rotateY(360deg) rotateX(5deg);
          }
        }

        .book-3d {
          perspective: 1000px;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 400px;
        }

        .book-container {
          transform-style: preserve-3d;
          animation: rotateBook 8s linear infinite;
        }

        .book {
          width: 200px;
          height: 280px;
          position: relative;
          transform-style: preserve-3d;
        }

        .book-front,
        .book-back,
        .book-spine,
        .book-top,
        .book-bottom {
          position: absolute;
          background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%);
        }

        .book-front,
        .book-back {
          width: 200px;
          height: 280px;
        }

        .book-front {
          transform: translateZ(20px);
          box-shadow: 0 0 30px rgba(139, 92, 246, 0.5);
        }

        .book-back {
          transform: translateZ(-20px) rotateY(180deg);
          background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #0369a1 100%);
        }

        .book-spine {
          width: 40px;
          height: 280px;
          left: -20px;
          transform: rotateY(-90deg) translateZ(180px);
          background: linear-gradient(180deg, #5b21b6 0%, #6d28d9 50%, #5b21b6 100%);
        }

        .book-top {
          width: 200px;
          height: 40px;
          top: -20px;
          transform: rotateX(90deg) translateZ(260px);
          background: linear-gradient(90deg, #8b5cf6 0%, #7c3aed 100%);
        }

        .book-bottom {
          width: 200px;
          height: 40px;
          bottom: -20px;
          transform: rotateX(-90deg) translateZ(20px);
          background: linear-gradient(90deg, #8b5cf6 0%, #7c3aed 100%);
        }

        .book-cover-content {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.9) 0%, rgba(124, 58, 237, 0.9) 100%);
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-radius: 4px;
        }
      `}</style>
    </section>
  );
}
