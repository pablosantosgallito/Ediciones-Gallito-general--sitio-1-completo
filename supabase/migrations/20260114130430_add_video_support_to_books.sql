/*
  # Add video support to books table

  1. Changes
    - Add `video_url` column to books table to support promotional videos or trailers
    - Add `video_thumbnail` column for video preview images
    - Both columns are optional to maintain backward compatibility

  2. Notes
    - Videos will be loaded lazily when users interact with them
    - This prepares the database for future multimedia content
    - Existing books remain unaffected (NULL values are allowed)
*/

-- Add video support columns to books table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'books' AND column_name = 'video_url'
  ) THEN
    ALTER TABLE books ADD COLUMN video_url text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'books' AND column_name = 'video_thumbnail'
  ) THEN
    ALTER TABLE books ADD COLUMN video_thumbnail text;
  END IF;
END $$;