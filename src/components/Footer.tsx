import { Facebook, Twitter, Instagram, Linkedin, Mail, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-primary-950 via-electric-950 to-primary-900 text-gray-300 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_70%)]"></div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <img
                  src="/ediciones_gallito_logo.png"
                  alt="Logo de Ediciones Gallito - Editorial Digital"
                  className="w-10 h-10 rounded-full ring-2 ring-primary-400 shadow-glow"
                />
                <Sparkles className="w-3 h-3 text-primary-400 absolute -top-1 -right-1 animate-pulse" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-gold-400 via-gold-200 to-gold-400 bg-clip-text text-transparent">
                EDICIONES GALLITO
              </span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Tu editorial digital de confianza. Libros de calidad al alcance de todos.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar página de Facebook de Ediciones Gallito"
                className="w-10 h-10 bg-primary-900/50 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-primary-600 hover:to-electric-600 transition-all border border-primary-500/30 hover:border-electric-400/50 hover:shadow-glow"
              >
                <Facebook className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar perfil de Twitter de Ediciones Gallito"
                className="w-10 h-10 bg-primary-900/50 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-electric-600 hover:to-primary-600 transition-all border border-primary-500/30 hover:border-primary-400/50 hover:shadow-glow-electric"
              >
                <Twitter className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar perfil de Instagram de Ediciones Gallito"
                className="w-10 h-10 bg-primary-900/50 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-primary-600 hover:to-electric-600 transition-all border border-primary-500/30 hover:border-primary-400/50 hover:shadow-glow"
              >
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar perfil de LinkedIn de Ediciones Gallito"
                className="w-10 h-10 bg-primary-900/50 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-gold-500 hover:to-electric-600 transition-all border border-primary-500/30 hover:border-gold-400/50 hover:shadow-glow-gold"
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 bg-gradient-to-r from-electric-400 to-primary-400 bg-clip-text text-transparent">Navegación</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="hover:text-electric-300 transition-colors text-left"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('catalog')}
                  className="hover:text-electric-300 transition-colors text-left"
                >
                  Catálogo
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="hover:text-primary-300 transition-colors text-left"
                >
                  Sobre Nosotros
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('testimonials')}
                  className="hover:text-primary-300 transition-colors text-left"
                >
                  Testimonios
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-gold-300 transition-colors text-left"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 bg-gradient-to-r from-primary-400 to-electric-400 bg-clip-text text-transparent">Categorías</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-electric-300 transition-colors">
                  Escritura Creativa
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-300 transition-colors">
                  Aventura
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-300 transition-colors">
                  Gastronomía
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-electric-300 transition-colors">
                  Autoayuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-300 transition-colors">
                  Historia
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 bg-gradient-to-r from-gold-400 to-primary-400 bg-clip-text text-transparent">Ayuda</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-electric-300 transition-colors">
                  Preguntas Frecuentes
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-300 transition-colors">
                  Métodos de Pago
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-300 transition-colors">
                  Política de Devoluciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-electric-300 transition-colors">
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-300 transition-colors">
                  Privacidad
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-800/50 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} EDICIONES GALLITO. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Mail className="w-4 h-4 text-electric-400" />
              <a href="mailto:contacto@edicionesgallito.com" className="hover:text-electric-300 transition-colors">
                contacto@edicionesgallito.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
