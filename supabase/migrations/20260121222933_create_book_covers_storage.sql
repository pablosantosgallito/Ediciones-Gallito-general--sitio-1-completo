/*
  # Create Storage Bucket for Book Covers

  1. New Storage Bucket
    - `book-covers` - Public bucket for storing book cover images
    
  2. Security
    - Enable public access for reading
    - Allow authenticated users to upload/update/delete
    - Anyone can view the images
    
  3. Notes
    - Images will be accessible via public URLs
    - Supports common image formats (PNG, JPG, JPEG, WebP)
    - Maximum file size: 5MB per image
*/

-- Create the storage bucket for book covers
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'book-covers',
  'book-covers',
  true,
  5242880, -- 5MB in bytes
  ARRAY['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

-- Allow public access to view images
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'book-covers');

-- Allow authenticated users to upload images
CREATE POLICY "Authenticated users can upload book covers"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'book-covers');

-- Allow authenticated users to update images
CREATE POLICY "Authenticated users can update book covers"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'book-covers')
WITH CHECK (bucket_id = 'book-covers');

-- Allow authenticated users to delete images
CREATE POLICY "Authenticated users can delete book covers"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'book-covers');