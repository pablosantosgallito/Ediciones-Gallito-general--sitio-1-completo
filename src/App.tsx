import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import LogoShowcase from './components/LogoShowcase';
import BooksCatalog from './components/BooksCatalog';
import Features from './components/Features';
import About from './components/About';
import BookDesignService from './components/BookDesignService';
import VideoShowcase from './components/VideoShowcase';
import FreeBooks from './components/FreeBooks';
import Community from './components/Community';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';

function MainSite() {
  return (
    <div className="min-h-screen bg-primary-100">
      <Header />
      <Hero />
      <LogoShowcase />
      <BooksCatalog />
      <Features />
      <About />
      <BookDesignService />
      <VideoShowcase />
      <FreeBooks />
      <Community />
      <Contact />
      <Footer />
    </div>
  );
}

function AppContent() {
  const [currentPath, setCurrentPath] = useState(window.location.hash);
  const { user, loading } = useAuth();

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(window.location.hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (currentPath === '#/admin' || currentPath === '#/login') {
    if (!user) {
      return <Login />;
    }
    return <AdminDashboard />;
  }

  return <MainSite />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
