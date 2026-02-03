import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Shield } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useRateLimit } from '../hooks/useRateLimit';
import {
  sanitizeInput,
  sanitizeEmail,
  validateEmail,
  validateName,
  validateMessage,
  detectSuspiciousPatterns,
} from '../utils/security';

export default function Contact() {
  const title = "Contáctanos";

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const rateLimit = useRateLimit({
    key: 'contact_form',
    maxAttempts: 3,
    windowMs: 5 * 60 * 1000, // 5 minutos
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    if (!rateLimit.canAttempt()) {
      setSubmitMessage(
        `Por favor espera ${rateLimit.remainingTime} segundos antes de enviar otro mensaje.`
      );
      setIsSubmitting(false);
      return;
    }

    try {
      rateLimit.recordAttempt();

      const name = sanitizeInput(formData.name);
      const email = sanitizeEmail(formData.email);
      const subject = sanitizeInput(formData.subject);
      const message = sanitizeInput(formData.message);

      if (!validateName(name)) {
        setSubmitMessage('Por favor ingresa un nombre válido (2-100 caracteres, solo letras).');
        setIsSubmitting(false);
        return;
      }

      if (!validateEmail(email)) {
        setSubmitMessage('Por favor ingresa un email válido.');
        setIsSubmitting(false);
        return;
      }

      if (!validateMessage(message)) {
        setSubmitMessage('El mensaje debe tener entre 10 y 5000 caracteres.');
        setIsSubmitting(false);
        return;
      }

      if (detectSuspiciousPatterns(name) || detectSuspiciousPatterns(subject) || detectSuspiciousPatterns(message)) {
        setSubmitMessage('Se detectó contenido no permitido en tu mensaje.');
        setIsSubmitting(false);
        return;
      }

      const messageData = {
        name,
        email,
        subject,
        message,
      };

      const { error } = await supabase
        .from('contact_messages')
        .insert([messageData]);

      if (error) {
        setSubmitMessage('Hubo un error al enviar tu mensaje. Por favor intenta nuevamente.');
        return;
      }

      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact-email`;
      const headers = {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      };

      const emailResponse = await fetch(apiUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name: messageData.name,
          email: messageData.email,
          message: `Asunto: ${messageData.subject}\n\n${messageData.message}`,
        }),
      });

      if (!emailResponse.ok) {
        console.error('Failed to send email notification');
      }

      setSubmitMessage('¡Gracias por tu mensaje! Te responderemos pronto.');
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setSubmitMessage('');
      }, 5000);
    } catch (error) {
      setSubmitMessage('Hubo un error al enviar tu mensaje. Por favor intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    let sanitizedValue = value;
    if (name === 'email') {
      sanitizedValue = value.toLowerCase();
    }

    if (value.length <= 5000) {
      setFormData({
        ...formData,
        [name]: sanitizedValue,
      });
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-primary-950 via-electric-950 to-primary-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(14,165,233,0.1),transparent_50%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="inline-block">
              {title.split('').map((char, index) => (
                <span
                  key={index}
                  className="letter-glow-contact inline-block"
                  style={{
                    animationDelay: `${index * 0.08}s`
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Estamos aquí para ayudarte. Envíanos un mensaje y te responderemos lo antes posible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">
              Información de Contacto
            </h3>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Ponte en contacto con nosotros para consultas sobre nuestros libros,
              colaboraciones editoriales, o cualquier otra pregunta que tengas.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-primary-900/50 backdrop-blur-sm p-4 rounded-xl border border-primary-500/30 hover:border-electric-400/50 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-electric-500 to-primary-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-glow-electric">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-white mb-1">Email</div>
                  <a href="mailto:edicionesgallito@gmail.com" className="text-gray-300 hover:text-electric-300 transition-colors">
                    edicionesgallito@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-electric-900/50 backdrop-blur-sm p-4 rounded-xl border border-electric-500/30 hover:border-primary-400/50 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-electric-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-glow">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-white mb-1">Teléfono</div>
                  <a href="tel:+598092284942" className="text-gray-300 hover:text-primary-300 transition-colors">
                    +598 092 284 942
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-primary-900/50 backdrop-blur-sm p-4 rounded-xl border border-primary-500/30 hover:border-electric-400/50 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-electric-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-glow">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-bold text-white mb-1">Dirección</div>
                  <p className="text-gray-300">
                    Oficina Virtual - atención on line
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-br from-gold-500/20 to-electric-500/20 backdrop-blur-sm rounded-xl border border-gold-400/30 shadow-glow-gold">
              <h4 className="font-bold text-white mb-2">⏰ Horario de Atención</h4>
              <p className="text-gray-300">
                Lunes a Viernes: 9:00 - 18:00<br />
                Sábados: 10:00 - 12:00<br />
                Domingos: Cerrado
              </p>
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="space-y-6 bg-primary-900/50 backdrop-blur-sm p-8 rounded-xl border border-primary-500/30">
              <div className="flex items-center gap-2 mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-sm text-green-300">Formulario protegido contra contenido malicioso</span>
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-primary-950/50 border border-primary-500/30 rounded-lg focus:ring-2 focus:ring-electric-500 focus:border-electric-400 transition-all text-white placeholder-gray-400"
                  placeholder="Tu nombre"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-primary-950/50 border border-primary-500/30 rounded-lg focus:ring-2 focus:ring-electric-500 focus:border-electric-400 transition-all text-white placeholder-gray-400"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-white mb-2">
                  Asunto
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-primary-950/50 border border-primary-500/30 rounded-lg focus:ring-2 focus:ring-electric-500 focus:border-electric-400 transition-all text-white placeholder-gray-400"
                  placeholder="¿En qué podemos ayudarte?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-white mb-2">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-primary-950/50 border border-primary-500/30 rounded-lg focus:ring-2 focus:ring-electric-500 focus:border-electric-400 transition-all resize-none text-white placeholder-gray-400"
                  placeholder="Escribe tu mensaje aquí..."
                />
              </div>

              {submitMessage && (
                <div className="bg-primary-500/20 border border-primary-400/50 text-primary-200 px-4 py-3 rounded-lg shadow-glow">
                  {submitMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-electric-500 to-primary-600 text-white px-8 py-4 rounded-lg hover:from-electric-400 hover:to-primary-500 transition-all duration-300 font-bold text-lg shadow-glow-electric hover:shadow-glow-lg transform hover:-translate-y-1 hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none border border-electric-400/50"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Enviar Mensaje
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
