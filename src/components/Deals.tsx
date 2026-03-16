import { Tag, Sparkles, CalendarDays } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const DEALS = [
  {
    tag: 'Meest populair',
    title: '3-Sessie Bundel',
    subtitle: 'Holistische Massage of MER',
    description: 'Koop 3 sessies in één keer en geniet van 10% korting op de totaalprijs. Ideaal als je een dieper transformatieproces wil doorlopen.',
    originalPrice: 225,
    discountedPrice: 202,
    saving: 23,
    duration: '60 of 90 min per sessie',
    highlight: true,
    icon: Sparkles,
  },
  {
    tag: 'Instapformule',
    title: 'Kennismaking Massage',
    subtitle: 'Holistische Massage',
    description: 'Nog nooit bij BBalanced geweest? Maak kennis met mijn aanpak via een uitgebreide holistische massage. Volledig gericht op ontspanning en loslaten.',
    originalPrice: null,
    discountedPrice: 75,
    saving: null,
    duration: '60 minuten',
    highlight: false,
    icon: Tag,
  },
  {
    tag: 'Transformatie',
    title: 'Amanae Kennismaking',
    subtitle: 'Emotioneel Lichaamswerk',
    description: 'Jouw eerste stap in emotioneel lichaamswerk. In deze sessie verken je op een veilige manier wat Amanae voor jou kan betekenen.',
    originalPrice: null,
    discountedPrice: 110,
    saving: null,
    duration: '90 minuten',
    highlight: false,
    icon: Tag,
  },
];

interface DealsProps {
  onOpenBooking: () => void;
}

export default function Deals({ onOpenBooking }: DealsProps) {
  const ref = useReveal();

  return (
    <section id="deals" className="section-padding bg-cream-100">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="reveal text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-terracotta-600 bg-terracotta-50 px-4 py-1.5 rounded-full mb-4">
            Deals &amp; Pakketten
          </span>
          <h2 className="section-heading">Kies de formule<br />die bij jou past</h2>
          <p className="section-subheading mx-auto text-center">
            Van een eerste kennismaking tot een volledig transformatietraject — er is een passend aanbod voor elke nood.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEALS.map((deal) => (
            <div
              key={deal.title}
              className={`relative rounded-2xl p-6 flex flex-col ${
                deal.highlight
                  ? 'bg-sage-700 text-white shadow-lifted ring-2 ring-sage-500'
                  : 'bg-white shadow-soft'
              }`}
            >
              {deal.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-terracotta-500 text-white text-xs font-semibold px-4 py-1 rounded-full shadow-soft">
                    Beste keuze
                  </span>
                </div>
              )}

              <div className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full w-fit mb-4 ${
                deal.highlight ? 'bg-sage-600 text-sage-100' : 'bg-stone-100 text-stone-500'
              }`}>
                <deal.icon size={12} />
                {deal.tag}
              </div>

              <h3 className={`text-xl font-semibold mb-1 ${deal.highlight ? 'text-white' : 'text-stone-900'}`}>
                {deal.title}
              </h3>
              <p className={`text-xs mb-4 ${deal.highlight ? 'text-sage-200' : 'text-stone-400'}`}>
                {deal.subtitle} · {deal.duration}
              </p>
              <p className={`text-sm leading-relaxed flex-1 mb-6 ${deal.highlight ? 'text-sage-100' : 'text-stone-500'}`}>
                {deal.description}
              </p>

              <div className={`border-t pt-5 ${deal.highlight ? 'border-sage-600' : 'border-stone-100'}`}>
                <div className="flex items-end gap-2 mb-4">
                  <span className={`text-3xl font-bold ${deal.highlight ? 'text-white' : 'text-stone-900'}`}>
                    €{deal.discountedPrice}
                  </span>
                  {deal.originalPrice && (
                    <span className={`text-sm line-through mb-1 ${deal.highlight ? 'text-sage-300' : 'text-stone-400'}`}>
                      €{deal.originalPrice}
                    </span>
                  )}
                  {deal.saving && (
                    <span className="text-xs bg-terracotta-100 text-terracotta-700 font-semibold px-2 py-0.5 rounded-full mb-1">
                      -{deal.saving}€
                    </span>
                  )}
                </div>
                <button
                  onClick={onOpenBooking}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    deal.highlight
                      ? 'bg-white text-sage-700 hover:bg-cream-100'
                      : 'bg-sage-600 text-white hover:bg-sage-700'
                  }`}
                >
                  <CalendarDays size={15} />
                  Boek dit pakket
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
