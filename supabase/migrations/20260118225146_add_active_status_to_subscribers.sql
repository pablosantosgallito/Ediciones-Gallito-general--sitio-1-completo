/*
  # Add active status to subscribers table

  1. Changes
    - Add `active` column to `subscribers` table (boolean, default true)
    - Add index on `active` column for faster filtering
  
  2. Purpose
    - Allow admins to deactivate subscribers who unsubscribe
    - Filter active/inactive subscribers in admin dashboard
*/

-- Add active column if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'subscribers' AND column_name = 'active'
  ) THEN
    ALTER TABLE subscribers ADD COLUMN active boolean DEFAULT true NOT NULL;
  END IF;
END $$;

-- Create index for faster filtering
CREATE INDEX IF NOT EXISTS idx_subscribers_active ON subscribers(active);

-- Create index on created_at for date filtering
CREATE INDEX IF NOT EXISTS idx_subscribers_created_at ON subscribers(created_at);