import { Clock, Euro, ChevronDown, ChevronUp, Phone, Mail } from 'lucide-react';
import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import type { Service } from '../lib/supabase';

const SERVICE_IMAGES: Record<string, string> = {
  'Holistische Massage': '/Designer_(1).png',
  'Myofasciale Energetic Release (MER)': '/Designer_(2).png',
  'Amanae — Emotioneel Lichaamswerk': '/Designer.png',
  'EMDR': 'https://images.pexels.com/photos/3822166/pexels-photo-3822166.jpeg?auto=compress&cs=tinysrgb&w=800&q=80',
};

const SERVICE_IMAGE_FIT: Record<string, 'cover' | 'contain'> = {
  'Holistische Massage': 'contain',
  'Myofasciale Energetic Release (MER)': 'contain',
  'Amanae — Emotioneel Lichaamswerk': 'contain',
};

const FALLBACK_IMAGE = 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg?auto=compress&cs=tinysrgb&w=800&q=80';

interface PriceOption {
  duration: number;
  price: number;
}

interface StaticService {
  id: string;
  name: string;
  description: string;
  options: PriceOption[];
  sort_order: number;
}

const STATIC_SERVICES: StaticService[] = [
  {
    id: '1',
    name: 'Myofasciale Energetic Release (MER)',
    description: 'MER is een krachtige en unieke massagetechniek die diep inwerkt op lichaam én geest. Het richt zich op de myofascia — een netwerk van bindweefsel — en helpt vastzittende spanningen los te laten. Door gerichte druk, bewuste ademhaling en energetische technieken werkt MER niet alleen op lichamelijke klachten, maar helpt het ook om emotionele spanningen te doorbreken.',
    options: [
      { duration: 60, price: 80 },
      { duration: 90, price: 120 },
    ],
    sort_order: 1,
  },
  {
    id: '2',
    name: 'Holistische Massage',
    description: 'Een ontspannende holistische massage waarbij lichaam en geest tot rust komen. Met zachte, vloeiende bewegingen worden spanning en stress losgelaten. De massage richt zich op het hele lichaam en stimuleert de bloedsomloop en het lymfestelsel.',
    options: [
      { duration: 45, price: 65 },
      { duration: 60, price: 80 },
      { duration: 90, price: 120 },
    ],
    sort_order: 2,
  },
  {
    id: '3',
    name: 'Amanae — Emotioneel Lichaamswerk',
    description: 'Amanae is een vorm van emotioneel transformerend lichaamswerk. Via diepe bewuste ademhaling, stevige druk en lichamelijke aanwezigheid komt oude vastgezette energie terug naar de oppervlakte. Een release kan optreden — emotioneel, maar ook fysiek. Het lichaam laat enkel toe wat het aankan.',
    options: [
      { duration: 60, price: 80 },
      { duration: 90, price: 120 },
    ],
    sort_order: 4,
  },
];

interface ServicesProps {
  services: Service[];
  onBookService: (service: Service) => void;
}

