import { Menu, X, Sparkles, LogOut, Shield } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleAdminClick = () => {
    window.location.hash = '#/admin';
    setIsMenuOpen(false);
  };

  const handleLoginClick = () => {
    window.location.hash = '#/login';
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    await signOut();
    window.location.hash = '';
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-primary-900 via-primary-800 to-electric-900 shadow-glow backdrop-blur-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollToSection('hero')} role="banner">
            <div className="relative">
              <img
                src="/ediciones_gallito_logo.png"
                alt="Logo de Ediciones Gallito - Editorial Digital de Libros Transformadores"
                className="w-12 h-12 rounded-full ring-2 ring-primary-400 group-hover:ring-4 transition-all duration-300 shadow-glow"
              />
              <Sparkles className="w-4 h-4 text-primary-400 absolute -top-1 -right-1 animate-pulse" aria-hidden="true" />
            </div>
            <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-gold-400 via-gold-200 to-gold-400 bg-clip-text text-transparent">
              EDICIONES GALLITO
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8" role="navigation" aria-label="Navegación principal">
            <button onClick={() => scrollToSection('catalog')} className="text-white hover:text-gold-400 transition-all font-medium relative group">
              <span className="relative z-10">Catálogo</span>
              <span className="absolute inset-0 bg-gold-400/0 group-hover:bg-gold-400/20 rounded-lg blur transition-all"></span>
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-electric-300 transition-all font-medium relative group">
              <span className="relative z-10">Nosotros</span>
              <span className="absolute inset-0 bg-electric-400/0 group-hover:bg-electric-400/20 rounded-lg blur transition-all"></span>
            </button>
            <button onClick={() => scrollToSection('comunidad')} className="text-white hover:text-gold-400 transition-all font-medium relative group">
              <span className="relative z-10">Comunidad</span>
              <span className="absolute inset-0 bg-gold-400/0 group-hover:bg-gold-400/20 rounded-lg blur transition-all"></span>
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-white hover:text-primary-300 transition-all font-medium relative group">
              <span className="relative z-10">Testimonios</span>
              <span className="absolute inset-0 bg-primary-400/0 group-hover:bg-primary-400/20 rounded-lg blur transition-all"></span>
            </button>
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-electric-500 to-primary-600 text-white px-6 py-2 rounded-lg hover:from-electric-400 hover:to-primary-500 transition-all font-medium shadow-glow-electric hover:shadow-glow-lg">
              Contacto
            </button>
            {!user && (
              <button onClick={handleLoginClick} className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-2 rounded-lg hover:from-amber-400 hover:to-orange-500 transition-all font-medium shadow-glow-electric hover:shadow-glow-lg">
                <Shield className="w-4 h-4" />
                Admin
              </button>
            )}
            {user && isAdmin && (
              <>
                <button onClick={handleAdminClick} className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg hover:from-green-400 hover:to-emerald-500 transition-all font-medium shadow-glow-electric hover:shadow-glow-lg">
                  <Shield className="w-4 h-4" />
                  Administración
                </button>
                <button onClick={handleLogout} className="flex items-center gap-2 text-white hover:text-red-400 transition-all font-medium">
                  <LogOut className="w-4 h-4" />
                  Salir
                </button>
              </>
            )}
          </nav>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4 bg-primary-900/50 rounded-lg p-4 backdrop-blur-lg">
            <button onClick={() => scrollToSection('catalog')} className="text-left text-white hover:text-gold-400 transition-colors font-medium py-2">
              Catálogo
            </button>
            <button onClick={() => scrollToSection('about')} className="text-left text-white hover:text-electric-300 transition-colors font-medium py-2">
              Nosotros
            </button>
            <button onClick={() => scrollToSection('comunidad')} className="text-left text-white hover:text-gold-400 transition-colors font-medium py-2">
              Comunidad
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-left text-white hover:text-primary-300 transition-colors font-medium py-2">
              Testimonios
            </button>
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-electric-500 to-primary-600 text-white px-6 py-2 rounded-lg hover:from-electric-400 hover:to-primary-500 transition-all font-medium text-left shadow-glow-electric">
              Contacto
            </button>
            {!user && (
              <button onClick={handleLoginClick} className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-2 rounded-lg hover:from-amber-400 hover:to-orange-500 transition-all font-medium shadow-glow-electric">
                <Shield className="w-4 h-4" />
                Admin
              </button>
            )}
            {user && isAdmin && (
              <>
                <button onClick={handleAdminClick} className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-lg hover:from-green-400 hover:to-emerald-500 transition-all font-medium shadow-glow-electric">
                  <Shield className="w-4 h-4" />
                  Administración
                </button>
                <button onClick={handleLogout} className="flex items-center gap-2 text-white hover:text-red-400 transition-all font-medium py-2">
                  <LogOut className="w-4 h-4" />
                  Salir
                </button>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
