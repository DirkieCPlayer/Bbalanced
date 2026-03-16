import { useState, useEffect } from 'react';
import { Cookie, X } from 'lucide-react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('bbalanced_cookie_consent');
    if (!consent) {
      setTimeout(() => setVisible(true), 1500);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('bbalanced_cookie_consent', 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('bbalanced_cookie_consent', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-[90] animate-fade-up">
      <div className="bg-stone-900 rounded-2xl p-5 shadow-lifted border border-stone-800">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-sage-600/20 flex items-center justify-center shrink-0">
            <Cookie size={15} className="text-sage-400" />
          </div>
          <div>
            <p className="text-white text-sm font-medium mb-1">Cookies</p>
            <p className="text-stone-400 text-xs leading-relaxed">
              We gebruiken enkel functionele en analytische cookies. Geen tracking, geen reclame.
            </p>
          </div>
          <button
            onClick={decline}
            className="text-stone-500 hover:text-stone-300 transition-colors shrink-0"
            aria-label="Sluiten"
          >
            <X size={16} />
          </button>
        </div>
        <div className="flex gap-3">
          <button
            onClick={accept}
            className="flex-1 bg-sage-600 hover:bg-sage-700 text-white text-xs font-medium py-2 rounded-xl transition-colors"
          >
            Accepteren
          </button>
          <button
            onClick={decline}
            className="flex-1 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium py-2 rounded-xl transition-colors"
          >
            Weigeren
          </button>
        </div>
      </div>
    </div>
  );
}
