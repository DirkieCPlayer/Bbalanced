import { useState, useEffect } from 'react';
import { X, Check, CalendarDays, Clock, MapPin, User, Mail, Phone, ChevronLeft, Star } from 'lucide-react';
import BookingCalendar from './BookingCalendar';
import { supabase } from '../../lib/supabase';
import { formatDateNL } from '../../lib/booking';
import type { Service } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  services: Service[];
  preselectedService?: Service | null;
}

type Step = 'service' | 'datetime' | 'details' | 'confirm';

interface ServiceOption {
  duration_minutes: number;
  price_eur: number;
}

interface GroupedService {
  id: string;
  name: string;
  options: ServiceOption[];
  sort_order: number;
}

const STATIC_GROUPED: GroupedService[] = [
  {
    id: 'holistische-massage',
    name: 'Holistische Massage',
    options: [
      { duration_minutes: 45, price_eur: 65 },
      { duration_minutes: 60, price_eur: 80 },
      { duration_minutes: 90, price_eur: 120 },
    ],
    sort_order: 1,
  },
  {
    id: 'mer',
    name: 'Myofasciale Energetic Release (MER)',
    options: [
      { duration_minutes: 60, price_eur: 80 },
      { duration_minutes: 90, price_eur: 120 },
    ],
    sort_order: 2,
  },
  {
    id: 'amanae',
    name: 'Amanae — Emotioneel Lichaamswerk',
    options: [
      { duration_minutes: 60, price_eur: 80 },
      { duration_minutes: 90, price_eur: 120 },
    ],
    sort_order: 3,
  },
  {
    id: 'emdr',
    name: 'EMDR',
    options: [
      { duration_minutes: 60, price_eur: 80 },
    ],
    sort_order: 4,
  },
];

const STATIC_SERVICES: Service[] = [
  { id: '1', name: 'Holistische Massage', description: '', duration_minutes: 45, price_eur: 65, location_note: '', sort_order: 1, active: true },
  { id: '1b', name: 'Holistische Massage', description: '', duration_minutes: 60, price_eur: 80, location_note: '', sort_order: 1, active: true },
  { id: '1c', name: 'Holistische Massage', description: '', duration_minutes: 90, price_eur: 120, location_note: '', sort_order: 1, active: true },
  { id: '2', name: 'Myofasciale Energetic Release (MER)', description: '', duration_minutes: 60, price_eur: 80, location_note: '', sort_order: 2, active: true },
  { id: '2b', name: 'Myofasciale Energetic Release (MER)', description: '', duration_minutes: 90, price_eur: 120, location_note: '', sort_order: 2, active: true },
  { id: '3', name: 'Amanae — Emotioneel Lichaamswerk', description: '', duration_minutes: 60, price_eur: 80, location_note: '', sort_order: 3, active: true },
  { id: '3b', name: 'Amanae — Emotioneel Lichaamswerk', description: '', duration_minutes: 90, price_eur: 120, location_note: '', sort_order: 3, active: true },
  { id: '4', name: 'EMDR', description: '', duration_minutes: 60, price_eur: 80, location_note: '', sort_order: 4, active: true },
];

void STATIC_SERVICES;

function buildGrouped(services: Service[]): GroupedService[] {
  if (services.length === 0) return STATIC_GROUPED;
  const map = new Map<string, GroupedService>();
  for (const s of services) {
    if (map.has(s.name)) {
      map.get(s.name)!.options.push({ duration_minutes: s.duration_minutes, price_eur: s.price_eur ?? 0 });
      map.get(s.name)!.options.sort((a, b) => a.duration_minutes - b.duration_minutes);
    } else {
      map.set(s.name, { id: s.id, name: s.name, options: [{ duration_minutes: s.duration_minutes, price_eur: s.price_eur ?? 0 }], sort_order: s.sort_order });
    }
  }
  return Array.from(map.values()).sort((a, b) => a.sort_order - b.sort_order);
}

function resolveService(services: Service[], grouped: GroupedService, option: ServiceOption): Service {
  const match = services.find(s => s.name === grouped.name && s.duration_minutes === option.duration_minutes);
  if (match) return match;
  return { id: grouped.id, name: grouped.name, description: '', duration_minutes: option.duration_minutes, price_eur: option.price_eur, location_note: '', sort_order: grouped.sort_order, active: true };
}

