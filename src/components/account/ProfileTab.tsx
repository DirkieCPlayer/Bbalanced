import { useState } from 'react';
import { Check, Loader2, Eye, EyeOff } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

const LOCATIONS = ['', 'Evergem', 'Lievegem'];
const TREATMENTS = ['', 'Holistische Massage', 'MER', 'Amanae', 'EMDR / EFT'];
const TIMES_OF_DAY = ['', 'Ochtend', 'Namiddag', 'Avond'];

export default function ProfileTab() {
  const { user, profile, refreshProfile } = useAuth();
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    full_name: profile?.full_name ?? '',
    email: profile?.email ?? '',
    phone: profile?.phone ?? '',
    date_of_birth: profile?.date_of_birth ?? '',
    preferred_location: profile?.preferred_location ?? '',
    preferred_treatment: profile?.preferred_treatment ?? '',
    preferred_time_of_day: profile?.preferred_time_of_day ?? '',
    notifications_opt_in: profile?.notifications_opt_in ?? true,
  });

  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);
  const [pwError, setPwError] = useState('');
  const [pwSaved, setPwSaved] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setError('');
    setSaving(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: form.full_name,
        phone: form.phone,
        date_of_birth: form.date_of_birth || null,
        preferred_location: form.preferred_location,
        preferred_treatment: form.preferred_treatment,
        preferred_time_of_day: form.preferred_time_of_day,
        notifications_opt_in: form.notifications_opt_in,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id);
    setSaving(false);
    if (error) {
      setError('Opslaan mislukt. Probeer opnieuw.');
    } else {
      setSaved(true);
      await refreshProfile();
      setTimeout(() => setSaved(false), 2500);
    }
  }

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    setPwError('');
    if (pwForm.newPw !== pwForm.confirm) {
      setPwError('Wachtwoorden komen niet overeen.');
      return;
    }
    if (pwForm.newPw.length < 6) {
      setPwError('Minimaal 6 tekens vereist.');
      return;
    }
    setPwSaving(true);
    const { error } = await supabase.auth.updateUser({ password: pwForm.newPw });
    setPwSaving(false);
    if (error) {
      setPwError('Wijzigen mislukt. Probeer opnieuw.');
    } else {
      setPwSaved(true);
      setPwForm({ current: '', newPw: '', confirm: '' });
      setTimeout(() => setPwSaved(false), 2500);
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSave} className="bg-white border border-stone-100 rounded-2xl p-6 space-y-5">
        <h3 className="text-sm font-semibold text-stone-700 uppercase tracking-wide">Persoonlijke gegevens</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Volledige naam</label>
            <input
              type="text"
              className="input-field"
              value={form.full_name}
              onChange={e => setForm(p => ({ ...p, full_name: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">E-mailadres</label>
            <input
              type="email"
              className="input-field bg-stone-50 cursor-not-allowed"
              value={form.email}
              disabled
              title="E-mailadres kan niet worden gewijzigd"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Telefoonnummer</label>
            <input
              type="tel"
              className="input-field"
              value={form.phone}
              onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
              placeholder="+32 4XX XX XX XX"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Geboortedatum</label>
            <input
              type="date"
              className="input-field"
              value={form.date_of_birth ?? ''}
              onChange={e => setForm(p => ({ ...p, date_of_birth: e.target.value }))}
            />
          </div>
        </div>

        <div className="border-t border-stone-100 pt-5">
          <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-4">Voorkeuren</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Voorkeurlocatie</label>
              <select
                className="input-field"
                value={form.preferred_location}
                onChange={e => setForm(p => ({ ...p, preferred_location: e.target.value }))}
              >
                {LOCATIONS.map(l => <option key={l} value={l}>{l || 'Geen voorkeur'}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Voorkeursbehandeling</label>
              <select
                className="input-field"
                value={form.preferred_treatment}
                onChange={e => setForm(p => ({ ...p, preferred_treatment: e.target.value }))}
              >
                {TREATMENTS.map(t => <option key={t} value={t}>{t || 'Geen voorkeur'}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Voorkeurstijdstip</label>
              <select
                className="input-field"
                value={form.preferred_time_of_day}
                onChange={e => setForm(p => ({ ...p, preferred_time_of_day: e.target.value }))}
              >
                {TIMES_OF_DAY.map(t => <option key={t} value={t}>{t || 'Geen voorkeur'}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-100 pt-5">
          <label className="flex items-center gap-3 cursor-pointer">
            <div
              onClick={() => setForm(p => ({ ...p, notifications_opt_in: !p.notifications_opt_in }))}
              className={`w-11 h-6 rounded-full transition-colors duration-200 ${
                form.notifications_opt_in ? 'bg-sage-500' : 'bg-stone-200'
              } relative`}
            >
              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                form.notifications_opt_in ? 'translate-x-5' : 'translate-x-0.5'
              }`} />
            </div>
            <div>
              <p className="text-sm font-medium text-stone-700">E-mailmeldingen</p>
              <p className="text-xs text-stone-400">Ontvang herinneringen voor sessies en updates over je puntensaldo</p>
            </div>
          </label>
        </div>

        {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : saved ? <Check size={15} /> : null}
            {saved ? 'Opgeslagen!' : 'Wijzigingen opslaan'}
          </button>
        </div>
      </form>

      <form onSubmit={handlePasswordChange} className="bg-white border border-stone-100 rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-semibold text-stone-700 uppercase tracking-wide">Wachtwoord wijzigen</h3>
        <div className="relative">
          <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Nieuw wachtwoord</label>
          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'}
              className="input-field pr-10"
              value={pwForm.newPw}
              onChange={e => setPwForm(p => ({ ...p, newPw: e.target.value }))}
              placeholder="Minimaal 6 tekens"
            />
            <button type="button" onClick={() => setShowPw(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400">
              {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-stone-500 mb-1.5 uppercase tracking-wide">Bevestig nieuw wachtwoord</label>
          <input
            type={showPw ? 'text' : 'password'}
            className="input-field"
            value={pwForm.confirm}
            onChange={e => setPwForm(p => ({ ...p, confirm: e.target.value }))}
            placeholder="Herhaal wachtwoord"
          />
        </div>
        {pwError && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{pwError}</p>}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={pwSaving}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            {pwSaving ? <Loader2 size={15} className="animate-spin" /> : pwSaved ? <Check size={15} /> : null}
            {pwSaved ? 'Wachtwoord gewijzigd!' : 'Wachtwoord wijzigen'}
          </button>
        </div>
      </form>
    </div>
  );
}
