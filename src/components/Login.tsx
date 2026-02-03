import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogIn } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ClientInfo {
  ipAddress: string;
  userAgent: string;
  location: string;
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const { signIn } = useAuth();

  const getClientInfo = async (): Promise<ClientInfo> => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-client-info`,
        {
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
        }
      );

      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error('Error getting client info:', error);
    }

    return {
      ipAddress: 'No disponible',
      userAgent: navigator.userAgent,
      location: 'No disponible',
    };
  };

  const logLoginAttempt = async (
    attemptEmail: string,
    wasSuccessful: boolean,
    clientInfo: ClientInfo,
    userId?: string
  ) => {
    try {
      await supabase.from('login_attempts').insert({
        email: attemptEmail,
        success: wasSuccessful,
        ip_address: clientInfo.ipAddress,
        user_agent: clientInfo.userAgent,
        location: clientInfo.location,
        user_id: userId || null,
      });
    } catch (error) {
      console.error('Error logging login attempt:', error);
    }
  };

  const sendSecurityAlert = async (
    attemptEmail: string,
    wasSuccessful: boolean,
    clientInfo: ClientInfo
  ) => {
    try {
      await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-security-alert`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: attemptEmail,
            success: wasSuccessful,
            ipAddress: clientInfo.ipAddress,
            userAgent: clientInfo.userAgent,
            location: clientInfo.location,
            timestamp: new Date().toISOString(),
          }),
        }
      );
    } catch (error) {
      console.error('Error sending security alert:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (isRegistering) {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) {
        setError('Error al registrar. ' + signUpError.message);
        setLoading(false);
      } else if (data.user) {
        setSuccess('Cuenta creada exitosamente. Ya puedes iniciar sesión.');
        setIsRegistering(false);
        setLoading(false);
        setEmail('');
        setPassword('');
      }
    } else {
      const clientInfo = await getClientInfo();

      const { error: signInError, data } = await signIn(email, password);

      if (signInError) {
        await logLoginAttempt(email, false, clientInfo);
        await sendSecurityAlert(email, false, clientInfo);

        setError('Credenciales inválidas. Por favor, verifica tu email y contraseña.');
        setLoading(false);
      } else {
        await logLoginAttempt(email, true, clientInfo, data?.user?.id);
        await sendSecurityAlert(email, true, clientInfo);

        window.location.hash = '#/admin';
      }
    }
  };

  return (
    <div className="min-h-screen bg-primary-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-full mb-4">
              <LogIn className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {isRegistering ? 'Crear Cuenta Admin' : 'Panel de Administración'}
            </h1>
            <p className="text-gray-600">
              {isRegistering ? 'Crea tu cuenta de administrador' : 'Ingresa tus credenciales para continuar'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                {success}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                placeholder="admin@edicionesgallito.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (isRegistering ? 'Registrando...' : 'Ingresando...') : (isRegistering ? 'Registrarse' : 'Ingresar')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
                setSuccess('');
              }}
              className="text-orange-500 hover:text-orange-600 font-medium text-sm"
            >
              {isRegistering ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
