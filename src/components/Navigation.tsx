import { useState, useEffect, useRef } from 'react';
import { Menu, X, User, ChevronDown, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
  { label: 'Behandelingen', href: '#behandelingen' },
  { label: 'Over Mij', href: '#over-mij' },
  { label: 'Loyalty', href: '#loyalty' },
  { label: 'Cadeaubon', href: '#cadeaubon' },
  { label: 'Contact', href: '#contact' },
];

interface NavigationProps {
  onOpenAuth: () => void;
  onOpenDashboard: () => void;
}

export default function Navigation({ onOpenAuth, onOpenDashboard }: NavigationProps) {
  const { user, profile, signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  async function handleSignOut() {
    setDropdownOpen(false);
    setMobileOpen(false);
    await signOut();
  }

  const firstName = profile?.full_name?.split(' ')[0] ?? 'Account';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-stone-100'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-18 flex items-center justify-between">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleLinkClick('#home'); }}
            className="flex items-center"
          >
            <img
              src="/Logo_Bbalanced_def_zonder.png"
              alt="BBalanced"
              className="h-12 w-auto object-contain"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                className={`text-sm font-medium transition-colors duration-200 hover:text-sage-600 ${
                  scrolled ? 'text-stone-600' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}

            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(p => !p)}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-sage-600 ${
                    scrolled ? 'text-stone-600' : 'text-white/90'
                  }`}
                >
                  <div className="w-7 h-7 rounded-full bg-sage-600 text-white text-xs font-bold flex items-center justify-center">
                    {firstName.charAt(0).toUpperCase()}
                  </div>
                  {firstName}
                  <ChevronDown size={14} className={`transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lifted border border-stone-100 py-1 overflow-hidden">
                    <button
                      onClick={() => { setDropdownOpen(false); onOpenDashboard(); }}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-700 hover:bg-stone-50 transition-colors"
                    >
                      <LayoutDashboard size={14} className="text-stone-400" />
                      Mijn Account
                    </button>
                    <div className="border-t border-stone-100 my-1" />
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-stone-500 hover:bg-stone-50 transition-colors"
                    >
                      <LogOut size={14} className="text-stone-400" />
                      Uitloggen
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-sage-600 ${
                  scrolled ? 'text-stone-600' : 'text-white/90'
                }`}
              >
                <User size={15} />
                Mijn Account
              </button>
            )}

            <button
              onClick={() => handleLinkClick('#boeking')}
              className="btn-primary text-sm py-2.5"
            >
              Boek een Afspraak
            </button>
          </nav>

          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-stone-700' : 'text-white'}`}
            onClick={() => setMobileOpen(true)}
            aria-label="Menu openen"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative ml-auto w-72 bg-white h-full shadow-lifted flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
              <img
                src="/Logo_Bbalanced_def_zonder.png"
                alt="BBalanced"
                className="h-10 w-auto object-contain"
              />
              <button
                onClick={() => setMobileOpen(false)}
                className="text-stone-400 hover:text-stone-700 transition-colors"
                aria-label="Menu sluiten"
              >
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-col px-6 py-6 gap-1 flex-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
                  className="text-stone-700 hover:text-sage-600 font-medium py-3 border-b border-stone-50 transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
              {user ? (
                <>
                  <button
                    onClick={() => { setMobileOpen(false); onOpenDashboard(); }}
                    className="flex items-center gap-2 text-stone-700 hover:text-sage-600 font-medium py-3 border-b border-stone-50 transition-colors text-sm text-left"
                  >
                    <LayoutDashboard size={15} />
                    Mijn Account
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center gap-2 text-stone-400 hover:text-stone-600 font-medium py-3 border-b border-stone-50 transition-colors text-sm text-left"
                  >
                    <LogOut size={15} />
                    Uitloggen
                  </button>
                </>
              ) : (
                <button
                  onClick={() => { setMobileOpen(false); onOpenAuth(); }}
                  className="flex items-center gap-2 text-stone-700 hover:text-sage-600 font-medium py-3 border-b border-stone-50 transition-colors text-sm text-left"
                >
                  <User size={15} />
                  Mijn Account
                </button>
              )}
            </nav>
            <div className="px-6 pb-8">
              <button
                onClick={() => handleLinkClick('#boeking')}
                className="btn-primary w-full justify-center"
              >
                Boek een Afspraak
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
