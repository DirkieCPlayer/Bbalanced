import { Phone, Mail, MapPin, Heart, Facebook, Instagram } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
  onShowLegal: (page: 'av' | 'cookie') => void;
}

export default function Footer({ onOpenBooking, onShowLegal }: FooterProps) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-cream-100 text-stone-700">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="mb-4">
              <img
                src="/Logo_Bbalanced_def_zonder.png"
                alt="BBalanced logo"
                className="h-16 w-auto"
              />
              <p className="text-xs text-stone-500 mt-1 tracking-widest uppercase">
                Emotioneel Lichaamswerk
              </p>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed max-w-xs mb-5">
              Lichaamsgerichte therapie in Evergem. Loslaten wat je vasthoudt —
              zodat jij jezelf weer volledig kunt voelen.
            </p>
            <div className="flex items-center gap-3 mb-4">
              <a
                href="https://www.facebook.com/relaxatietherapieBbalanced/?locale=nl_NL"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-500 hover:text-sage-600 transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/bbalanced.be/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-500 hover:text-sage-600 transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
            <div className="space-y-2">
              <a href="tel:+32479646552" className="flex items-center gap-2 text-sm hover:text-sage-600 transition-colors">
                <Phone size={13} className="text-sage-600 shrink-0" />
                +32 479 64 65 52
              </a>
              <a href="mailto:gerda@bbalanced.be" className="flex items-center gap-2 text-sm hover:text-sage-600 transition-colors">
                <Mail size={13} className="text-sage-600 shrink-0" />
                gerda@bbalanced.be
              </a>
              <div className="flex items-start gap-2 text-sm">
                <MapPin size={13} className="text-sage-600 shrink-0 mt-0.5" />
                <span>Fazantenstraat 48, 9940 Evergem</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-800 mb-4">Behandelingen</h4>
            <ul className="space-y-2 text-sm">
              {['Holistische Massage', 'MER', 'Amanae'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo('#behandelingen')}
                    className="hover:text-sage-600 transition-colors text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-800 mb-4">Navigatie</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Over Mij', href: '#over-mij' },
                { label: 'Deals', href: '#deals' },
                { label: 'Cadeaubon', href: '#cadeaubon' },
                { label: 'Contact', href: '#contact' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollTo(item.href)}
                    className="hover:text-sage-600 transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={onOpenBooking}
                  className="hover:text-sage-700 transition-colors text-left text-sage-600 font-medium"
                >
                  Boek een Afspraak
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream-300 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500 flex items-center gap-1.5">
            © {new Date().getFullYear()} BBalanced — Gerda Everaert.
            Gemaakt met <Heart size={11} className="text-terracotta-500 fill-terracotta-500" /> in Evergem.
          </p>
          <div className="flex items-center gap-5 text-xs">
            <button
              onClick={() => onShowLegal('av')}
              className="text-stone-500 hover:text-stone-800 transition-colors"
            >
              Algemene Voorwaarden
            </button>
            <button
              onClick={() => onShowLegal('cookie')}
              className="text-stone-500 hover:text-stone-800 transition-colors"
            >
              Cookiebeleid
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
