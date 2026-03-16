/*
  # BBalanced Website - Initial Database Schema

  ## Summary
  This migration creates all tables required for the BBalanced website,
  including services, appointments (online booking), blocked time slots,
  gift voucher requests, and general contact messages.

  ## Tables Created

  ### 1. services
  - Master list of treatments offered by BBalanced
  - Columns: id, name, description, duration_minutes, price_eur, location_note, sort_order, active

  ### 2. appointments
  - Stores all booking requests from clients
  - Columns: id, service_id, client_name, client_email, client_phone, appointment_date,
    time_slot, location, status, notes, created_at
  - Status values: 'pending' | 'confirmed' | 'cancelled'

  ### 3. blocked_slots
  - Allows Gerda to mark specific dates/times as unavailable
  - Columns: id, blocked_date, time_slot, reason, created_at

  ### 4. gift_voucher_requests
  - Stores gift voucher purchase requests
  - Columns: id, requester_name, requester_email, recipient_name, amount_eur,
    service_name, personal_message, created_at

  ### 5. contact_messages
  - General contact form submissions
  - Columns: id, name, email, phone, message, created_at

  ## Security
  - RLS enabled on all tables
  - Public INSERT allowed for appointments, gift vouchers, contact messages (client-facing forms)
  - No public SELECT on sensitive data (appointments, messages)
  - services table is publicly readable (needed to show booking options)
*/

-- ============================================================
-- SERVICES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  duration_minutes integer NOT NULL DEFAULT 60,
  price_eur numeric(8,2),
  location_note text DEFAULT '',
  sort_order integer DEFAULT 0,
  active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Services are publicly readable"
  ON services FOR SELECT
  TO anon, authenticated
  USING (active = true);

-- ============================================================
-- APPOINTMENTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id uuid REFERENCES services(id) ON DELETE SET NULL,
  client_name text NOT NULL,
  client_email text NOT NULL,
  client_phone text NOT NULL DEFAULT '',
  appointment_date date NOT NULL,
  time_slot text NOT NULL,
  location text NOT NULL DEFAULT 'Fazantenstraat 48, 9940 Evergem',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create an appointment"
  ON appointments FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Appointments not publicly readable"
  ON appointments FOR SELECT
  TO authenticated
  USING (true);

-- ============================================================
-- BLOCKED SLOTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS blocked_slots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  blocked_date date NOT NULL,
  time_slot text NOT NULL,
  reason text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  UNIQUE(blocked_date, time_slot)
);

ALTER TABLE blocked_slots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Blocked slots publicly readable for booking"
  ON blocked_slots FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Only authenticated can manage blocked slots"
  ON blocked_slots FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- ============================================================
-- GIFT VOUCHER REQUESTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS gift_voucher_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_name text NOT NULL,
  requester_email text NOT NULL,
  recipient_name text NOT NULL DEFAULT '',
  amount_eur numeric(8,2),
  service_name text DEFAULT '',
  personal_message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE gift_voucher_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a gift voucher request"
  ON gift_voucher_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- ============================================================
-- CONTACT MESSAGES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can send a contact message"
  ON contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- ============================================================
-- SEED: DEFAULT SERVICES
-- ============================================================
INSERT INTO services (name, description, duration_minutes, price_eur, location_note, sort_order) VALUES
(
  'Holistische Massage',
  'Een ontspannende holistische massage waarbij lichaam en geest tot rust komen. Met zachte, vloeiende bewegingen worden spanning en stress losgelaten. De massage richt zich op het hele lichaam en stimuleert de bloedsomloop en het lymfestelsel.',
  60,
  75.00,
  '',
  1
),
(
  'Myofasciale Energetic Release (MER)',
  'MER is een krachtige en unieke massagetechniek die diep inwerkt op lichaam én geest. Het richt zich op de myofascia — een netwerk van bindweefsel — en helpt vastzittende spanningen los te laten. Door gerichte druk, bewuste ademhaling en energetische technieken werkt MER niet alleen op lichamelijke klachten, maar helpt het ook om emotionele spanningen te doorbreken.',
  90,
  110.00,
  '',
  2
),
(
  'Amanae — Emotioneel Lichaamswerk',
  'Amanae is een vorm van emotioneel transformerend lichaamswerk. Via diepe bewuste ademhaling, stevige druk en lichamelijke aanwezigheid komt oude vastgezette energie terug naar de oppervlakte. Een release kan optreden — emotioneel, maar ook fysiek. Het lichaam laat enkel toe wat het aankan.',
  90,
  110.00,
  '',
  3
),
(
  'EFT — Emotional Freedom Techniques',
  'EFT, ook gekend als Tapping, is een techniek waarbij specifieke acupunctuurpunten worden getapt terwijl je je focust op een emotionele of fysieke klacht. Het helpt bij het verwerken van angst, stress, trauma en negatieve overtuigingen, en herstelt de energiebalans in het lichaam.',
  60,
  75.00,
  '',
  4
)
ON CONFLICT DO NOTHING;
