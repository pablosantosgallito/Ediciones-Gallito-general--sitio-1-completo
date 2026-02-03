/*
  # Add RLS policies for admin access to subscribers table

  1. Security Changes
    - Add policy for authenticated users to read all subscribers
    - Add policy for authenticated users to update subscriber status
    - These policies allow admin users to manage the subscriber list
  
  2. Important Notes
    - Only authenticated users (admins) can access subscriber data
    - This provides security while allowing admin functionality
*/

CREATE POLICY "Authenticated users can read all subscribers"
  ON subscribers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update subscriber status"
  ON subscribers FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);