function ServiceCard({ service, onBook, index }: { service: StaticService; onBook: () => void; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [selectedOption, setSelectedOption] = useState<PriceOption>(service.options[0]);
  const imgSrc = SERVICE_IMAGES[service.name] ?? FALLBACK_IMAGE;
  const imgFit = SERVICE_IMAGE_FIT[service.name] ?? 'cover';
  const shortName = service.name.split('—')[0].split('(')[0].trim();

  return (
    <div
      className="card overflow-hidden group flex flex-col"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className={`relative h-52 overflow-hidden ${imgFit === 'contain' ? 'bg-stone-50' : ''}`}>
        <img
          src={imgSrc}
          alt={service.name}
          className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${imgFit === 'contain' ? 'object-contain p-4' : 'object-cover'}`}
        />
        {imgFit === 'cover' && <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent" />}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-semibold text-stone-900 mb-3">{service.name}</h3>

        <p className={`text-sm text-stone-500 leading-relaxed ${!expanded ? 'line-clamp-3' : ''}`}>
          {service.description}
        </p>

        {service.description.length > 160 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-2 flex items-center gap-1 text-sage-600 text-xs font-medium hover:text-sage-700 transition-colors"
          >
            {expanded ? (
              <><ChevronUp size={14} /> Minder tonen</>
            ) : (
              <><ChevronDown size={14} /> Meer lezen</>
            )}
          </button>
        )}

        <div className="mt-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">Kies duur & prijs</p>
          <div className="flex flex-wrap gap-2">
            {service.options.map((opt) => {
              const isSelected = selectedOption.duration === opt.duration && selectedOption.price === opt.price;
              return (
                <button
                  key={opt.duration}
                  onClick={() => setSelectedOption(opt)}
                  className={`flex flex-col items-center px-2.5 py-2 rounded-xl border text-xs font-medium transition-all duration-200 leading-tight ${
                    isSelected
                      ? 'bg-sage-600 border-sage-600 text-white shadow-sm'
                      : 'bg-white border-stone-200 text-stone-600 hover:border-sage-400 hover:text-sage-700'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    <Clock size={10} />
                    {opt.duration} min
                  </span>
                  <span className={`flex items-center gap-0.5 mt-0.5 ${isSelected ? 'text-white/80' : 'text-stone-400'}`}>
                    <Euro size={9} />
                    {opt.price}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={onBook}
          className="mt-5 w-full btn-primary justify-center py-2.5 text-sm"
        >
          Boek {shortName}
        </button>
      </div>
    </div>
  );
}

export default function Services({ services, onBookService }: ServicesProps) {
  const ref = useReveal();

  const groupedServices = (): StaticService[] => {
    if (services.length === 0) return STATIC_SERVICES;
    const map = new Map<string, StaticService>();
    for (const s of services) {
      if (map.has(s.name)) {
        map.get(s.name)!.options.push({ duration: s.duration_minutes, price: s.price_eur ?? 0 });
        map.get(s.name)!.options.sort((a, b) => a.duration - b.duration);
      } else {
        map.set(s.name, {
          id: s.id,
          name: s.name,
          description: s.description,
          options: [{ duration: s.duration_minutes, price: s.price_eur ?? 0 }],
          sort_order: s.sort_order,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.sort_order - b.sort_order);
  };

  const displayServices: StaticService[] = groupedServices();

  const handleBookStaticService = (staticSvc: StaticService) => {
    const matched = services.find((s) => s.id === staticSvc.id);
    if (matched) {
      onBookService(matched);
    }
  };

  return (
    <section id="behandelingen" className="section-padding bg-cream-50">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="reveal text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-sage-600 bg-sage-50 px-4 py-1.5 rounded-full mb-4">
            Behandelingen
          </span>
          <h2 className="section-heading">Wat kan ik voor jou doen?</h2>
          <p className="section-subheading mx-auto text-center">
            Elke behandeling is gericht op het loslaten van spanningen en blokkades —
            zowel lichamelijk als emotioneel. Volledig op maat van jouw noden.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayServices.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              onBook={() => handleBookStaticService(service)}
              index={i}
            />
          ))}
        </div>

        <div className="mt-12 bg-sage-50 border border-sage-100 rounded-2xl p-6 md:p-8 text-center">
          <p className="text-stone-600 text-sm max-w-2xl mx-auto leading-relaxed">
            Niet zeker welke behandeling het beste bij jou past? Neem gerust contact op —
            samen zoeken we naar de aanpak die het best aansluit bij jouw situatie.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+32479646552"
              className="inline-flex items-center gap-2 text-sage-700 font-medium text-sm hover:text-sage-900 transition-colors"
            >
              <Phone size={15} className="text-sage-500" />
              +32 479 64 65 52
            </a>
            <span className="hidden sm:block text-stone-300">|</span>
            <a
              href="mailto:gerda@bbalanced.be"
              className="inline-flex items-center gap-2 text-sage-700 font-medium text-sm hover:text-sage-900 transition-colors"
            >
              <Mail size={15} className="text-sage-500" />
              gerda@bbalanced.be
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
