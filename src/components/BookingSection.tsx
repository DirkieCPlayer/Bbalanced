import { CalendarDays, Clock, MapPin, Phone } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const HOURS = [
  { day: 'Maandag', hours: '14:00 – 18:30', location: 'Evergem' },
  { day: 'Dinsdag', hours: '09:00 – 18:30', location: 'Evergem' },
  { day: 'Woensdag', hours: '09:00 – 21:00', location: 'Evergem' },
  { day: 'Donderdag', hours: '09:00 – 18:00', location: 'Lievegem (Tanu)' },
  { day: 'Vrijdag', hours: '09:00 – 17:30', location: 'Evergem' },
  { day: 'Zaterdag', hours: '09:00 – 12:30', location: 'Evergem' },
];

interface BookingSectionProps {
  onOpenBooking: () => void;
}

export default function BookingSection({ onOpenBooking }: BookingSectionProps) {
  const ref = useReveal();

  return (
    <section id="boeking" className="section-padding bg-stone-950">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="reveal grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-sage-400 bg-sage-900/30 px-4 py-1.5 rounded-full mb-4">
              Online Boeken
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-white mb-5">
              Plan jouw sessie<br />
              <span className="text-sage-400">eenvoudig online</span>
            </h2>
            <p className="text-stone-400 text-sm leading-relaxed mb-8">
              Kies jouw behandeling, selecteer een beschikbare dag en tijdslot,
              en bevestig je gegevens. Je ontvangt een bevestiging zo snel mogelijk.
            </p>

            <div className="space-y-3 mb-8">
              {[
                { icon: CalendarDays, text: 'Kies jouw behandeling en gewenste datum' },
                { icon: Clock, text: 'Selecteer een beschikbaar tijdslot' },
                { icon: MapPin, text: 'Kies je locatie: Evergem of Lievegem (do)' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-sage-600/20 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-sage-400" />
                  </div>
                  <span className="text-stone-300 text-sm">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={onOpenBooking} className="btn-primary justify-center sm:justify-start">
                <CalendarDays size={17} />
                Boek Online
              </button>
              <a href="tel:+32479646552" className="inline-flex items-center gap-2 text-stone-300 hover:text-white transition-colors text-sm font-medium py-3">
                <Phone size={15} />
                +32 479 64 65 52
              </a>
            </div>
          </div>

          <div className="bg-stone-900 rounded-2xl p-6 border border-stone-800">
            <h3 className="text-sm font-semibold text-stone-300 uppercase tracking-wider mb-5">
              Openingsuren
            </h3>
            <div className="space-y-3">
              {HOURS.map(({ day, hours, location }) => (
                <div key={day} className="flex items-center justify-between py-2 border-b border-stone-800 last:border-0">
                  <div>
                    <span className="text-sm text-white font-medium">{day}</span>
                    {day === 'Donderdag' ? (
                      <span className="ml-2 text-xs text-sage-400 font-bold">{location}</span>
                    ) : (
                      <span className="ml-2 text-xs text-stone-500">{location}</span>
                    )}
                  </div>
                  <span className="text-sm text-sage-400 font-medium">{hours}</span>
                </div>
              ))}
              <div className="pt-2 text-xs text-stone-500 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sage-500 inline-block" />
                Op afspraak — zondag gesloten
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-stone-800 space-y-2">
              <div className="flex items-start gap-2 text-xs text-stone-400">
                <MapPin size={13} className="text-stone-400 shrink-0 mt-0.5" />
                <span>Fazantenstraat 48, 9940 Evergem</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-sage-400 font-bold">
                <MapPin size={13} className="text-sage-400 shrink-0 mt-0.5" />
                <span>Tanu — Grote Baan 18, 9920 Lievegem <em>(donderdag)</em></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
