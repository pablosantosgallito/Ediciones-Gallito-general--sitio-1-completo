/*
  # Auto-asignar rol de admin al primer usuario

  1. Función
    - `handle_new_user()` - Trigger que se ejecuta cuando un nuevo usuario se registra
    - Si es el primer usuario, automáticamente se le asigna el rol de 'admin'
  
  2. Seguridad
    - Solo el primer usuario recibe el rol de admin automáticamente
    - Los usuarios subsecuentes no reciben ningún rol especial
  
  3. Notas
    - Para asignar manualmente el rol de admin a otros usuarios:
      ```sql
      UPDATE auth.users 
      SET raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
      WHERE email = 'email@ejemplo.com';
      ```
*/

-- Función que se ejecuta cuando un nuevo usuario se registra
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  user_count INTEGER;
BEGIN
  -- Contar cuántos usuarios existen
  SELECT COUNT(*) INTO user_count FROM auth.users;
  
  -- Si este es el primer usuario, asignarle rol de admin
  IF user_count = 1 THEN
    UPDATE auth.users
    SET raw_app_meta_data = raw_app_meta_data || '{"role": "admin"}'::jsonb
    WHERE id = NEW.id;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Crear el trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();
