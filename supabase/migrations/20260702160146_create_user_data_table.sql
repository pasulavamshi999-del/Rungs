/*
# Create user_data table for Rungs training tracker

1. New Tables
- `user_data`
  - `id` (uuid, primary key)
  - `user_id` (uuid, not null, defaults to auth.uid(), references auth.users)
  - `data` (jsonb, not null, default empty object)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

Stores all user training data as a single JSON blob per user including:
- Onboarding selections (focus areas, gender)
- Calisthenics skill progressions and session history
- Bodybuilding workout logs
- Sport-specific training sessions
- Mobility routine logs
- Nutrition/food logs
- Energy check-ins
- Settings preferences

2. Security
- Enable RLS on `user_data`
- Owner-scoped CRUD: each authenticated user can only access their own row
- Policies for SELECT, INSERT, UPDATE, DELETE

3. Notes
- user_id defaults to auth.uid() so inserts work without client passing it
- ON DELETE CASCADE removes data when user is deleted
- unique constraint on user_id ensures one data blob per user
*/

CREATE TABLE IF NOT EXISTS user_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT unique_user_id UNIQUE (user_id)
);

ALTER TABLE user_data ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_data" ON user_data;
CREATE POLICY "select_own_data" ON user_data FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_data" ON user_data;
CREATE POLICY "insert_own_data" ON user_data FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_data" ON user_data;
CREATE POLICY "update_own_data" ON user_data FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_data" ON user_data;
CREATE POLICY "delete_own_data" ON user_data FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Create index for faster user lookups
CREATE INDEX IF NOT EXISTS idx_user_data_user_id ON user_data(user_id);

-- Create trigger to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_user_data_updated_at ON user_data;
CREATE TRIGGER update_user_data_updated_at
  BEFORE UPDATE ON user_data
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();