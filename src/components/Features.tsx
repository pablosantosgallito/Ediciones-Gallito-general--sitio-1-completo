import { Download, Shield, Clock, Zap, Globe, HeadphonesIcon } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Download,
      title: 'Descarga Instantánea',
      description: 'Accede a tus libros inmediatamente después de la compra. Sin esperas, sin complicaciones.',
      gradient: 'from-primary-500 to-electric-500',
      glow: 'shadow-glow',
    },
    {
      icon: Shield,
      title: 'Compra Segura',
      description: 'Tus datos están protegidos con encriptación de última generación. Paga con confianza.',
      gradient: 'from-electric-500 to-primary-500',
      glow: 'shadow-glow-electric',
    },
    {
      icon: Clock,
      title: 'Acceso 24/7',
      description: 'Lee cuando quieras, donde quieras. Tus libros siempre disponibles en la nube.',
      gradient: 'from-primary-500 to-electric-500',
      glow: 'shadow-glow',
    },
    {
      icon: Zap,
      title: 'Actualizaciones Gratuitas',
      description: 'Recibe las actualizaciones de tus libros sin costo adicional. Siempre la versión más reciente.',
      gradient: 'from-gold-400 to-electric-500',
      glow: 'shadow-glow-gold',
    },
    {
      icon: Globe,
      title: 'Multiplataforma',
      description: 'Compatible con todos tus dispositivos: móvil, tablet, computadora y e-readers.',
      gradient: 'from-primary-500 to-electric-500',
      glow: 'shadow-glow',
    },
    {
      icon: HeadphonesIcon,
      title: 'Soporte Dedicado',
      description: 'Nuestro equipo está aquí para ayudarte. Respuesta rápida a todas tus consultas.',
      gradient: 'from-electric-500 to-primary-600',
      glow: 'shadow-glow-electric',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary-950 via-electric-950 to-primary-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-gold-400 via-electric-300 to-primary-400 bg-clip-text text-transparent">
              ¿Por Qué Elegirnos?
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Ofrecemos la mejor experiencia en lectura digital con beneficios exclusivos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`animated-border-glow bg-gradient-to-br from-primary-900/80 to-electric-900/80 backdrop-blur-sm p-8 rounded-xl ${feature.glow} hover:shadow-glow-lg transition-all duration-300 transform hover:-translate-y-2 border border-primary-500/30 hover:border-electric-400/50`}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center mb-6 ${feature.glow} animate-pulse-glow`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
