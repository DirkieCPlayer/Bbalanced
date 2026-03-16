/*
  # Add Loyalty Program & User Profiles Schema

  ## Summary
  This migration adds the full loyalty program infrastructure and customer profile system.

  ## New Tables

  ### 1. profiles
  Stores extended customer information linked to Supabase Auth users.
  - id (uuid, FK to auth.users)
  - full_name, email, phone, date_of_birth
  - preferred_location, preferred_treatment, preferred_time_of_day
  - notifications_opt_in (boolean)
  - referral_code (unique code for sharing)
  - referred_by (referral code used during signup)

  ### 2. loyalty_points
  Tracks the current total points balance per customer.
  - customer_id (FK to profiles)
  - balance (current points total)
  - lifetime_earned (all-time points earned)

  ### 3. loyalty_transactions
  Log of every point earning/spending event.
  - customer_id, type, points, description, reference_id, created_at
  - Types: session_earn, referral_bonus, birthday_bonus, streak_bonus, early_booking_bonus, seasonal_bonus, redemption

  ### 4. referrals
  Tracks refer-a-friend relationships.
  - referrer_id, referred_email, referred_user_id
  - status: pending / completed
  - bonus_credited flag

  ### 5. session_streaks
  Tracks monthly session counts for streak reward logic.
  - customer_id, year, month, session_count, bonus_credited

  ### 6. health_notes
  Private health notes customers share with Gerda.
  - customer_id, content (text), updated_at

  ### 7. campaigns
  Admin-controlled seasonal double-point campaigns.
  - name, start_date, end_date, multiplier, active

  ## Security
  - RLS enabled on all tables
  - Customers can only access their own data
  - Campaigns readable by all authenticated users
*/

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  phone text DEFAULT '',
  date_of_birth date,
  preferred_location text DEFAULT '',
  preferred_treatment text DEFAULT '',
  preferred_time_of_day text DEFAULT '',
  notifications_opt_in boolean DEFAULT true,
  referral_code text UNIQUE NOT NULL DEFAULT '',
  referred_by text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Loyalty points balance table
CREATE TABLE IF NOT EXISTS loyalty_points (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  balance integer NOT NULL DEFAULT 0,
  lifetime_earned integer NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now(),
  UNIQUE(customer_id)
);

ALTER TABLE loyalty_points ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own points"
  ON loyalty_points FOR SELECT
  TO authenticated
  USING (auth.uid() = customer_id);

CREATE POLICY "Users can insert own points"
  ON loyalty_points FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Users can update own points"
  ON loyalty_points FOR UPDATE
  TO authenticated
  USING (auth.uid() = customer_id)
  WITH CHECK (auth.uid() = customer_id);

-- Loyalty transactions log
CREATE TABLE IF NOT EXISTS loyalty_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type text NOT NULL DEFAULT 'session_earn',
  points integer NOT NULL DEFAULT 0,
  description text NOT NULL DEFAULT '',
  reference_id uuid,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE loyalty_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own transactions"
  ON loyalty_transactions FOR SELECT
  TO authenticated
  USING (auth.uid() = customer_id);

CREATE POLICY "Users can insert own transactions"
  ON loyalty_transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = customer_id);

-- Referrals table
CREATE TABLE IF NOT EXISTS referrals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  referred_email text NOT NULL DEFAULT '',
  referred_user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'pending',
  bonus_credited boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own referrals"
  ON referrals FOR SELECT
  TO authenticated
  USING (auth.uid() = referrer_id);

CREATE POLICY "Users can insert own referrals"
  ON referrals FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = referrer_id);

CREATE POLICY "Users can update own referrals"
  ON referrals FOR UPDATE
  TO authenticated
  USING (auth.uid() = referrer_id)
  WITH CHECK (auth.uid() = referrer_id);

-- Session streaks
CREATE TABLE IF NOT EXISTS session_streaks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  year integer NOT NULL,
  month integer NOT NULL,
  session_count integer NOT NULL DEFAULT 0,
  bonus_credited boolean NOT NULL DEFAULT false,
  UNIQUE(customer_id, year, month)
);

ALTER TABLE session_streaks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own streaks"
  ON session_streaks FOR SELECT
  TO authenticated
  USING (auth.uid() = customer_id);

CREATE POLICY "Users can insert own streaks"
  ON session_streaks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Users can update own streaks"
  ON session_streaks FOR UPDATE
  TO authenticated
  USING (auth.uid() = customer_id)
  WITH CHECK (auth.uid() = customer_id);

-- Health notes
CREATE TABLE IF NOT EXISTS health_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content text NOT NULL DEFAULT '',
  updated_at timestamptz DEFAULT now(),
  UNIQUE(customer_id)
);

ALTER TABLE health_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own health notes"
  ON health_notes FOR SELECT
  TO authenticated
  USING (auth.uid() = customer_id);

CREATE POLICY "Users can insert own health notes"
  ON health_notes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Users can update own health notes"
  ON health_notes FOR UPDATE
  TO authenticated
  USING (auth.uid() = customer_id)
  WITH CHECK (auth.uid() = customer_id);

-- Campaigns table
CREATE TABLE IF NOT EXISTS campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  description text DEFAULT '',
  start_date date NOT NULL,
  end_date date NOT NULL,
  multiplier numeric NOT NULL DEFAULT 2,
  active boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view active campaigns"
  ON campaigns FOR SELECT
  TO authenticated
  USING (active = true);

-- Add customer_id FK to appointments for linking bookings to profiles
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'appointments' AND column_name = 'customer_id'
  ) THEN
    ALTER TABLE appointments ADD COLUMN customer_id uuid REFERENCES profiles(id) ON DELETE SET NULL;
  END IF;
END $$;

-- Add early_booking_bonus flag to appointments
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'appointments' AND column_name = 'early_booking_bonus'
  ) THEN
    ALTER TABLE appointments ADD COLUMN early_booking_bonus boolean DEFAULT false;
  END IF;
END $$;

-- Add points_credited flag to appointments
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'appointments' AND column_name = 'points_credited'
  ) THEN
    ALTER TABLE appointments ADD COLUMN points_credited boolean DEFAULT false;
  END IF;
END $$;
