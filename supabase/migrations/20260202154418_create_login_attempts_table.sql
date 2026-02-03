/*
  # Create login attempts audit table

  1. New Tables
    - `login_attempts`
      - `id` (uuid, primary key) - Unique identifier for each login attempt
      - `email` (text) - Email address used in the login attempt
      - `success` (boolean) - Whether the login was successful
      - `ip_address` (text) - IP address of the device making the attempt
      - `user_agent` (text) - Browser/device information
      - `location` (text, optional) - Approximate location if available
      - `created_at` (timestamptz) - Timestamp of the login attempt
      - `user_id` (uuid, optional) - Reference to auth.users if login was successful

  2. Security
    - Enable RLS on `login_attempts` table
    - Add policy for admins to read all login attempts
    - Add policy for authenticated users to read their own login attempts

  3. Indexes
    - Index on email for fast lookups
    - Index on created_at for time-based queries
    - Index on success for filtering failed attempts
*/

CREATE TABLE IF NOT EXISTS login_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  success boolean NOT NULL DEFAULT false,
  ip_address text,
  user_agent text,
  location text,
  created_at timestamptz DEFAULT now(),
  user_id uuid REFERENCES auth.users(id)
);

-- Enable RLS
ALTER TABLE login_attempts ENABLE ROW LEVEL SECURITY;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_login_attempts_email ON login_attempts(email);
CREATE INDEX IF NOT EXISTS idx_login_attempts_created_at ON login_attempts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_login_attempts_success ON login_attempts(success);
CREATE INDEX IF NOT EXISTS idx_login_attempts_user_id ON login_attempts(user_id);

-- Policy: Admins can view all login attempts
CREATE POLICY "Admins can view all login attempts"
  ON login_attempts
  FOR SELECT
  TO authenticated
  USING (is_admin());

-- Policy: Users can view their own login attempts
CREATE POLICY "Users can view their own login attempts"
  ON login_attempts
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Policy: Anyone can insert login attempts (for tracking failed attempts)
CREATE POLICY "Anyone can insert login attempts"
  ON login_attempts
  FOR INSERT
  WITH CHECK (true);
