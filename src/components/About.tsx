import { Target, Heart, Users, Award, Sparkles } from 'lucide-react';

export default function About() {
  const title = "Sobre Ediciones Gallito";

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-primary-950 via-electric-950 to-primary-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(16,185,129,0.1),transparent_50%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="inline-block">
                {title.split('').map((char, index) => (
                  <span
                    key={index}
                    className="letter-glow inline-block"
                    style={{
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
            </h2>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Somos una editorial digital comprometida con la difusión del conocimiento y la cultura.
              Desde nuestra fundación, hemos trabajado incansablemente para ofrecer libros de la más
              alta calidad a lectores de todo el mundo hispanohablante.
            </p>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              Creemos en el <span className="text-electric-300 font-semibold">poder transformador</span> de la lectura y en la democratización del acceso
              a la cultura. Por eso, seleccionamos cuidadosamente cada título de nuestro catálogo,
              asegurándonos de ofrecer contenido valioso, relevante y de excelencia editorial.
            </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Nuestra plataforma digital permite a los autores llegar a más lectores, mientras
              ofrecemos a nuestros clientes precios justos, acceso inmediato y una experiencia
              de lectura superior en todos los dispositivos.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3 bg-primary-900/50 backdrop-blur-sm p-4 rounded-xl border border-primary-500/30 hover:border-electric-400/50 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-electric-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-glow">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Misión</h3>
                  <p className="text-sm text-gray-300">Democratizar el acceso a la cultura</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-electric-900/50 backdrop-blur-sm p-4 rounded-xl border border-electric-500/30 hover:border-primary-400/50 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-electric-500 to-primary-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-glow-electric">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Valores</h3>
                  <p className="text-sm text-gray-300">Calidad, integridad y pasión</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-primary-900/50 backdrop-blur-sm p-4 rounded-xl border border-primary-500/30 hover:border-electric-400/50 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-electric-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-glow">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Comunidad</h3>
                  <p className="text-sm text-gray-300">50,000+ lectores activos</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-gradient-to-br from-primary-900/50 to-electric-900/50 backdrop-blur-sm p-4 rounded-xl border border-gold-500/30 hover:border-gold-400/50 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-electric-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-glow-gold">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Experiencia</h3>
                  <p className="text-sm text-gray-300">Más de 10 años en el sector</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-glow-lg border-2 border-primary-500/50">
              <img
                src="https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Persona leyendo libros digitales en biblioteca moderna - Ediciones Gallito editorial digital"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-gold-500 to-electric-600 text-white p-8 rounded-xl shadow-glow-gold max-w-xs border border-gold-400/50">
              <Sparkles className="absolute top-2 right-2 w-5 h-5 text-gold-200 animate-pulse" />
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-lg font-medium">Años impulsando la lectura digital</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