export default function BookingModal({ isOpen, onClose, services, preselectedService }: BookingModalProps) {
  const { user, profile } = useAuth();
  const groupedServices = buildGrouped(services);

  const initialGroup = preselectedService
    ? groupedServices.find(g => g.name === preselectedService.name) ?? null
    : null;
  const initialOption = initialGroup
    ? initialGroup.options.find(o => o.duration_minutes === preselectedService?.duration_minutes) ?? initialGroup.options[0]
    : null;

  const [step, setStep] = useState<Step>(preselectedService ? 'datetime' : 'service');
  const [selectedGroup, setSelectedGroup] = useState<GroupedService | null>(initialGroup);
  const [selectedOption, setSelectedOption] = useState<ServiceOption | null>(initialOption);
  const selectedService: Service | null = selectedGroup && selectedOption ? resolveService(services, selectedGroup, selectedOption) : null;
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (profile && isOpen) {
      setForm(f => ({
        ...f,
        name: f.name || profile.full_name,
        email: f.email || profile.email,
        phone: f.phone || profile.phone,
      }));
    }
  }, [profile, isOpen]);

  useEffect(() => {
    if (preselectedService) {
      const grp = groupedServices.find(g => g.name === preselectedService.name) ?? null;
      const opt = grp?.options.find(o => o.duration_minutes === preselectedService.duration_minutes) ?? grp?.options[0] ?? null;
      setSelectedGroup(grp);
      setSelectedOption(opt);
      setStep('datetime');
    }
  }, [preselectedService]);

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        if (!preselectedService) {
          setStep('service');
          setSelectedGroup(null);
          setSelectedOption(null);
        } else {
          const grp = groupedServices.find(g => g.name === preselectedService.name) ?? null;
          const opt = grp?.options.find(o => o.duration_minutes === preselectedService.duration_minutes) ?? grp?.options[0] ?? null;
          setStep('datetime');
          setSelectedGroup(grp);
          setSelectedOption(opt);
        }
        setSelectedDate(null);
        setSelectedSlot(null);
        setForm({ name: profile?.full_name ?? '', email: profile?.email ?? '', phone: profile?.phone ?? '', notes: '' });
        setSubmitted(false);
        setError('');
      }, 300);
    }
  }, [isOpen, preselectedService]);

  const handleSlotSelected = (date: Date, slot: string, location: string) => {
    setSelectedDate(date);
    setSelectedSlot(slot);
    setSelectedLocation(location);
  };

  const handleSubmit = async () => {
    if (!selectedService || !selectedDate || !selectedSlot) return;
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Vul alle verplichte velden in.');
      return;
    }
    setError('');
    setSubmitting(true);

    const dateStr = selectedDate.toISOString().split('T')[0];
    const today = new Date().toISOString().split('T')[0];
    const daysAhead = Math.floor((selectedDate.getTime() - new Date(today).getTime()) / (1000 * 60 * 60 * 24));
    const earlyBooking = daysAhead >= 14;

    const { error: dbError } = await supabase.from('appointments').insert({
      service_id: selectedService.id,
      client_name: form.name.trim(),
      client_email: form.email.trim(),
      client_phone: form.phone.trim(),
      appointment_date: dateStr,
      time_slot: selectedSlot,
      location: selectedLocation,
      notes: form.notes.trim(),
      status: 'pending',
      customer_id: user?.id ?? null,
      early_booking_bonus: earlyBooking,
      points_credited: false,
    });

    setSubmitting(false);
    if (dbError) {
      setError('Er ging iets mis. Probeer opnieuw of neem contact op.');
    } else {
      setSubmitted(true);
    }
  };

  if (!isOpen) return null;

  const STEPS: Step[] = ['service', 'datetime', 'details', 'confirm'];
  const stepIndex = STEPS.indexOf(step);
  const pointsPreview = selectedOption ? Math.floor(selectedOption.price_eur / 10) : 0;

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full sm:max-w-2xl max-h-[95vh] sm:max-h-[90vh] rounded-t-3xl sm:rounded-3xl shadow-lifted flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 shrink-0">
          <div className="flex items-center gap-3">
            {stepIndex > 0 && !submitted && (
              <button
                onClick={() => {
                  if (step === 'datetime' && !preselectedService) setStep('service');
                  if (step === 'details') setStep('datetime');
                  if (step === 'confirm') setStep('details');
                }}
                className="p-1.5 rounded-lg hover:bg-stone-100 transition-colors text-stone-500"
              >
                <ChevronLeft size={18} />
              </button>
            )}
            <div>
              <h2 className="text-base font-semibold text-stone-900">
                {submitted ? 'Aanvraag verzonden' : 'Boek een Afspraak'}
              </h2>
              {!submitted && (
                <div className="flex items-center gap-1 mt-1">
                  {['Behandeling', 'Datum & Tijd', 'Gegevens'].map((label, i) => (
                    <div key={label} className="flex items-center gap-1">
                      <div className={`w-5 h-1 rounded-full transition-colors ${i <= stepIndex - (preselectedService ? 1 : 0) ? 'bg-sage-500' : 'bg-stone-200'}`} />
                    </div>
                  ))}
                  <span className="text-xs text-stone-400 ml-1">
                    Stap {Math.min(stepIndex + 1, 3)} van 3
                  </span>
                </div>
              )}
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-stone-100 text-stone-400 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submitted ? (
            <div className="flex flex-col items-center text-center py-8">
              <div className="w-16 h-16 rounded-full bg-sage-100 flex items-center justify-center mb-5">
                <Check size={30} className="text-sage-600" />
              </div>
              <h3 className="text-xl font-semibold text-stone-900 mb-2">Bedankt, {form.name.split(' ')[0]}!</h3>
              <p className="text-stone-500 text-sm max-w-sm leading-relaxed mb-6">
                Jouw afspraakverzoek is ontvangen. Ik neem zo snel mogelijk contact met je op ter bevestiging.
              </p>
              {user && pointsPreview > 0 && (
                <div className="flex items-center gap-2 bg-sage-50 text-sage-700 text-sm font-medium px-4 py-2.5 rounded-xl mb-5 border border-sage-200">
                  <Star size={15} />
                  Na de sessie verdien je {pointsPreview} punten op je saldo!
                </div>
              )}
              <div className="bg-cream-100 rounded-2xl p-5 w-full max-w-sm text-left space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <CalendarDays size={16} className="text-sage-500 shrink-0" />
                  <span className="text-stone-700">{selectedDate ? formatDateNL(selectedDate) : ''}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Clock size={16} className="text-sage-500 shrink-0" />
                  <span className="text-stone-700">{selectedSlot} — {selectedService?.name}</span>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin size={16} className="text-sage-500 shrink-0 mt-0.5" />
                  <span className="text-stone-700">{selectedLocation}</span>
                </div>
              </div>
              <button onClick={onClose} className="mt-6 btn-primary">
                Sluiten
              </button>
            </div>
          ) : (
            <>
              {step === 'service' && (
                <div className="space-y-3">
                  <p className="text-sm text-stone-500 mb-4">Welke behandeling wil je boeken?</p>
                  {groupedServices.map((grp) => {
                    const isSelected = selectedGroup?.id === grp.id;
                    const activeOpt = isSelected && selectedOption ? selectedOption : grp.options[0];
                    return (
                      <div
                        key={grp.id}
                        className={`rounded-2xl border-2 transition-all duration-200 overflow-hidden ${
                          isSelected ? 'border-sage-500 bg-sage-50' : 'border-stone-150 bg-stone-50'
                        }`}
                      >
                        <button
                          className="w-full text-left p-4 hover:bg-sage-50 transition-colors"
                          onClick={() => {
                            setSelectedGroup(grp);
                            setSelectedOption(grp.options[0]);
                          }}
                        >
                          <div className="text-sm font-semibold text-stone-900">{grp.name}</div>
                          <div className="text-xs text-stone-400 mt-0.5">
                            {grp.options.length > 1
                              ? `${grp.options[0].duration_minutes}–${grp.options[grp.options.length - 1].duration_minutes} min · vanaf €${grp.options[0].price_eur}`
                              : `${grp.options[0].duration_minutes} min · €${grp.options[0].price_eur}`}
                          </div>
                        </button>

                        {isSelected && grp.options.length > 1 && (
                          <div className="px-4 pb-4">
                            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">Kies duur & prijs</p>
                            <div className="flex flex-wrap gap-2">
                              {grp.options.map((opt) => {
                                const isOptSelected = activeOpt.duration_minutes === opt.duration_minutes;
                                return (
                                  <button
                                    key={opt.duration_minutes}
                                    onClick={() => setSelectedOption(opt)}
                                    className={`flex flex-col items-center px-3 py-2 rounded-xl border text-xs font-medium transition-all duration-200 leading-tight ${
                                      isOptSelected
                                        ? 'bg-sage-600 border-sage-600 text-white shadow-sm'
                                        : 'bg-white border-stone-200 text-stone-600 hover:border-sage-400 hover:text-sage-700'
                                    }`}
                                  >
                                    <span className="flex items-center gap-1">
                                      <Clock size={10} />
                                      {opt.duration_minutes} min
                                    </span>
                                    <span className={`mt-0.5 ${isOptSelected ? 'text-white/80' : 'text-stone-400'}`}>
                                      €{opt.price_eur}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {isSelected && (
                          <div className="px-4 pb-4">
                            {user && activeOpt.price_eur > 0 && (
                              <div className="flex items-center gap-1.5 text-xs text-sage-600 mb-3">
                                <Star size={12} />
                                Je verdient {Math.floor(activeOpt.price_eur / 10)} punten met deze boeking
                              </div>
                            )}
                            <button
                              onClick={() => setStep('datetime')}
                              className="w-full btn-primary justify-center py-2.5 text-sm"
                            >
                              Verder met {grp.name.split('—')[0].split('(')[0].trim()}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {step === 'datetime' && selectedGroup && selectedOption && selectedService && (
                <div>
                  <div className="bg-cream-100 rounded-xl p-3 mb-5 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-stone-400 uppercase tracking-wider mb-0.5">Geselecteerde behandeling</div>
                      <div className="text-sm font-medium text-stone-800">{selectedGroup.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-sage-600">{selectedOption.duration_minutes} min</div>
                      <div className="text-xs text-stone-400">€{selectedOption.price_eur}</div>
                    </div>
                  </div>
                  <BookingCalendar
                    durationMinutes={selectedService.duration_minutes}
                    onSelectSlot={handleSlotSelected}
                  />
                  {selectedDate && selectedSlot && (
                    <button
                      className="mt-5 w-full btn-primary justify-center"
                      onClick={() => setStep('details')}
                    >
                      Doorgaan
                    </button>
                  )}
                </div>
              )}

              {step === 'details' && (
                <div className="space-y-4">
                  <div className="bg-cream-100 rounded-xl p-4 space-y-2 mb-2">
                    <div className="flex items-center gap-2 text-xs text-stone-600">
                      <CalendarDays size={14} className="text-sage-500" />
                      {selectedDate ? formatDateNL(selectedDate) : ''} om {selectedSlot}
                    </div>
                    <div className="flex items-start gap-2 text-xs text-stone-600">
                      <MapPin size={14} className="text-sage-500 shrink-0 mt-0.5" />
                      {selectedLocation}
                    </div>
                    {user && pointsPreview > 0 && (
                      <div className="flex items-center gap-2 text-xs text-sage-600 pt-1 border-t border-cream-200 mt-1">
                        <Star size={12} />
                        Met deze sessie verdien je {pointsPreview} loyalty punten
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div className="relative">
                      <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type="text"
                        placeholder="Jouw naam *"
                        className="input-field pl-10"
                        value={form.name}
                        onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                      />
                    </div>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type="email"
                        placeholder="E-mailadres *"
                        className="input-field pl-10"
                        value={form.email}
                        onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                      />
                    </div>
                    <div className="relative">
                      <Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type="tel"
                        placeholder="Telefoonnummer *"
                        className="input-field pl-10"
                        value={form.phone}
                        onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))}
                      />
                    </div>
                    <textarea
                      placeholder="Bijkomende opmerkingen (optioneel)"
                      className="input-field resize-none"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm(f => ({ ...f, notes: e.target.value }))}
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-2">{error}</p>
                  )}

                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="w-full btn-primary justify-center disabled:opacity-60"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Verzenden...
                      </span>
                    ) : 'Afspraak Aanvragen'}
                  </button>

                  <p className="text-xs text-stone-400 text-center">
                    Annuleren is kosteloos tot 48u voor de afspraak.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
