/*
  # Create Subscribers Table for Free Books Program

  1. New Tables
    - `subscribers`
      - `id` (uuid, primary key) - Unique identifier for each subscriber
      - `email` (text, unique, required) - Subscriber's email address
      - `whatsapp` (text, required) - Subscriber's WhatsApp contact number
      - `subscribed_at` (timestamptz) - Timestamp when the user subscribed
      - `is_active` (boolean) - Whether the subscription is active
      - `created_at` (timestamptz) - Record creation timestamp

  2. Security
    - Enable RLS on `subscribers` table
    - Add policy for public insert (anyone can subscribe)
    - Add policy for authenticated users to read all subscribers (for admin purposes)
    
  3. Important Notes
    - Email must be unique to prevent duplicate subscriptions
    - WhatsApp field stores the phone number for direct communication
    - is_active allows for managing active/inactive subscriptions
*/

-- Create subscribers table
CREATE TABLE IF NOT EXISTS subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  whatsapp text NOT NULL,
  subscribed_at timestamptz DEFAULT now(),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can subscribe (insert)
CREATE POLICY "Anyone can subscribe for free books"
  ON subscribers
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy: Authenticated users can view all subscribers (for admin)
CREATE POLICY "Authenticated users can view subscribers"
  ON subscribers
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Authenticated users can update subscriber status
CREATE POLICY "Authenticated users can update subscribers"
  ON subscribers
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_subscribers_email ON subscribers(email);

-- Create index on subscribed_at for sorting
CREATE INDEX IF NOT EXISTS idx_subscribers_subscribed_at ON subscribers(subscribed_at DESC);