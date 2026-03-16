import { Gift, Users, Cake, Zap, Clock, CalendarDays, Star } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { useAuth } from '../context/AuthContext';

interface LoyaltyProgramProps {
  onOpenAuth: () => void;
}

const EARNING_RULES = [
  {
    icon: Star,
    title: 'Punten per sessie',
    description: '1 punt voor elke €20 besteed. Een sessie van €80 levert je 4 punten op, een sessie van €120 levert 6 punten op.',
    color: 'sage',
  },
  {
    icon: Users,
    title: 'Verwijs een vriend',
    description: 'Deel je persoonlijke referral code. Zodra je vriend zijn eerste sessie boekt, ontvangen jullie allebei 10 bonuspunten.',
    color: 'terracotta',
  },
  {
    icon: Cake,
    title: 'Verjaardagsbonus',
    description: 'Op jouw verjaardag ontvang je automatisch 10 bonuspunten als verjaardagscadeau van BBalanced.',
    color: 'amber',
  },
  {
    icon: Zap,
    title: 'Maandelijkse reeks',
    description: 'Boek 3 of meer sessies in dezelfde kalendermaand en verdien een extra bonusbedrag van 5 punten voor jouw trouw.',
    color: 'sage',
  },
  {
    icon: Clock,
    title: 'Vroeg boeken',
    description: 'Boek je afspraak minstens 2 weken op voorhand? Dan verdien je automatisch 2 extra punten bij voltooiing.',
    color: 'terracotta',
  },
  {
    icon: CalendarDays,
    title: 'Seizoenscampagnes',
    description: 'Tijdens speciale periodes worden er dubbele punten uitgereikt. Houd je account in de gaten voor actieve campagnes.',
    color: 'amber',
  },
];

const REWARD_EXAMPLES = [
  { points: 65, label: 'Gratis massage sessie', description: '45 minuten hoofd-, nek-, schoudermassage' },
  { points: 80, label: 'Gratis sessie naar keuze', description: '60 minuten massage, MER of Amanae' },
  { points: 120, label: 'Gratis sessie naar keuze', description: '90 minuten massage, MER of Amanae' },
];

const COLOR_MAP = {
  sage: {
    icon: 'bg-sage-100 text-sage-700',
    border: 'border-sage-100',
  },
  terracotta: {
    icon: 'bg-terracotta-50 text-terracotta-600',
    border: 'border-terracotta-100',
  },
  amber: {
    icon: 'bg-amber-50 text-amber-600',
    border: 'border-amber-100',
  },
};

export default function LoyaltyProgram({ onOpenAuth }: LoyaltyProgramProps) {
  const ref = useReveal();
  const { user, profile } = useAuth();

  return (
    <section id="loyalty" className="section-padding bg-cream-100">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="reveal text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-terracotta-600 bg-terracotta-50 px-4 py-1.5 rounded-full mb-4">
            Loyaliteitsprogramma
          </span>
          <h2 className="section-heading">Elke sessie beloond</h2>
          <p className="section-subheading mx-auto text-center">
            Spaar punten bij elke behandeling en wissel ze in voor kortingen, gratis sessies en exclusieve voordelen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {EARNING_RULES.map((rule) => {
            const colors = COLOR_MAP[rule.color as keyof typeof COLOR_MAP];
            return (
              <div
                key={rule.title}
                className={`bg-white rounded-2xl p-6 shadow-soft border ${colors.border} hover:shadow-lifted transition-shadow duration-300`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${colors.icon}`}>
                  <rule.icon size={20} />
                </div>
                <h3 className="text-base font-semibold text-stone-900 mb-2">{rule.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{rule.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-soft p-8 mb-10">
          <div className="text-center mb-8">
            <h3 className="text-xl font-semibold text-stone-900 mb-2">Wat kun je verdienen?</h3>
            <p className="text-sm text-stone-500">Voorbeelden van beloningen die je kunt inwisselen met je punten</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {REWARD_EXAMPLES.map((reward, i) => (
              <div key={i} className="text-center p-4 rounded-xl bg-cream-50 border border-cream-200">
                <div className="w-12 h-12 rounded-full bg-sage-600 text-white text-sm font-bold flex items-center justify-center mx-auto mb-3">
                  {reward.points}
                </div>
                <p className="text-sm font-semibold text-stone-800 leading-tight mb-1">{reward.label}</p>
                <p className="text-xs text-stone-400">{reward.description}</p>
              </div>
            ))}
          </div>
        </div>

        {user && profile ? (
          <div className="bg-sage-700 rounded-2xl p-8 text-white text-center">
            <Gift size={32} className="mx-auto mb-3 text-sage-200" />
            <h3 className="text-xl font-semibold mb-2">
              Welkom terug, {profile.full_name.split(' ')[0]}!
            </h3>
            <p className="text-sage-200 text-sm mb-1">Je spaart al mee. Bekijk je puntensaldo en voordelen in je account.</p>
            <p className="text-xs text-sage-300 mt-1">Jouw referral code: <span className="font-bold text-white">{profile.referral_code}</span></p>
          </div>
        ) : (
          <div className="bg-sage-700 rounded-2xl p-8 text-white text-center">
            <Gift size={32} className="mx-auto mb-3 text-sage-200" />
            <h3 className="text-xl font-semibold mb-2">Begin vandaag met sparen</h3>
            <p className="text-sage-200 text-sm mb-6 max-w-md mx-auto">
              Maak een gratis account aan en begin meteen punten te verdienen bij je volgende sessie. Vul je geboortedatum in voor een automatische verjaardagsbonus.
            </p>
            <button
              onClick={onOpenAuth}
              className="inline-flex items-center gap-2 bg-white text-sage-700 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-cream-100 transition-colors duration-200"
            >
              <Gift size={16} />
              Maak een account aan
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
