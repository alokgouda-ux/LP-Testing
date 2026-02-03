-- Loyalty Program - Supabase Tables
-- Run this migration in your Supabase SQL editor

-- My claims
CREATE TABLE IF NOT EXISTS my_claims (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  claim_type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  points_used INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Catalogue
CREATE TABLE IF NOT EXISTS catalogue (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  points_required INTEGER NOT NULL,
  image_url TEXT,
  category TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Leaderboard
CREATE TABLE IF NOT EXISTS leaderboard (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  user_name TEXT NOT NULL,
  rank INTEGER NOT NULL,
  points INTEGER NOT NULL,
  period TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Spin and Win
CREATE TABLE IF NOT EXISTS spin_and_win (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  spin_result TEXT NOT NULL,
  prize TEXT,
  points_won INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Promotional Offers
CREATE TABLE IF NOT EXISTS promotional_offers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  valid_from TIMESTAMPTZ NOT NULL,
  valid_until TIMESTAMPTZ NOT NULL,
  points_bonus INTEGER,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (Row Level Security) - adjust policies per your auth needs
ALTER TABLE my_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE catalogue ENABLE ROW LEVEL SECURITY;
ALTER TABLE leaderboard ENABLE ROW LEVEL SECURITY;
ALTER TABLE spin_and_win ENABLE ROW LEVEL SECURITY;
ALTER TABLE promotional_offers ENABLE ROW LEVEL SECURITY;

-- Example policies (allow read for authenticated users, adjust as needed)
-- CREATE POLICY "Users can view own claims" ON my_claims FOR SELECT USING (auth.uid() = user_id);
-- CREATE POLICY "Anyone can view catalogue" ON catalogue FOR SELECT USING (true);
-- CREATE POLICY "Anyone can view leaderboard" ON leaderboard FOR SELECT USING (true);
-- etc.
