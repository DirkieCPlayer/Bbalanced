import { useEffect, useState } from 'react';
import { CalendarDays, Clock, MapPin, Star, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

type AppointmentRow = {
  id: string;
  service_id: string;
  client_name: string;
  appointment_date: string;
  time_slot: string;
  location: string;
  status: string;
  notes: string | null;
  early_booking_bonus: boolean;
  points_credited: boolean;
  services: { name: string; duration_minutes: number; price_eur: number | null } | null;
};

interface SessionsTabProps {
  onOpenBooking: () => void;
}

export default function SessionsTab({ onOpenBooking }: SessionsTabProps) {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<AppointmentRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const { data } = await supabase
        .from('appointments')
        .select('*, services(name, duration_minutes, price_eur)')
        .eq('customer_id', user!.id)
        .order('appointment_date', { ascending: false });
      setAppointments((data ?? []) as AppointmentRow[]);
      setLoading(false);
    }
    load();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 size={24} className="animate-spin text-sage-500" />
      </div>
    );
  }

  const today = new Date().toISOString().split('T')[0];
  const upcoming = appointments.filter(a => a.appointment_date >= today && a.status !== 'cancelled');
  const past = appointments.filter(a => a.appointment_date < today || a.status === 'cancelled');

  function calcPoints(price: number | null) {
    if (!price) return 0;
    return Math.floor(price / 10);
  }

  function formatDate(d: string) {
    return new Date(d).toLocaleDateString('nl-BE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  const STATUS_LABELS: Record<string, { label: string; classes: string }> = {
    pending: { label: 'In afwachting', classes: 'bg-amber-50 text-amber-700' },
    confirmed: { label: 'Bevestigd', classes: 'bg-sage-100 text-sage-700' },
    cancelled: { label: 'Geannuleerd', classes: 'bg-red-50 text-red-600' },
    completed: { label: 'Voltooid', classes: 'bg-stone-100 text-stone-500' },
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-sm font-semibold text-stone-700 mb-4 uppercase tracking-wide">Aankomende sessies</h3>
        {upcoming.length === 0 ? (
          <div className="text-center py-10 bg-white border border-stone-100 rounded-2xl">
            <CalendarDays size={28} className="mx-auto text-stone-300 mb-3" />
            <p className="text-sm text-stone-400 mb-4">Geen aankomende afspraken</p>
            <button onClick={onOpenBooking} className="btn-primary text-sm">
              Boek een sessie
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {upcoming.map(a => {
              const statusInfo = STATUS_LABELS[a.status] ?? STATUS_LABELS.pending;
              return (
                <div key={a.id} className="bg-white border border-stone-100 rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h4 className="font-semibold text-stone-900">{a.services?.name ?? 'Behandeling'}</h4>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusInfo.classes}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-stone-500">
                    <span className="flex items-center gap-1"><CalendarDays size={12} />{formatDate(a.appointment_date)}</span>
                    <span className="flex items-center gap-1"><Clock size={12} />{a.time_slot}</span>
                    <span className="flex items-center gap-1"><MapPin size={12} />{a.location}</span>
                  </div>
                  {a.services?.duration_minutes && (
                    <p className="text-xs text-stone-400 mt-2">{a.services.duration_minutes} minuten</p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-sm font-semibold text-stone-700 mb-4 uppercase tracking-wide">Sessiegeschiedenis</h3>
        {past.length === 0 ? (
          <p className="text-sm text-stone-400 text-center py-8">Nog geen afgelopen sessies.</p>
        ) : (
          <div className="space-y-3">
            {past.map(a => {
              const pts = calcPoints(a.services?.price_eur ?? null);
              return (
                <div key={a.id} className="bg-white border border-stone-100 rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="font-semibold text-stone-800">{a.services?.name ?? 'Behandeling'}</h4>
                    {a.status === 'completed' && pts > 0 && (
                      <span className="flex items-center gap-1 text-xs text-sage-600 font-semibold bg-sage-50 px-2.5 py-1 rounded-full">
                        <Star size={11} />+{pts} punten
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-stone-400">
                    <span className="flex items-center gap-1"><CalendarDays size={12} />{formatDate(a.appointment_date)}</span>
                    <span className="flex items-center gap-1"><Clock size={12} />{a.time_slot}</span>
                    <span className="flex items-center gap-1"><MapPin size={12} />{a.location}</span>
                  </div>
                  {a.services?.price_eur && (
                    <p className="text-xs text-stone-400 mt-2">€{a.services.price_eur} · {a.services.duration_minutes} min.</p>
                  )}
                  <button
                    onClick={onOpenBooking}
                    className="mt-3 text-xs text-sage-600 hover:text-sage-700 font-medium flex items-center gap-1"
                  >
                    <CalendarDays size={12} />
                    Opnieuw boeken
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
