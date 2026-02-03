/*
  # Add Display Order and Update Book Titles

  1. Changes
    - Add `display_order` column to maintain correct book sequence
    - Update book titles to match the correct order (1-14)
    
  2. Updated Titles (in display order)
    1. MIEDO AL FRACASO ✓
    2. MIEDO AL LIDERAZGO ✓
    3. ABRIENDO EL CORAZÓN ✓
    4. MIEDO AL COMPROMISO ✓
    5. EL PODER DE DECIR NO
    6. UN VIAJE DE VALOR
    7. MIEDO AL COMPROMISO
    8. SIN NERVIOS
    9. MÁS ALLÁ DEL QUÉ DIRÁN
    10. EXPRESAR EMOCIONES
    11. LA VIDA DESPUÉS DE LA PÉRDIDA
    12. REESCRIBIENDO EL FINAL
    13. NUNCA MÁS SOLO
    14. SIN LÍMITES
*/

-- Add display_order column
ALTER TABLE books ADD COLUMN IF NOT EXISTS display_order integer;

-- Update books with correct titles and display order based on current featured/created_at order
UPDATE books SET title = 'MIEDO AL FRACASO', display_order = 1 
WHERE id = '3d2ba57f-f197-45bf-8279-30c0b43bede0';

UPDATE books SET title = 'MIEDO AL LIDERAZGO', display_order = 2 
WHERE id = 'ffdd7915-cd4a-4114-9585-16f238b110a3';

UPDATE books SET title = 'ABRIENDO EL CORAZÓN', display_order = 3 
WHERE id = 'a039ae59-2e65-4462-9c21-b5eadb687197';

UPDATE books SET title = 'MIEDO AL COMPROMISO', display_order = 4 
WHERE id = '66ed5198-8f49-4df0-9a5a-d808d5f1e35c';

UPDATE books SET title = 'EL PODER DE DECIR NO', display_order = 5 
WHERE id = '688e3afa-c707-4e08-97b3-23ccf5a16581';

UPDATE books SET title = 'UN VIAJE DE VALOR', display_order = 6 
WHERE id = 'b51850cd-54f4-46ae-8fa3-603c3907c1dc';

UPDATE books SET title = 'MIEDO AL COMPROMISO', display_order = 7 
WHERE id = '1f734532-ef3f-424c-8878-30b07e09b734';

UPDATE books SET title = 'SIN NERVIOS', display_order = 8 
WHERE id = 'a011d047-455d-4e57-be0b-8dae4864de59';

UPDATE books SET title = 'MÁS ALLÁ DEL QUÉ DIRÁN', display_order = 9 
WHERE id = '00a9c7f4-a548-4f2a-b5f9-d44667dfa6dc';

UPDATE books SET title = 'EXPRESAR EMOCIONES', display_order = 10 
WHERE id = '20626c96-6e5b-4ce4-b81f-44d043bce980';

UPDATE books SET title = 'LA VIDA DESPUÉS DE LA PÉRDIDA', display_order = 11 
WHERE id = '7a5d21fa-ed47-4f7f-a86f-707f3ed14403';

UPDATE books SET title = 'REESCRIBIENDO EL FINAL', display_order = 12 
WHERE id = 'bd229125-4354-454c-946d-d8312e8fc14a';

UPDATE books SET title = 'NUNCA MÁS SOLO', display_order = 13 
WHERE id = '05ecfaec-04f3-41c3-9b65-702dcd6251e6';

UPDATE books SET title = 'SIN LÍMITES', display_order = 14 
WHERE id = '6dae61e0-3c87-4221-90d3-fe8849e27f72';