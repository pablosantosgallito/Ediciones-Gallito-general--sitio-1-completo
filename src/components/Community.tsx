import { Users, Smartphone, ArrowRight } from 'lucide-react';

export default function Community() {
  return (
    <section id="comunidad" className="py-20 bg-gradient-to-br from-primary-600 via-electric-600 to-primary-700 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(236,72,153,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.2),transparent_40%)]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-400 to-electric-500 rounded-full mb-4 shadow-glow">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-gold-400 via-gold-300 to-amber-200 bg-clip-text text-transparent inline-block animate-explosive-title">
              Únete a Nuestra Comunidad
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Forma parte de la familia Ediciones Gallito y recibe contenido exclusivo,
            actualizaciones y beneficios especiales
          </p>
        </div>

        <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-600 rounded-3xl p-8 md:p-12 shadow-glow">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white/90 rounded-lg flex items-center justify-center shadow-lg">
                  <ArrowRight className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Acceso Prioritario
                  </h3>
                  <p className="text-gray-50">
                    Sé el primero en conocer nuestros nuevos lanzamientos y promociones exclusivas
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white/90 rounded-lg flex items-center justify-center shadow-lg">
                  <Smartphone className="w-6 h-6 text-electric-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Contenido Exclusivo
                  </h3>
                  <p className="text-gray-50">
                    Recursos adicionales, tips de estudio y material complementario para tus libros
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-white/90 rounded-lg flex items-center justify-center shadow-lg">
                  <Users className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    Comunidad Activa
                  </h3>
                  <p className="text-gray-50">
                    Conecta con otros lectores, comparte experiencias y crece junto a nosotros
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary-700 via-primary-800 to-primary-700 rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Escanea el Código QR
                  </h3>
                  <p className="text-primary-100">
                    Únete en segundos desde tu celular
                  </p>
                </div>

                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-300 to-electric-400 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative bg-white p-6 rounded-2xl border-4 border-primary-300 shadow-glow">
                    <img
                      src="/whatsapp_image_2025-11-16_at_12.06.56_pm.jpeg"
                      alt="Código QR - Comunidad Ediciones Gallito"
                      className="w-full h-auto"
                    />
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-sm text-primary-100 mb-2">
                    O guarda el código y escanéalo después
                  </p>
                  <a
                    href="/whatsapp_image_2025-11-16_at_12.06.56_pm.jpeg"
                    download
                    className="inline-flex items-center text-white hover:text-primary-100 font-semibold"
                  >
                    Descargar código QR
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-primary-500/30">
                  <p className="text-center text-primary-50 mb-4">
                    También puedes unirte a la Comunidad de Ediciones Gallito dando clic en este enlace:
                  </p>
                  <a
                    href="https://wa.link/kvj5qt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl hover:from-green-400 hover:to-green-500 transition-all duration-300 font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 mx-auto max-w-xs"
                  >
                    <Smartphone className="w-5 h-5" />
                    Unirse por WhatsApp
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-400 rounded-full opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-electric-400 rounded-full opacity-30 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
