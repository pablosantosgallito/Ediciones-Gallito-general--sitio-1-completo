import { BookOpen, Sparkles, Zap, Star } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-950 via-electric-950 to-primary-900 pt-20 overflow-hidden" role="main" aria-label="Sección principal">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-electric-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>

        <Star className="absolute top-20 right-20 w-6 h-6 text-gold-400 animate-pulse" />
        <Star className="absolute bottom-40 left-20 w-4 h-4 text-electric-300 animate-pulse animation-delay-2000" />
        <Star className="absolute top-40 left-40 w-5 h-5 text-primary-400 animate-pulse animation-delay-4000" />
        <Sparkles className="absolute bottom-20 right-40 w-6 h-6 text-primary-400 animate-pulse animation-delay-1000" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-800/80 to-electric-800/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-glow mb-6 animate-fade-in border border-gold-400/30">
            <Sparkles className="w-5 h-5 text-gold-400 animate-pulse" />
            <span className="text-sm font-medium text-gold-200">Editorial Digital de Excelencia</span>
            <Zap className="w-4 h-4 text-electric-400" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="bg-gradient-to-r from-gold-400 via-gold-200 to-gold-400 bg-clip-text text-transparent">
              EDICIONES GALLITO
            </span>
            <span className="block bg-gradient-to-r from-primary-400 via-electric-400 to-primary-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(139,92,246,0.5)] text-3xl md:text-5xl mt-4">
              Editorial Digital de Libros Transformadores
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white mb-4 animate-fade-in-up animation-delay-200">
            Más de 500 libros digitales que <span className="text-electric-300 font-semibold">inspiran</span>, <span className="text-primary-300 font-semibold">educan</span> y <span className="text-gold-300 font-semibold">transforman</span> vidas.
          </p>
          <p className="text-lg text-gray-300 mb-8 animate-fade-in-up animation-delay-300">
            Descubre nuestra colección exclusiva de desarrollo personal, ficción, educación y más. Acceso inmediato y precios justos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-400">
            <button
              onClick={() => scrollToSection('catalog')}
              className="bg-gradient-to-r from-electric-500 to-primary-600 text-white px-8 py-4 rounded-xl hover:from-electric-400 hover:to-primary-500 transition-all duration-300 font-bold text-lg shadow-glow-electric hover:shadow-glow-lg transform hover:-translate-y-1 hover:scale-105 flex items-center gap-2 border border-electric-400/50"
            >
              <BookOpen className="w-5 h-5" />
              Explorar Catálogo
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="bg-gradient-to-r from-primary-500 to-electric-600 text-white px-8 py-4 rounded-xl hover:from-primary-400 hover:to-electric-500 transition-all duration-300 font-bold text-lg shadow-glow hover:shadow-glow-lg transform hover:-translate-y-1 hover:scale-105 border border-primary-400/50"
            >
              Conocer Más
              <Zap className="inline w-4 h-4 ml-2" />
            </button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-up animation-delay-600">
            <div className="text-center animated-border-glow-fast bg-primary-900/50 backdrop-blur-sm p-6 rounded-xl border border-primary-500/30 shadow-glow hover:shadow-glow-lg transition-all">
              <div className="text-4xl font-bold bg-gradient-to-r from-gold-400 to-gold-200 bg-clip-text text-transparent mb-2">500+</div>
              <div className="text-gray-300">Títulos Disponibles</div>
            </div>
            <div className="text-center animated-border-glow-fast bg-electric-900/50 backdrop-blur-sm p-6 rounded-xl border border-electric-500/30 shadow-glow-electric hover:shadow-glow-lg transition-all">
              <div className="text-4xl font-bold bg-gradient-to-r from-electric-400 to-electric-200 bg-clip-text text-transparent mb-2">50K+</div>
              <div className="text-gray-300">Lectores Felices</div>
            </div>
            <div className="text-center animated-border-glow-fast bg-primary-900/50 backdrop-blur-sm p-6 rounded-xl border border-primary-500/30 shadow-glow hover:shadow-glow-lg transition-all">
              <div className="text-4xl font-bold bg-gradient-to-r from-primary-400 to-primary-200 bg-clip-text text-transparent mb-2">200+</div>
              <div className="text-gray-300">Autores</div>
            </div>
            <div className="text-center animated-border-glow-fast bg-gradient-to-br from-primary-900/50 to-electric-900/50 backdrop-blur-sm p-6 rounded-xl border border-gold-500/30 shadow-glow-gold hover:shadow-glow-lg transition-all">
              <div className="text-4xl font-bold bg-gradient-to-r from-gold-400 via-primary-400 to-electric-400 bg-clip-text text-transparent mb-2">24/7</div>
              <div className="text-gray-300">Acceso Inmediato</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
