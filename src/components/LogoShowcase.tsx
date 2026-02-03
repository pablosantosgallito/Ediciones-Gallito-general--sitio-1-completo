import { Sparkles, Star, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function LogoShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [isVisible]);
  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-primary-900 via-electric-900 to-primary-950 relative overflow-hidden">
      <style>{`
        @keyframes dramaticLogoZoom {
          0% {
            transform: scale(0.1) rotate(-360deg);
            opacity: 0;
            filter: brightness(15) blur(30px) drop-shadow(0 0 250px rgba(251,191,36,1)) drop-shadow(0 0 200px rgba(255,255,255,1));
          }
          20% {
            transform: scale(0.3) rotate(-180deg);
            opacity: 0.4;
            filter: brightness(12) blur(25px) drop-shadow(0 0 220px rgba(251,191,36,1));
          }
          40% {
            transform: scale(0.7) rotate(-45deg);
            opacity: 0.8;
            filter: brightness(8) blur(15px) drop-shadow(0 0 200px rgba(251,191,36,1));
          }
          60% {
            transform: scale(1.8) rotate(25deg);
            opacity: 1;
            filter: brightness(6) blur(8px) drop-shadow(0 0 180px rgba(251,191,36,1)) drop-shadow(0 0 120px rgba(139,92,246,1));
          }
          75% {
            transform: scale(0.75) rotate(-10deg);
            filter: brightness(3) blur(3px) drop-shadow(0 0 140px rgba(251,191,36,0.9));
          }
          88% {
            transform: scale(1.15) rotate(5deg);
            filter: brightness(2) blur(0px) drop-shadow(0 0 110px rgba(251,191,36,0.8));
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
            filter: brightness(1.2) drop-shadow(0 0 80px rgba(251,191,36,0.7));
          }
        }

        @keyframes continuousGlow {
          0%, 100% {
            filter: drop-shadow(0 0 60px rgba(251,191,36,0.6)) drop-shadow(0 0 40px rgba(139,92,246,0.4));
          }
          50% {
            filter: drop-shadow(0 0 120px rgba(251,191,36,1)) drop-shadow(0 0 80px rgba(139,92,246,0.8)) drop-shadow(0 0 40px rgba(255,255,255,0.5));
          }
        }

        @keyframes twoSpins {
          0% {
            transform: scale(1) rotate(0deg);
          }
          15% {
            transform: scale(1.08) rotate(180deg);
          }
          35% {
            transform: scale(1.15) rotate(360deg);
          }
          50% {
            transform: scale(1.08) rotate(540deg);
          }
          70% {
            transform: scale(1.12) rotate(630deg);
          }
          85% {
            transform: scale(1.05) rotate(690deg);
          }
          100% {
            transform: scale(1) rotate(720deg);
          }
        }

        @keyframes explosiveSparkBurst {
          0%, 100% {
            transform: scale(0) rotate(0deg) translate(0, 0);
            opacity: 0;
          }
          6% {
            opacity: 1;
            transform: scale(0.8) rotate(180deg) translate(40px, 40px);
          }
          15% {
            opacity: 1;
            transform: scale(1.5) rotate(540deg) translate(80px, 80px);
          }
          30% {
            transform: scale(3) rotate(1080deg) translate(150px, 150px);
            opacity: 0;
          }
          30.1%, 100% {
            transform: scale(0) rotate(0deg) translate(0, 0);
            opacity: 0;
          }
        }

        @keyframes explosiveRing {
          0% {
            transform: scale(0.3);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          40% {
            opacity: 0.9;
          }
          100% {
            transform: scale(3.5);
            opacity: 0;
          }
        }

        @keyframes massiveExplosionFlash {
          0% {
            opacity: 0;
            transform: scale(0.1);
            background: radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(251,191,36,0.7) 50%, transparent 100%);
          }
          30% {
            opacity: 1;
            transform: scale(1.2);
            background: radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(251,191,36,1) 30%, rgba(139,92,246,0.5) 70%, transparent 100%);
          }
          60% {
            opacity: 0.7;
            transform: scale(1.8);
          }
          100% {
            opacity: 0;
            transform: scale(2.5);
            background: radial-gradient(circle, transparent 0%, transparent 100%);
          }
        }

        .dramatic-logo-zoom {
          animation: dramaticLogoZoom 3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .continuous-glow {
          animation: continuousGlow 3s ease-in-out 3.5s infinite;
        }

        .two-spins {
          animation: twoSpins 3s cubic-bezier(0.34, 1.56, 0.64, 1) 3.5s forwards;
        }

        .explosive-spark-burst {
          animation: explosiveSparkBurst 5s cubic-bezier(0.34, 1.56, 0.64, 1) infinite;
        }

        .explosive-ring {
          animation: explosiveRing 2.5s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .massive-explosion-flash {
          animation: massiveExplosionFlash 1.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
      `}</style>

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-electric-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>

        <Star className="absolute top-10 right-40 w-6 h-6 text-gold-400 animate-pulse" aria-hidden="true" />
        <Star className="absolute bottom-10 left-40 w-5 h-5 text-electric-300 animate-pulse animation-delay-2000" aria-hidden="true" />
        <Sparkles className="absolute top-1/2 right-20 w-6 h-6 text-primary-400 animate-pulse animation-delay-4000" aria-hidden="true" />
        <Sparkles className="absolute top-1/3 left-20 w-5 h-5 text-primary-400 animate-pulse animation-delay-1000" aria-hidden="true" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-800/80 to-electric-800/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-glow mb-8 animate-fade-in border border-gold-400/30">
            <Sparkles className="w-5 h-5 text-gold-400 animate-pulse" />
            <span className="text-sm font-medium text-gold-200">Editorial de Excelencia</span>
          </div>

          <div className="relative flex items-center justify-center py-12">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 via-electric-500/20 to-primary-400/20 rounded-full blur-3xl animate-pulse"></div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <Zap className="w-32 h-32 text-gold-400 explosive-spark-burst" style={{ animationDelay: '0.1s' }} />
            </div>
            <div className="absolute top-1/4 left-1/4">
              <Star className="w-28 h-28 text-electric-400 explosive-spark-burst" style={{ animationDelay: '0.3s' }} />
            </div>
            <div className="absolute bottom-1/4 right-1/4">
              <Star className="w-28 h-28 text-primary-400 explosive-spark-burst" style={{ animationDelay: '0.25s' }} />
            </div>
            <div className="absolute top-1/3 right-1/3">
              <Sparkles className="w-24 h-24 text-gold-300 explosive-spark-burst" style={{ animationDelay: '0.4s' }} />
            </div>
            <div className="absolute bottom-1/3 left-1/3">
              <Sparkles className="w-24 h-24 text-electric-300 explosive-spark-burst" style={{ animationDelay: '0.5s' }} />
            </div>
            <div className="absolute top-2/3 right-1/2">
              <Star className="w-20 h-20 text-primary-300 explosive-spark-burst" style={{ animationDelay: '0.35s' }} />
            </div>

            <div className="relative z-10">
              <div className={`rounded-full border-8 border-gold-400 p-4 bg-gradient-to-br from-gold-200 via-gold-300 to-gold-400 shadow-2xl shadow-gold-500/50 overflow-hidden ${isVisible ? 'two-spins' : ''}`}>
                <img
                  src="/ediciones_gallito_logo.png"
                  alt="Logo oficial de Ediciones Gallito - Editorial Digital que inspira, educa y transforma vidas con libros de calidad"
                  className={`w-96 h-96 object-cover rounded-full dramatic-logo-zoom continuous-glow ${isVisible ? 'two-spins' : ''}`}
                  loading="eager"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 animate-fade-in-up animation-delay-400">
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              <span className="text-electric-300 font-semibold">Inspirando</span> a lectores,
              <span className="text-primary-300 font-semibold"> educando</span> mentes,
              <span className="text-gold-300 font-semibold"> transformando</span> vidas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
