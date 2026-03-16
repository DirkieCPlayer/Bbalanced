import { supabase } from './supabase';

export const OPENING_HOURS: Record<number, { open: string; close: string; location: string } | null> = {
  0: null,
  1: { open: '14:00', close: '18:30', location: 'Fazantenstraat 48, 9940 Evergem' },
  2: { open: '09:00', close: '18:30', location: 'Fazantenstraat 48, 9940 Evergem' },
  3: { open: '09:00', close: '21:00', location: 'Fazantenstraat 48, 9940 Evergem' },
  4: { open: '09:00', close: '18:00', location: 'Tanu — Grote Baan 18, 9920 Lievegem' },
  5: { open: '09:00', close: '17:30', location: 'Fazantenstraat 48, 9940 Evergem' },
  6: { open: '09:00', close: '12:30', location: 'Fazantenstraat 48, 9940 Evergem' },
};

export function generateTimeSlots(open: string, close: string, durationMinutes: number): string[] {
  const slots: string[] = [];
  const [openH, openM] = open.split(':').map(Number);
  const [closeH, closeM] = close.split(':').map(Number);
  const openTotal = openH * 60 + openM;
  const closeTotal = closeH * 60 + closeM;

  let current = openTotal;
  while (current + durationMinutes <= closeTotal) {
    const h = Math.floor(current / 60).toString().padStart(2, '0');
    const m = (current % 60).toString().padStart(2, '0');
    slots.push(`${h}:${m}`);
    current += durationMinutes;
  }
  return slots;
}

export function isAvailableDay(date: Date): boolean {
  const day = date.getDay();
  return OPENING_HOURS[day] !== null;
}

export function getLocationForDate(date: Date): string {
  const day = date.getDay();
  return OPENING_HOURS[day]?.location ?? 'Fazantenstraat 48, 9940 Evergem';
}

export async function getBookedSlots(date: string): Promise<string[]> {
  const { data } = await supabase
    .from('appointments')
    .select('time_slot')
    .eq('appointment_date', date)
    .neq('status', 'cancelled');
  return data?.map((r) => r.time_slot) ?? [];
}

export async function getBlockedSlots(date: string): Promise<string[]> {
  const { data } = await supabase
    .from('blocked_slots')
    .select('time_slot')
    .eq('blocked_date', date);
  return data?.map((r) => r.time_slot) ?? [];
}

export function formatDateNL(date: Date): string {
  return date.toLocaleDateString('nl-BE', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function getDayNameNL(day: number): string {
  const days = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'];
  return days[day];
}

export const MONTHS_NL = [
  'Januari', 'Februari', 'Maart', 'April', 'Mei', 'Juni',
  'Juli', 'Augustus', 'September', 'Oktober', 'November', 'December',
];

export const DAYS_NL_SHORT = ['Zo', 'Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za'];
