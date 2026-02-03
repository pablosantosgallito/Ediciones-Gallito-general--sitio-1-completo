/*
  # Add Hotmart URL to books table

  1. Changes
    - Add `hotmart_url` column to `books` table
      - Type: text (nullable, since not all books may have a Hotmart link yet)
      - Stores the Hotmart purchase link for each book
*/

ALTER TABLE books ADD COLUMN IF NOT EXISTS hotmart_url text;
