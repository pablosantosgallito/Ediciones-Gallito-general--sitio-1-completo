/*
  # Create books catalog schema for EDICIONES GALLITO

  1. New Tables
    - `books`
      - `id` (uuid, primary key)
      - `title` (text) - Book title
      - `author` (text) - Book author
      - `description` (text) - Book description
      - `price` (numeric) - Book price
      - `cover_image` (text) - URL to book cover image
      - `category` (text) - Book category/genre
      - `isbn` (text) - ISBN number
      - `pages` (integer) - Number of pages
      - `language` (text) - Book language
      - `published_date` (date) - Publication date
      - `featured` (boolean) - Whether book is featured on homepage
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

    - `testimonials`
      - `id` (uuid, primary key)
      - `name` (text) - Customer name
      - `content` (text) - Testimonial content
      - `rating` (integer) - Rating out of 5
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access (catalog is public)
    - Authenticated users can manage content (for future admin panel)
*/

-- Create books table
CREATE TABLE IF NOT EXISTS books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL DEFAULT 0,
  cover_image text NOT NULL,
  category text NOT NULL,
  isbn text,
  pages integer DEFAULT 0,
  language text DEFAULT 'Español',
  published_date date,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  content text NOT NULL,
  rating integer DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Public can read all books
CREATE POLICY "Anyone can view books"
  ON books FOR SELECT
  TO anon, authenticated
  USING (true);

-- Public can read all testimonials
CREATE POLICY "Anyone can view testimonials"
  ON testimonials FOR SELECT
  TO anon, authenticated
  USING (true);

-- Authenticated users can insert books (for future admin)
CREATE POLICY "Authenticated users can insert books"
  ON books FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Authenticated users can update books
CREATE POLICY "Authenticated users can update books"
  ON books FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Authenticated users can delete books
CREATE POLICY "Authenticated users can delete books"
  ON books FOR DELETE
  TO authenticated
  USING (true);

-- Insert sample books for EDICIONES GALLITO
INSERT INTO books (title, author, description, price, cover_image, category, isbn, pages, featured) VALUES
  (
    'El Arte de la Narrativa Digital',
    'María Rodríguez',
    'Una guía completa para escritores que desean dominar el arte de contar historias en la era digital. Descubre técnicas innovadoras y estrategias probadas.',
    24.99,
    'https://images.pexels.com/photos/1290141/pexels-photo-1290141.jpeg?auto=compress&cs=tinysrgb&w=600',
    'Escritura Creativa',
    '978-3-16-148410-0',
    324,
    true
  ),
  (
    'Misterios del Océano',
    'Carlos Mendoza',
    'Sumérgete en las profundidades del océano y descubre los secretos que esconde. Una aventura fascinante llena de misterio y descubrimiento.',
    19.99,
    'https://images.pexels.com/photos/1130980/pexels-photo-1130980.jpeg?auto=compress&cs=tinysrgb&w=600',
    'Aventura',
    '978-3-16-148411-7',
    289,
    true
  ),
  (
    'Cocina Mediterránea Moderna',
    'Laura García',
    'Recetas tradicionales con un toque contemporáneo. Descubre los sabores del Mediterráneo en tu cocina con ingredientes frescos y técnicas innovadoras.',
    29.99,
    'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    'Gastronomía',
    '978-3-16-148412-4',
    256,
    true
  ),
  (
    'Desarrollo Personal: Tu Mejor Versión',
    'Ana Martínez',
    'Transforma tu vida con estrategias prácticas de desarrollo personal. Alcanza tus metas y descubre tu verdadero potencial.',
    22.99,
    'https://images.pexels.com/photos/1261427/pexels-photo-1261427.jpeg?auto=compress&cs=tinysrgb&w=600',
    'Autoayuda',
    '978-3-16-148413-1',
    198,
    false
  ),
  (
    'Historia de las Civilizaciones Antiguas',
    'Dr. Roberto Sánchez',
    'Un viaje fascinante a través del tiempo, explorando las grandes civilizaciones que dieron forma a nuestro mundo moderno.',
    34.99,
    'https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg?auto=compress&cs=tinysrgb&w=600',
    'Historia',
    '978-3-16-148414-8',
    456,
    false
  ),
  (
    'Poesía Contemporánea Latinoamericana',
    'Elena Vargas',
    'Una colección de poemas que capturan la esencia de América Latina. Voces nuevas que resuenan con fuerza en el siglo XXI.',
    18.99,
    'https://images.pexels.com/photos/261579/pexels-photo-261579.jpeg?auto=compress&cs=tinysrgb&w=600',
    'Poesía',
    '978-3-16-148415-5',
    176,
    false
  );

-- Insert sample testimonials
INSERT INTO testimonials (name, content, rating) VALUES
  (
    'Patricia González',
    'Los libros de Ediciones Gallito han transformado mi forma de ver la literatura digital. Calidad excepcional y precios justos.',
    5
  ),
  (
    'Miguel Ángel Torres',
    'Excelente catálogo y facilidad de compra. La plataforma es muy intuitiva y los libros llegan instantáneamente.',
    5
  ),
  (
    'Carmen López',
    'Me encanta poder acceder a tantos títulos de calidad. La editorial tiene un gusto exquisito en su selección.',
    5
  );