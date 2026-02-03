/*
  # Implementar sistema de roles y protección admin

  1. Nuevas Funciones
    - `is_admin()` - Función helper que verifica si el usuario actual tiene rol de admin
    - Revisa el campo 'role' en raw_app_meta_data del usuario autenticado
  
  2. Cambios de Seguridad - Políticas RLS Actualizadas
    - **books table**: Solo admins pueden insertar, actualizar y eliminar libros
    - **subscribers table**: Solo admins pueden leer y actualizar suscriptores
    - **contact_messages table**: Solo admins pueden leer y actualizar mensajes
    - **testimonials table**: Solo admins pueden gestionar testimonios
  
  3. Políticas Públicas (sin autenticación requerida)
    - Cualquiera puede leer libros (catálogo público)
    - Cualquiera puede insertar suscriptores (formulario de suscripción)
    - Cualquiera puede insertar mensajes de contacto (formulario público)
  
  4. Rate Limiting
    - Agregado created_at index para facilitar queries de rate limiting
    - Las validaciones de rate limiting se harán a nivel de aplicación
  
  5. Notas Importantes
    - Para marcar un usuario como admin, ejecuta:
      ```sql
      UPDATE auth.users 
      SET raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
      WHERE email = 'tu-email@ejemplo.com';
      ```
    - Los usuarios regulares no pueden acceder a datos sensibles
    - Todas las operaciones críticas requieren autenticación como admin
*/

-- Crear función helper para verificar si el usuario es admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN (
    SELECT COALESCE(
      (auth.jwt()->>'role' = 'admin') OR 
      (auth.jwt()->'app_metadata'->>'role' = 'admin'),
      false
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- BOOKS TABLE - Políticas actualizadas
-- ============================================

-- Eliminar políticas antiguas si existen
DROP POLICY IF EXISTS "Anyone can read books" ON books;
DROP POLICY IF EXISTS "Authenticated users can insert books" ON books;
DROP POLICY IF EXISTS "Authenticated users can update books" ON books;
DROP POLICY IF EXISTS "Authenticated users can delete books" ON books;

-- Todos pueden ver los libros (catálogo público)
CREATE POLICY "Anyone can read books"
  ON books FOR SELECT
  TO public
  USING (true);

-- Solo admins pueden insertar libros
CREATE POLICY "Only admins can insert books"
  ON books FOR INSERT
  TO authenticated
  WITH CHECK (is_admin());

-- Solo admins pueden actualizar libros
CREATE POLICY "Only admins can update books"
  ON books FOR UPDATE
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

-- Solo admins pueden eliminar libros
CREATE POLICY "Only admins can delete books"
  ON books FOR DELETE
  TO authenticated
  USING (is_admin());

-- ============================================
-- SUBSCRIBERS TABLE - Políticas actualizadas
-- ============================================

-- Eliminar políticas antiguas
DROP POLICY IF EXISTS "Anyone can subscribe" ON subscribers;
DROP POLICY IF EXISTS "Authenticated users can read all subscribers" ON subscribers;
DROP POLICY IF EXISTS "Authenticated users can update subscriber status" ON subscribers;

-- Cualquiera puede suscribirse (formulario público)
CREATE POLICY "Anyone can subscribe"
  ON subscribers FOR INSERT
  TO public
  WITH CHECK (true);

-- Solo admins pueden ver suscriptores
CREATE POLICY "Only admins can read subscribers"
  ON subscribers FOR SELECT
  TO authenticated
  USING (is_admin());

-- Solo admins pueden actualizar estado de suscriptores
CREATE POLICY "Only admins can update subscribers"
  ON subscribers FOR UPDATE
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

-- Solo admins pueden eliminar suscriptores
CREATE POLICY "Only admins can delete subscribers"
  ON subscribers FOR DELETE
  TO authenticated
  USING (is_admin());

-- ============================================
-- CONTACT_MESSAGES TABLE - Políticas actualizadas
-- ============================================

-- Eliminar políticas antiguas
DROP POLICY IF EXISTS "Anyone can send messages" ON contact_messages;
DROP POLICY IF EXISTS "Authenticated users can read messages" ON contact_messages;
DROP POLICY IF EXISTS "Authenticated users can update message status" ON contact_messages;

-- Cualquiera puede enviar mensaje de contacto
CREATE POLICY "Anyone can send contact message"
  ON contact_messages FOR INSERT
  TO public
  WITH CHECK (true);

-- Solo admins pueden leer mensajes
CREATE POLICY "Only admins can read messages"
  ON contact_messages FOR SELECT
  TO authenticated
  USING (is_admin());

-- Solo admins pueden actualizar mensajes
CREATE POLICY "Only admins can update messages"
  ON contact_messages FOR UPDATE
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

-- Solo admins pueden eliminar mensajes
CREATE POLICY "Only admins can delete messages"
  ON contact_messages FOR DELETE
  TO authenticated
  USING (is_admin());

-- ============================================
-- TESTIMONIALS TABLE - Políticas actualizadas
-- ============================================

-- Eliminar políticas antiguas si existen
DROP POLICY IF EXISTS "Anyone can read testimonials" ON testimonials;
DROP POLICY IF EXISTS "Authenticated users can manage testimonials" ON testimonials;

-- Todos pueden ver testimonios
CREATE POLICY "Anyone can read testimonials"
  ON testimonials FOR SELECT
  TO public
  USING (true);

-- Solo admins pueden insertar testimonios
CREATE POLICY "Only admins can insert testimonials"
  ON testimonials FOR INSERT
  TO authenticated
  WITH CHECK (is_admin());

-- Solo admins pueden actualizar testimonios
CREATE POLICY "Only admins can update testimonials"
  ON testimonials FOR UPDATE
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

-- Solo admins pueden eliminar testimonios
CREATE POLICY "Only admins can delete testimonials"
  ON testimonials FOR DELETE
  TO authenticated
  USING (is_admin());

-- ============================================
-- INDEXES para mejorar performance en rate limiting
-- ============================================

-- Index para queries de rate limiting en subscribers
CREATE INDEX IF NOT EXISTS idx_subscribers_created_at 
  ON subscribers(created_at DESC);

-- Index para queries de rate limiting en contact_messages
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at 
  ON contact_messages(created_at DESC);

-- Index para búsqueda de email en subscribers (prevenir duplicados)
CREATE INDEX IF NOT EXISTS idx_subscribers_email 
  ON subscribers(email);
