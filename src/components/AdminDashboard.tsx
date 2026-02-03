import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Book } from '../lib/supabase';
import { Download, LogOut, Users, Mail, MessageSquare, Calendar, Search, Filter, RefreshCw, Upload, Image, CheckCircle, AlertCircle, Shield, MapPin, Monitor } from 'lucide-react';

interface Subscriber {
  id: string;
  email: string;
  whatsapp: string;
  active: boolean;
  created_at: string;
}

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  created_at: string;
}

interface LoginAttempt {
  id: string;
  email: string;
  success: boolean;
  ip_address: string | null;
  user_agent: string | null;
  location: string | null;
  created_at: string;
  user_id: string | null;
}

interface Stats {
  total: number;
  active: number;
  inactive: number;
  thisMonth: number;
}

export default function AdminDashboard() {
  const { signOut } = useAuth();
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [filteredSubscribers, setFilteredSubscribers] = useState<Subscriber[]>([]);
  const [stats, setStats] = useState<Stats>({ total: 0, active: 0, inactive: 0, thisMonth: 0 });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [dateFilter, setDateFilter] = useState('');
  const [activeTab, setActiveTab] = useState<'subscribers' | 'messages' | 'images' | 'security'>('subscribers');
  const [books, setBooks] = useState<Book[]>([]);
  const [uploadingBookId, setUploadingBookId] = useState<string | null>(null);
  const [uploadMessage, setUploadMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<ContactMessage[]>([]);
  const [messageSearchTerm, setMessageSearchTerm] = useState('');
  const [messageStatusFilter, setMessageStatusFilter] = useState<'all' | 'unread' | 'read' | 'replied'>('all');
  const [loginAttempts, setLoginAttempts] = useState<LoginAttempt[]>([]);
  const [filteredAttempts, setFilteredAttempts] = useState<LoginAttempt[]>([]);
  const [attemptSearchTerm, setAttemptSearchTerm] = useState('');
  const [attemptStatusFilter, setAttemptStatusFilter] = useState<'all' | 'success' | 'failed'>('all');

  useEffect(() => {
    loadSubscribers();
    loadBooks();
    loadContactMessages();
    loadLoginAttempts();
  }, []);

  useEffect(() => {
    filterSubscribers();
  }, [subscribers, searchTerm, statusFilter, dateFilter]);

  useEffect(() => {
    filterMessages();
  }, [contactMessages, messageSearchTerm, messageStatusFilter]);

  useEffect(() => {
    filterAttempts();
  }, [loginAttempts, attemptSearchTerm, attemptStatusFilter]);

  const loadSubscribers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('subscribers')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setSubscribers(data);
      calculateStats(data);
    }
    setLoading(false);
  };

  const loadBooks = async () => {
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .order('display_order', { ascending: true });

    if (!error && data) {
      setBooks(data);
    }
  };

  const loadContactMessages = async () => {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setContactMessages(data);
    }
  };

  const loadLoginAttempts = async () => {
    const { data, error } = await supabase
      .from('login_attempts')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setLoginAttempts(data);
    }
  };

  const handleImageUpload = async (bookId: string, file: File) => {
    try {
      setUploadingBookId(bookId);
      setUploadMessage(null);

      const fileExt = file.name.split('.').pop();
      const fileName = `${bookId}-${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('book-covers')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true
        });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('book-covers')
        .getPublicUrl(filePath);

      const { error: updateError } = await supabase
        .from('books')
        .update({ cover_image: publicUrl })
        .eq('id', bookId);

      if (updateError) throw updateError;

      setUploadMessage({ type: 'success', text: 'Imagen actualizada correctamente' });
      await loadBooks();
    } catch (error) {
      console.error('Error uploading image:', error);
      setUploadMessage({ type: 'error', text: `Error: ${error instanceof Error ? error.message : 'Desconocido'}` });
    } finally {
      setUploadingBookId(null);
      setTimeout(() => setUploadMessage(null), 5000);
    }
  };

  const calculateStats = (data: Subscriber[]) => {
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const stats = {
      total: data.length,
      active: data.filter(s => s.active).length,
      inactive: data.filter(s => !s.active).length,
      thisMonth: data.filter(s => new Date(s.created_at) >= firstDayOfMonth).length,
    };

    setStats(stats);
  };

  const filterSubscribers = () => {
    let filtered = [...subscribers];

    if (searchTerm) {
      filtered = filtered.filter(s =>
        s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.whatsapp.includes(searchTerm)
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(s =>
        statusFilter === 'active' ? s.active : !s.active
      );
    }

    if (dateFilter) {
      const filterDate = new Date(dateFilter);
      filtered = filtered.filter(s => {
        const subDate = new Date(s.created_at);
        return subDate.toDateString() === filterDate.toDateString();
      });
    }

    setFilteredSubscribers(filtered);
  };

  const filterMessages = () => {
    let filtered = [...contactMessages];

    if (messageSearchTerm) {
      filtered = filtered.filter(m =>
        m.name.toLowerCase().includes(messageSearchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(messageSearchTerm.toLowerCase()) ||
        m.subject.toLowerCase().includes(messageSearchTerm.toLowerCase())
      );
    }

    if (messageStatusFilter !== 'all') {
      filtered = filtered.filter(m => m.status === messageStatusFilter);
    }

    setFilteredMessages(filtered);
  };

  const filterAttempts = () => {
    let filtered = [...loginAttempts];

    if (attemptSearchTerm) {
      filtered = filtered.filter(a =>
        a.email.toLowerCase().includes(attemptSearchTerm.toLowerCase()) ||
        a.ip_address?.toLowerCase().includes(attemptSearchTerm.toLowerCase()) ||
        a.location?.toLowerCase().includes(attemptSearchTerm.toLowerCase())
      );
    }

    if (attemptStatusFilter !== 'all') {
      filtered = filtered.filter(a =>
        attemptStatusFilter === 'success' ? a.success : !a.success
      );
    }

    setFilteredAttempts(filtered);
  };

  const toggleSubscriberStatus = async (id: string, currentStatus: boolean) => {
    const { error } = await supabase
      .from('subscribers')
      .update({ active: !currentStatus })
      .eq('id', id);

    if (!error) {
      setSubscribers(prev =>
        prev.map(s => s.id === id ? { ...s, active: !currentStatus } : s)
      );
    }
  };

  const updateMessageStatus = async (id: string, newStatus: 'unread' | 'read' | 'replied') => {
    const { error } = await supabase
      .from('contact_messages')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (!error) {
      setContactMessages(prev =>
        prev.map(m => m.id === id ? { ...m, status: newStatus } : m)
      );
    }
  };

  const exportToCSV = () => {
    const dataToExport = filteredSubscribers.length > 0 ? filteredSubscribers : subscribers;

    const headers = ['Email', 'WhatsApp', 'Estado', 'Fecha de Registro'];
    const rows = dataToExport.map(s => [
      s.email,
      s.whatsapp,
      s.active ? 'Activo' : 'Inactivo',
      new Date(s.created_at).toLocaleDateString('es-ES')
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `suscriptores_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportMessagesToCSV = () => {
    const dataToExport = filteredMessages.length > 0 ? filteredMessages : contactMessages;

    const headers = ['Nombre', 'Email', 'Asunto', 'Mensaje', 'Estado', 'Fecha'];
    const rows = dataToExport.map(m => [
      m.name,
      m.email,
      m.subject,
      m.message,
      m.status === 'unread' ? 'No leído' : m.status === 'read' ? 'Leído' : 'Respondido',
      new Date(m.created_at).toLocaleDateString('es-ES')
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `mensajes_contacto_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportAttemptsToCSV = () => {
    const dataToExport = filteredAttempts.length > 0 ? filteredAttempts : loginAttempts;

    const headers = ['Email', 'Resultado', 'IP', 'Ubicación', 'Dispositivo', 'Fecha'];
    const rows = dataToExport.map(a => [
      a.email,
      a.success ? 'Exitoso' : 'Fallido',
      a.ip_address || 'No disponible',
      a.location || 'No disponible',
      a.user_agent || 'No disponible',
      new Date(a.created_at).toLocaleString('es-ES')
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell.replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `intentos_acceso_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-primary-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Panel de Administración</h1>
            <button
              onClick={() => signOut()}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('subscribers')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'subscribers'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                Suscriptores
              </div>
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'messages'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Mensajes de Contacto
                {contactMessages.filter(m => m.status === 'unread').length > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {contactMessages.filter(m => m.status === 'unread').length}
                  </span>
                )}
              </div>
            </button>
            <button
              onClick={() => setActiveTab('images')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'images'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Image className="w-5 h-5" />
                Imágenes de Libros
              </div>
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'security'
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Seguridad
                {loginAttempts.filter(a => !a.success).length > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {loginAttempts.filter(a => !a.success).length}
                  </span>
                )}
              </div>
            </button>
          </nav>
        </div>

        {activeTab === 'subscribers' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Suscriptores</p>
                <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="bg-blue-100 rounded-full p-3">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Activos</p>
                <p className="text-3xl font-bold text-green-600">{stats.active}</p>
              </div>
              <div className="bg-green-100 rounded-full p-3">
                <Mail className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Inactivos</p>
                <p className="text-3xl font-bold text-gray-500">{stats.inactive}</p>
              </div>
              <div className="bg-gray-100 rounded-full p-3">
                <MessageSquare className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Este Mes</p>
                <p className="text-3xl font-bold text-orange-600">{stats.thisMonth}</p>
              </div>
              <div className="bg-orange-100 rounded-full p-3">
                <Calendar className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="flex-1 w-full lg:w-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar por email o WhatsApp..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3 w-full lg:w-auto">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-gray-600" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as any)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    <option value="all">Todos</option>
                    <option value="active">Activos</option>
                    <option value="inactive">Inactivos</option>
                  </select>
                </div>

                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />

                <button
                  onClick={() => {
                    setSearchTerm('');
                    setStatusFilter('all');
                    setDateFilter('');
                  }}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Limpiar
                </button>

                <button
                  onClick={exportToCSV}
                  className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2 font-medium"
                >
                  <Download className="w-5 h-5" />
                  Exportar CSV
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
              </div>
            ) : filteredSubscribers.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No se encontraron suscriptores
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      WhatsApp
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fecha de Registro
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Estado
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredSubscribers.map((subscriber) => (
                    <tr key={subscriber.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-900">{subscriber.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <MessageSquare className="w-4 h-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-900">{subscriber.whatsapp}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(subscriber.created_at)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            subscriber.active
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {subscriber.active ? 'Activo' : 'Inactivo'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => toggleSubscriberStatus(subscriber.id, subscriber.active)}
                          className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                            subscriber.active
                              ? 'text-red-600 hover:bg-red-50'
                              : 'text-green-600 hover:bg-green-50'
                          }`}
                        >
                          {subscriber.active ? 'Desactivar' : 'Activar'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <p className="text-sm text-gray-600">
              Mostrando {filteredSubscribers.length} de {subscribers.length} suscriptores
            </p>
          </div>
        </div>
          </>
        )}

        {activeTab === 'messages' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                  <div className="flex-1 w-full lg:w-auto">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Buscar por nombre, email o asunto..."
                        value={messageSearchTerm}
                        onChange={(e) => setMessageSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 w-full lg:w-auto">
                    <div className="flex items-center gap-2">
                      <Filter className="w-5 h-5 text-gray-600" />
                      <select
                        value={messageStatusFilter}
                        onChange={(e) => setMessageStatusFilter(e.target.value as any)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        <option value="all">Todos</option>
                        <option value="unread">No leídos</option>
                        <option value="read">Leídos</option>
                        <option value="replied">Respondidos</option>
                      </select>
                    </div>

                    <button
                      onClick={() => {
                        setMessageSearchTerm('');
                        setMessageStatusFilter('all');
                      }}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Limpiar
                    </button>

                    <button
                      onClick={exportMessagesToCSV}
                      className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2 font-medium"
                    >
                      <Download className="w-5 h-5" />
                      Exportar CSV
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                  </div>
                ) : filteredMessages.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    No se encontraron mensajes de contacto
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {filteredMessages.map((message) => (
                      <div key={message.id} className="p-6 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-bold text-gray-900">{message.name}</h3>
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  message.status === 'unread'
                                    ? 'bg-red-100 text-red-800'
                                    : message.status === 'read'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-green-100 text-green-800'
                                }`}
                              >
                                {message.status === 'unread' ? 'No leído' : message.status === 'read' ? 'Leído' : 'Respondido'}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                              <div className="flex items-center gap-1">
                                <Mail className="w-4 h-4" />
                                <a href={`mailto:${message.email}`} className="hover:text-orange-600 transition-colors">
                                  {message.email}
                                </a>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {formatDate(message.created_at)}
                              </div>
                            </div>
                            <div className="mb-3">
                              <p className="text-sm font-semibold text-gray-700 mb-1">
                                Asunto: {message.subject}
                              </p>
                              <p className="text-sm text-gray-600 whitespace-pre-wrap">
                                {message.message}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {message.status === 'unread' && (
                            <button
                              onClick={() => updateMessageStatus(message.id, 'read')}
                              className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm font-medium"
                            >
                              Marcar como leído
                            </button>
                          )}
                          {message.status === 'read' && (
                            <>
                              <button
                                onClick={() => updateMessageStatus(message.id, 'replied')}
                                className="px-3 py-1 text-green-600 hover:bg-green-50 rounded-lg transition-colors text-sm font-medium"
                              >
                                Marcar como respondido
                              </button>
                              <button
                                onClick={() => updateMessageStatus(message.id, 'unread')}
                                className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium"
                              >
                                Marcar como no leído
                              </button>
                            </>
                          )}
                          {message.status === 'replied' && (
                            <button
                              onClick={() => updateMessageStatus(message.id, 'read')}
                              className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium"
                            >
                              Marcar como leído
                            </button>
                          )}
                          <a
                            href={`mailto:${message.email}?subject=Re: ${message.subject}`}
                            className="px-3 py-1 bg-orange-500 text-white hover:bg-orange-600 rounded-lg transition-colors text-sm font-medium inline-flex items-center gap-1"
                          >
                            <Mail className="w-4 h-4" />
                            Responder
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                <p className="text-sm text-gray-600">
                  Mostrando {filteredMessages.length} de {contactMessages.length} mensajes
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'images' && (
          <div className="space-y-6">
            {uploadMessage && (
              <div className={`p-4 rounded-lg flex items-center gap-3 ${
                uploadMessage.type === 'success'
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}>
                {uploadMessage.type === 'success' ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <AlertCircle className="w-5 h-5" />
                )}
                <span className="font-medium">{uploadMessage.text}</span>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Gestión de Imágenes</h2>
              <p className="text-gray-600 mb-6">
                Sube imágenes de portadas para tus libros. Las imágenes se almacenarán de forma segura en Supabase Storage.
              </p>

              <div className="grid gap-6">
                {books.map((book) => {
                  const isGoogleDriveImage = book.cover_image.includes('googleusercontent.com') ||
                                           book.cover_image.includes('drive.google.com');
                  const needsUpdate = isGoogleDriveImage;

                  return (
                    <div
                      key={book.id}
                      className={`border rounded-lg p-4 ${
                        needsUpdate ? 'border-orange-300 bg-orange-50' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-shrink-0">
                          <img
                            src={book.cover_image}
                            alt={book.title}
                            className="w-32 h-32 object-cover rounded-lg"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = 'https://images.pexels.com/photos/1261180/pexels-photo-1261180.jpeg?auto=compress&cs=tinysrgb&w=400';
                            }}
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-bold text-gray-900">{book.title}</h3>
                              <p className="text-sm text-gray-600">{book.author}</p>
                            </div>
                            {needsUpdate && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                                Requiere actualización
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-gray-500 mb-3 break-all">
                            {isGoogleDriveImage ? 'Google Drive (puede no funcionar)' : 'Supabase Storage'}
                          </p>

                          <div className="flex items-center gap-3">
                            <input
                              type="file"
                              accept="image/png,image/jpeg,image/jpg,image/webp"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  handleImageUpload(book.id, file);
                                }
                              }}
                              disabled={uploadingBookId === book.id}
                              className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100 disabled:opacity-50"
                              id={`file-${book.id}`}
                            />
                            {uploadingBookId === book.id && (
                              <div className="flex items-center gap-2 text-orange-600">
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-orange-600"></div>
                                <span className="text-sm">Subiendo...</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-2">
                <Shield className="w-8 h-8" />
                <h2 className="text-2xl font-bold">Auditoría de Seguridad</h2>
              </div>
              <p className="text-white/90">
                Monitorea todos los intentos de acceso al panel de administración. Recibe alertas por correo cuando alguien intenta iniciar sesión.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Intentos</p>
                    <p className="text-3xl font-bold text-gray-900">{loginAttempts.length}</p>
                  </div>
                  <div className="bg-blue-100 rounded-full p-3">
                    <Shield className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Exitosos</p>
                    <p className="text-3xl font-bold text-green-600">
                      {loginAttempts.filter(a => a.success).length}
                    </p>
                  </div>
                  <div className="bg-green-100 rounded-full p-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Fallidos</p>
                    <p className="text-3xl font-bold text-red-600">
                      {loginAttempts.filter(a => !a.success).length}
                    </p>
                  </div>
                  <div className="bg-red-100 rounded-full p-3">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                  <div className="flex-1 w-full lg:w-auto">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Buscar por email, IP o ubicación..."
                        value={attemptSearchTerm}
                        onChange={(e) => setAttemptSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 w-full lg:w-auto">
                    <div className="flex items-center gap-2">
                      <Filter className="w-5 h-5 text-gray-600" />
                      <select
                        value={attemptStatusFilter}
                        onChange={(e) => setAttemptStatusFilter(e.target.value as any)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        <option value="all">Todos</option>
                        <option value="success">Exitosos</option>
                        <option value="failed">Fallidos</option>
                      </select>
                    </div>

                    <button
                      onClick={() => {
                        setAttemptSearchTerm('');
                        setAttemptStatusFilter('all');
                      }}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Limpiar
                    </button>

                    <button
                      onClick={loadLoginAttempts}
                      className="px-4 py-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors flex items-center gap-2 font-medium"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Actualizar
                    </button>

                    <button
                      onClick={exportAttemptsToCSV}
                      className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-2 font-medium"
                    >
                      <Download className="w-5 h-5" />
                      Exportar CSV
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                  </div>
                ) : filteredAttempts.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    No se encontraron intentos de acceso
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {filteredAttempts.map((attempt) => (
                      <div key={attempt.id} className="p-6 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <Mail className="w-5 h-5 text-gray-400" />
                              <span className="font-bold text-gray-900">{attempt.email}</span>
                              <span
                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                                  attempt.success
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {attempt.success ? 'EXITOSO' : 'FALLIDO'}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                              <div className="flex items-center gap-2 text-gray-600">
                                <Monitor className="w-4 h-4" />
                                <div>
                                  <p className="text-xs text-gray-500">IP</p>
                                  <p className="font-medium text-gray-900">
                                    {attempt.ip_address || 'No disponible'}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 text-gray-600">
                                <MapPin className="w-4 h-4" />
                                <div>
                                  <p className="text-xs text-gray-500">Ubicación</p>
                                  <p className="font-medium text-gray-900">
                                    {attempt.location || 'No disponible'}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 text-gray-600">
                                <Calendar className="w-4 h-4" />
                                <div>
                                  <p className="text-xs text-gray-500">Fecha y Hora</p>
                                  <p className="font-medium text-gray-900">
                                    {formatDate(attempt.created_at)}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 text-gray-600">
                                <Monitor className="w-4 h-4" />
                                <div>
                                  <p className="text-xs text-gray-500">Dispositivo</p>
                                  <p className="font-medium text-gray-900 truncate max-w-xs">
                                    {attempt.user_agent?.substring(0, 50) || 'No disponible'}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                <p className="text-sm text-gray-600">
                  Mostrando {filteredAttempts.length} de {loginAttempts.length} intentos de acceso
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
