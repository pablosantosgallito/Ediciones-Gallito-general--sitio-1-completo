import React, { useState } from 'react';
import { Gift, Mail, MessageCircle, X, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useRateLimit } from '../hooks/useRateLimit';

export default function FreeBooks() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const rateLimit = useRateLimit({
    key: 'subscription_form',
    maxAttempts: 3,
    windowMs: 10 * 60 * 1000, // 10 minutos
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !whatsapp) {
      setErrorMessage('Por favor completa todos los campos');
      setSubmitStatus('error');
      return;
    }

    if (!rateLimit.canAttempt()) {
      setErrorMessage(
        `Por favor espera ${Math.ceil(rateLimit.remainingTime / 60)} minutos antes de intentar nuevamente.`
      );
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      rateLimit.recordAttempt();
      const { error } = await supabase
        .from('subscribers')
        .insert([
          {
            email: email.toLowerCase().trim(),
            whatsapp: whatsapp.trim(),
          }
        ]);

      if (error) {
        if (error.code === '23505') {
          setErrorMessage('Este correo ya está registrado');
        } else {
          setErrorMessage('Hubo un error. Por favor intenta nuevamente');
        }
        setSubmitStatus('error');
      } else {
        setSubmitStatus('success');
        setEmail('');
        setWhatsapp('');
        setTimeout(() => {
          setIsModalOpen(false);
          setSubmitStatus('idle');
        }, 2000);
      }
    } catch (error) {
      setErrorMessage('Hubo un error al procesar tu solicitud');
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="py-24 bg-gradient-to-br from-primary-950 via-electric-950 to-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gradient-to-br from-primary-600 to-orange-600 rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 w-fit">
                  <Gift className="w-5 h-5 text-white" />
                  <span className="text-white font-semibold text-sm">100% Gratis</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                  ¡Recibe Libros Digitales Gratis!
                </h2>

                <p className="text-xl text-white/90 mb-8 leading-relaxed">
                  Cada mes regalamos libros digitales de diversas temáticas.
                  Únete a nuestra comunidad y recibe contenido exclusivo directamente en tu correo y WhatsApp.
                </p>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3 text-white">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <span className="text-lg">Libros digitales completamente gratuitos</span>
                  </li>
                  <li className="flex items-center gap-3 text-white">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <span className="text-lg">Material educativo cada 1-2 meses</span>
                  </li>
                  <li className="flex items-center gap-3 text-white">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <span className="text-lg">Contenido de diversas temáticas</span>
                  </li>
                </ul>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white text-primary-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-50 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center gap-3 group"
                >
                  <Gift className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                  ¡Quiero Recibir Material Gratis!
                </button>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-12 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>
                <div className="relative">
                  <div className="w-64 h-64 bg-violet-900 rounded-full flex items-center justify-center animate-pulse">
                    <Gift className="w-32 h-32 text-white" />
                  </div>
                  <div className="absolute -top-8 -right-8 w-24 h-24 bg-yellow-300 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                    <span className="text-3xl font-bold text-primary-700">📚</span>
                  </div>
                  <div className="absolute -bottom-8 -left-8 w-20 h-20 bg-orange-300 rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0.5s' }}>
                    <span className="text-2xl font-bold text-primary-700">✨</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full relative animate-scaleIn">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8">
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-orange-500 rounded-full mx-auto mb-6">
                <Gift className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-800 text-center mb-2">
                ¡Regístrate Ahora!
              </h3>
              <p className="text-gray-600 text-center mb-6">
                Completa tus datos para recibir libros digitales gratis
              </p>

              {submitStatus === 'success' ? (
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <h4 className="text-lg font-bold text-green-800 mb-2">¡Registro Exitoso!</h4>
                  <p className="text-green-700">
                    Pronto recibirás nuestros libros digitales gratuitos
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Correo Electrónico
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tucorreo@ejemplo.com"
                        required
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="whatsapp" className="block text-sm font-semibold text-gray-700 mb-2">
                      Número de WhatsApp
                    </label>
                    <div className="relative">
                      <MessageCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        id="whatsapp"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="+503 1234-5678"
                        required
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  {submitStatus === 'error' && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-red-700">{errorMessage}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-primary-600 to-orange-600 text-white py-3 rounded-xl font-bold hover:from-primary-500 hover:to-orange-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isSubmitting ? 'Registrando...' : '¡Quiero Recibir Material Gratis!'}
                  </button>

                  <p className="text-xs text-gray-500 text-center mt-4">
                    Al registrarte, aceptas recibir material educativo gratuito de Ediciones Gallito
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}