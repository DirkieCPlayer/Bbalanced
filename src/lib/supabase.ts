import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Service = {
  id: string;
  name: string;
  description: string;
  duration_minutes: number;
  price_eur: number | null;
  location_note: string;
  sort_order: number;
  active: boolean;
};

export type Appointment = {
  id?: string;
  service_id: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  appointment_date: string;
  time_slot: string;
  location: string;
  status?: string;
  notes?: string;
  customer_id?: string;
  early_booking_bonus?: boolean;
  points_credited?: boolean;
};

export type GiftVoucherRequest = {
  requester_name: string;
  requester_email: string;
  recipient_name: string;
  amount_eur?: number;
  service_name?: string;
  personal_message: string;
};

export type ContactMessage = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export type Profile = {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  date_of_birth: string | null;
  preferred_location: string;
  preferred_treatment: string;
  preferred_time_of_day: string;
  notifications_opt_in: boolean;
  referral_code: string;
  referred_by: string;
  created_at: string;
  updated_at: string;
};

export type LoyaltyPoints = {
  id: string;
  customer_id: string;
  balance: number;
  lifetime_earned: number;
  updated_at: string;
};

export type LoyaltyTransaction = {
  id: string;
  customer_id: string;
  type: 'session_earn' | 'referral_bonus' | 'birthday_bonus' | 'streak_bonus' | 'early_booking_bonus' | 'seasonal_bonus' | 'redemption';
  points: number;
  description: string;
  reference_id: string | null;
  created_at: string;
};

export type Referral = {
  id: string;
  referrer_id: string;
  referred_email: string;
  referred_user_id: string | null;
  status: 'pending' | 'completed';
  bonus_credited: boolean;
  created_at: string;
  updated_at: string;
};

export type SessionStreak = {
  id: string;
  customer_id: string;
  year: number;
  month: number;
  session_count: number;
  bonus_credited: boolean;
};

export type HealthNote = {
  id: string;
  customer_id: string;
  content: string;
  updated_at: string;
};

export type Campaign = {
  id: string;
  name: string;
  description: string;
  start_date: string;
  end_date: string;
  multiplier: number;
  active: boolean;
  created_at: string;
};
