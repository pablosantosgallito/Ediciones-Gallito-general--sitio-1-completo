import { useEffect, useState, useRef } from 'react';
import { supabase, Book } from '../lib/supabase';
import { ShoppingCart, BookOpen, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLazyLoad } from '../hooks/useLazyLoad';
import StructuredData from './StructuredData';

export default function BooksCatalog() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentSlide, setCurrentSlide] = useState(0);
  const { elementRef, isVisible } = useLazyLoad();
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        console.error('Supabase error:', error);
        setError(error.message);
        return;
      }

      console.log('Books loaded:', data?.length || 0);
      setBooks(data || []);
    } catch (error) {
      console.error('Error fetching books:', error);
      setError(error instanceof Error ? error.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  const predefinedCategories = [
    'Desarrollo Personal',
    'Libro de Cuento Infantil',
    'Libro para Colorear',
    'Libros Espirituales',
    'Ficción',
    'Drama',
    'Narrativa',
    'Contemporáneo',
    'Literario',
    'Aventura',
    'Misterio',
    'Ensayo',
    'Experimental',
    'Fantasía',
    'Educación',
    'Ciencias',
    'Misticismo',
    'Salud y Bienestar',
    'Deportes',
    'Negocios y Emprendimientos',
    'Relaciones Amorosas',
    'Relaciones Sociales y Relaciones Familiares',
    'Tradiciones y Costumbres',
    'Países',
    'Pasatiempos',
    'Novedades y Datos Curiosos',
    'Oficios',
    'Talentos',
    'Conquistas',
    'Leyendas',
    'Biografías',
    'Construcciones Ingeniosas',
    'Tecnologías Increíbles',
    'Acontecimientos Históricos',
    'Grandes Pensadores',
    'Personajes Famosos'
  ];

  const bookCategories = Array.from(new Set(books.map(book => book.category)));
  const allCategories = Array.from(new Set([...predefinedCategories, ...bookCategories]));
  const categories = ['all', ...allCategories];

  const filteredBooks = selectedCategory === 'all'
    ? books
    : books.filter(book => book.category === selectedCategory);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % filteredBooks.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + filteredBooks.length) % filteredBooks.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    setCurrentSlide(0);
  }, [selectedCategory]);

  useEffect(() => {
    if (filteredBooks.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % filteredBooks.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [filteredBooks.length]);

  if (loading) {
    return (
      <section id="catalog" className="py-20 bg-gradient-to-br from-primary-600 via-electric-600 to-primary-700">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold-400 mx-auto shadow-glow-gold"></div>
            <p className="mt-4 text-white/90">Cargando catálogo...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="catalog" className="py-20 bg-gradient-to-br from-primary-600 via-electric-600 to-primary-700">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-red-300 mb-4">Error al cargar los libros: {error}</p>
            <button
              onClick={fetchBooks}
              className="px-6 py-3 bg-gradient-to-r from-gold-500 to-gold-400 text-black rounded-lg hover:from-gold-600 hover:to-gold-500 transition-all shadow-glow-gold font-bold"
            >
              Reintentar
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="catalog" className="py-20 bg-gradient-to-br from-primary-600 via-electric-600 to-primary-700 relative overflow-hidden" ref={elementRef as any}>
      <StructuredData books={books} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(236,72,153,0.15),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.2),transparent_40%)]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-gold-400 via-gold-300 to-amber-200 bg-clip-text text-transparent">
              Nuestro Catálogo
            </span>
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Explora nuestra selección de libros digitales cuidadosamente curados para ti
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-gold-500 to-gold-400 text-black shadow-glow-gold'
                  : 'bg-gradient-to-r from-gold-400 to-gold-300 text-black hover:from-gold-500 hover:to-gold-400 border border-gold-500'
              }`}
            >
              {category === 'all' ? 'Todos' : category}
            </button>
          ))}
        </div>

        {filteredBooks.length > 0 ? (
          <div className="relative">
            <div className="overflow-hidden" ref={carouselRef}>
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {filteredBooks.map((book) => (
                  <div
                    key={book.id}
                    className="w-full flex-shrink-0 px-4"
                  >
                    <div className="max-w-5xl mx-auto animated-border-glow-slow bg-gradient-to-br from-amber-50 to-orange-50 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden border border-gold-400">
                      <div className="grid md:grid-cols-2 gap-0">
                        <div className="relative h-96 md:h-auto overflow-hidden bg-gradient-to-br from-primary-100 to-electric-100">
                          {book.featured && (
                            <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-gold-500 to-gold-400 text-white text-xs font-bold px-4 py-2 rounded-full shadow-glow-gold">
                              ⭐ DESTACADO
                            </div>
                          )}
                          <img
                            src={book.cover_image}
                            alt={`Portada del libro ${book.title} por ${book.author} - ${book.category} - Ediciones Gallito`}
                            className="w-full h-full object-contain p-8 hover:scale-105 transition-transform duration-700"
                            loading="lazy"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.onerror = null;
                              target.src = 'https://images.pexels.com/photos/1261180/pexels-photo-1261180.jpeg?auto=compress&cs=tinysrgb&w=800';
                            }}
                          />
                        </div>

                        <div className="p-8 md:p-12 flex flex-col justify-center">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-sm font-semibold text-primary-700 bg-gradient-to-r from-primary-100 to-electric-100 px-4 py-2 rounded-full border border-primary-300">
                              {book.category}
                            </span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400" />
                              ))}
                            </div>
                          </div>

                          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                            {book.title}
                          </h3>

                          <p className="text-lg text-primary-700 mb-4 flex items-center gap-2 font-medium">
                            <BookOpen className="w-5 h-5" />
                            {book.author}
                          </p>

                          <p className="text-gray-600 mb-6 text-base leading-relaxed">
                            {book.description}
                          </p>

                          {book.pages > 0 && (
                            <div className="mb-6 text-sm text-gray-500 flex items-center gap-4">
                              <span className="flex items-center gap-2">
                                📖 {book.pages} páginas
                              </span>
                              <span>·</span>
                              <span>{book.language}</span>
                            </div>
                          )}

                          <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
                            <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-electric-600 bg-clip-text text-transparent">
                              ${book.price}
                            </span>
                            {book.hotmart_url ? (
                              <a
                                href={book.hotmart_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 bg-gradient-to-r from-electric-500 to-primary-600 text-white px-8 py-4 rounded-xl hover:from-electric-400 hover:to-primary-500 transition-all font-bold flex items-center justify-center gap-3 shadow-glow-electric hover:shadow-glow-lg transform hover:scale-105 text-lg"
                              >
                                <ShoppingCart className="w-5 h-5" />
                                Comprar Ahora
                              </a>
                            ) : (
                              <button
                                disabled
                                className="flex-1 bg-gray-400 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 text-lg cursor-not-allowed opacity-60"
                              >
                                <ShoppingCart className="w-5 h-5" />
                                Próximamente
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all hover:shadow-glow-lg transform hover:scale-110 z-10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6 text-primary-600" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all hover:shadow-glow-lg transform hover:scale-110 z-10"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6 text-primary-600" />
            </button>

            <div className="flex justify-center gap-2 mt-8">
              {filteredBooks.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentSlide
                      ? 'w-8 h-3 bg-gradient-to-r from-primary-600 to-electric-600 shadow-glow'
                      : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-white/80 text-lg">No se encontraron libros en esta categoría.</p>
          </div>
        )}
      </div>
    </section>
  );
}
