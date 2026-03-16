import { ArrowDown, CalendarDays, Leaf } from 'lucide-react';
import { useState, useEffect } from 'react';

const TAGLINES = [
  { line1: 'Je lichaam weet de weg.', line2: 'Ik help je luisteren.' },
  { line1: 'Myofascial release voor wie', line2: 'klaar is om los te laten.' },
  { line1: 'Thuiskomen', line2: 'in je lichaam.' },
];

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const cycle = () => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % TAGLINES.length);
        setVisible(true);
      }, 3000);
    };
    const id = setInterval(cycle, 9000);
    return () => clearInterval(id);
  }, []);

  const scrollToServices = () => {
    const el = document.querySelector('#behandelingen');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-stone-900/50 to-stone-950/70" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-sage-400/10 blur-3xl" />
        <div className="absolute bottom-1/3 -right-16 w-96 h-96 rounded-full bg-sage-300/10 blur-3xl" />
      </div>

      <div className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium px-4 py-2 rounded-full mb-8 tracking-wider uppercase">
          <Leaf size={13} className="text-sage-300" />
          Evergem &amp; Lievegem, België
        </div>

        <h1
          className="text-5xl md:text-7xl font-semibold text-white mb-6 leading-tight transition-opacity duration-[3000ms]"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {TAGLINES[index].line1}<br />
          <span className="text-sage-300">{TAGLINES[index].line2}</span>
        </h1>

        <p className="text-lg md:text-xl text-white/80 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          Bij BBalanced begeleid ik je doorheen een diepgaand lichaamswerk dat helpt om
          vastgezette emoties en spanningen los te laten. Zodat jij jezelf weer volledig
          kunt voelen.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={onBookClick} className="btn-primary text-base px-8 py-4 gap-3">
            <CalendarDays size={18} />
            Boek een Afspraak
          </button>
          <button
            onClick={scrollToServices}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-white/20 font-medium px-8 py-4 rounded-full transition-all duration-200 text-base"
          >
            Ontdek de Behandelingen
          </button>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: '30+', label: 'Jaar ervaring' },
            { value: 'Helemaal', label: 'op maat' },
            { value: '100%', label: 'Persoonlijk' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-semibold text-white">{stat.value}</div>
              <div className="text-xs text-white/60 mt-1 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={scrollToServices}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll naar beneden"
      >
        <ArrowDown size={24} />
      </button>
    </section>
  );
}
