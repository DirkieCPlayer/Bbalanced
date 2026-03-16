import { useState } from 'react';
import { X, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

type Tab = 'login' | 'register';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: Tab;
  prefillReferral?: string;
}

export default function AuthModal({ isOpen, onClose, defaultTab = 'login', prefillReferral = '' }: AuthModalProps) {
  const { signIn, signUp } = useAuth();
  const [tab, setTab] = useState<Tab>(defaultTab);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: '',
    referredBy: prefillReferral,
  });

  if (!isOpen) return null;

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error } = await signIn(loginForm.email, loginForm.password);
    setLoading(false);
    if (error) {
      setError('Ongeldig e-mailadres of wachtwoord. Probeer opnieuw.');
    } else {
      onClose();
    }
  }

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (registerForm.password !== registerForm.confirmPassword) {
      setError('De wachtwoorden komen niet overeen.');
      return;
    }
    if (registerForm.password.length < 6) {
      setError('Wachtwoord moet minimaal 6 tekens bevatten.');
      return;
    }
    setLoading(true);
    const { error } = await signUp(
      registerForm.email,
      registerForm.password,
      registerForm.fullName,
      registerForm.phone,
      registerForm.dateOfBirth,
      registerForm.referredBy
    );
    setLoading(false);
    if (error) {
      if (error.message?.includes('already registered')) {
        setError('Dit e-mailadres is al in gebruik. Probeer in te loggen.');
      } else {
        setError('Er is iets misgegaan. Probeer opnieuw.');
      }
    } else {
      setSuccess(`Welkom, ${registerForm.fullName.split(' ')[0]}! Je account is aangemaakt en je puntensaldo staat klaar.`);
      setTimeout(() => {
        onClose();
        setSuccess('');
      }, 2500);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-stone-100 transition-colors z-10"
        >
          <X size={18} className="text-stone-500" />
        </button>

        <div className="flex border-b border-stone-100">
          <button
            onClick={() => { setTab('login'); setError(''); }}
            className={`flex-1 py-4 text-sm font-semibold transition-colors ${
              tab === 'login'
                ? 'text-sage-700 border-b-2 border-sage-600'
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            Inloggen
          </button>
          <button
            onClick={() => { setTab('register'); setError(''); }}
            className={`flex-1 py-4 text-sm font-semibold transition-colors ${
              tab === 'register'
                ? 'text-sage-700 border-b-2 border-sage-600'
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            Account aanmaken
          </button>
        </div>

        <div className="p-6">
          {success ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 rounded-full bg-sage-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-sage-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-stone-700 font-medium">{success}</p>
            </div>
          ) : tab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                  E-mailadres
                </label>
                <input
                  type="email"
                  required
                  value={loginForm.email}
                  onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))}
                  className="input-field"
                  placeholder="jouw@email.be"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                  Wachtwoord
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginForm.password}
                    onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
                    className="input-field pr-10"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary flex items-center justify-center gap-2 mt-2"
              >
                {loading && <Loader2 size={16} className="animate-spin" />}
                Inloggen
              </button>
              <p className="text-center text-xs text-stone-400 mt-2">
                Nog geen account?{' '}
                <button type="button" onClick={() => setTab('register')} className="text-sage-600 font-medium hover:underline">
                  Maak er één aan
                </button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                    Volledige naam *
                  </label>
                  <input
                    type="text"
                    required
                    value={registerForm.fullName}
                    onChange={e => setRegisterForm(p => ({ ...p, fullName: e.target.value }))}
                    className="input-field"
                    placeholder="Voornaam Achternaam"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                    E-mailadres *
                  </label>
                  <input
                    type="email"
                    required
                    value={registerForm.email}
                    onChange={e => setRegisterForm(p => ({ ...p, email: e.target.value }))}
                    className="input-field"
                    placeholder="jouw@email.be"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                    Telefoonnummer
                  </label>
                  <input
                    type="tel"
                    value={registerForm.phone}
                    onChange={e => setRegisterForm(p => ({ ...p, phone: e.target.value }))}
                    className="input-field"
                    placeholder="+32 4XX XX XX XX"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                    Geboortedatum <span className="text-terracotta-500">(verjaardagsbonus)</span>
                  </label>
                  <input
                    type="date"
                    value={registerForm.dateOfBirth}
                    onChange={e => setRegisterForm(p => ({ ...p, dateOfBirth: e.target.value }))}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                    Wachtwoord *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={registerForm.password}
                      onChange={e => setRegisterForm(p => ({ ...p, password: e.target.value }))}
                      className="input-field pr-10"
                      placeholder="Minimaal 6 tekens"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(p => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                    Bevestig wachtwoord *
                  </label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={registerForm.confirmPassword}
                    onChange={e => setRegisterForm(p => ({ ...p, confirmPassword: e.target.value }))}
                    className="input-field"
                    placeholder="Herhaal wachtwoord"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">
                    Referral code <span className="font-normal normal-case text-stone-400">(optioneel)</span>
                  </label>
                  <input
                    type="text"
                    value={registerForm.referredBy}
                    onChange={e => setRegisterForm(p => ({ ...p, referredBy: e.target.value.toUpperCase() }))}
                    className="input-field"
                    placeholder="bv. ANNA1234"
                  />
                  <p className="text-xs text-stone-400 mt-1">Heb je een code ontvangen van een vriend? Vul hem hier in voor 10 bonuspunten.</p>
                </div>
              </div>
              {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary flex items-center justify-center gap-2 mt-2"
              >
                {loading && <Loader2 size={16} className="animate-spin" />}
                Account aanmaken
              </button>
              <p className="text-center text-xs text-stone-400 mt-2">
                Al een account?{' '}
                <button type="button" onClick={() => setTab('login')} className="text-sage-600 font-medium hover:underline">
                  Inloggen
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
