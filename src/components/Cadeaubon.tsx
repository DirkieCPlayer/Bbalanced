import { useState } from 'react';
import { Gift, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useReveal } from '../hooks/useReveal';

const AMOUNTS = [50, 75, 100, 110, 150];
const SERVICE_OPTIONS = [
  'Vrij te kiezen',
  'Holistische Massage (60 min)',
  'Myofasciale Energetic Release (90 min)',
  'Amanae — Emotioneel Lichaamswerk (90 min)',
  'EFT — Emotional Freedom Techniques (60 min)',
];

export default function Cadeaubon() {
  const ref = useReveal();
  const [form, setForm] = useState({
    requester_name: '',
    requester_email: '',
    recipient_name: '',
    amount_eur: 75,
    custom_amount: '',
    service_name: 'Vrij te kiezen',
    personal_message: '',
  });
  const [useCustom, setUseCustom] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.requester_name || !form.requester_email) {
      setError('Vul minstens jouw naam en e-mailadres in.');
      return;
    }
    setError('');
    setSubmitting(true);
    const amount = useCustom ? Number(form.custom_amount) : form.amount_eur;
    const { error: dbErr } = await supabase.from('gift_voucher_requests').insert({
      requester_name: form.requester_name,
      requester_email: form.requester_email,
      recipient_name: form.recipient_name,
      amount_eur: amount || null,
      service_name: form.service_name,
      personal_message: form.personal_message,
    });
    setSubmitting(false);
    if (dbErr) {
      setError('Er ging iets mis. Probeer opnieuw.');
    } else {
      setSubmitted(true);
    }
  };

  return (
    <section id="cadeaubon" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div ref={ref} className="reveal">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-terracotta-600 bg-terracotta-50 px-4 py-1.5 rounded-full mb-4">
              Cadeaubon
            </span>
            <h2 className="section-heading mb-5">
              Het perfecte cadeau<br />
              <span className="text-terracotta-500">voor lichaam & geest</span>
            </h2>
            <p className="text-stone-500 text-sm leading-relaxed mb-6">
              Geef iemand de kans om zichzelf te verwennen met een professionele behandeling.
              Of het nu gaat om een verjaardag, jubileum of gewoon zomaar — een cadeaubon van
              BBalanced is altijd een bijzonder geschenk.
            </p>

            <div className="relative bg-gradient-to-br from-sage-700 to-sage-900 rounded-2xl p-6 text-white overflow-hidden shadow-lifted">
              <div className="absolute top-0 right-0 w-40 h-40 bg-sage-500/20 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-terracotta-400/15 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative">
                <div className="flex items-center gap-2 mb-8">
                  <Gift size={20} className="text-sage-300" />
                  <span className="text-sm font-light tracking-widest uppercase text-sage-200">Cadeaubon</span>
                </div>
                <div className="text-4xl font-bold mb-1">
                  {useCustom && form.custom_amount
                    ? `€${form.custom_amount}`
                    : `€${form.amount_eur}`}
                </div>
                <div className="text-sage-300 text-sm mb-6">
                  {form.service_name !== 'Vrij te kiezen' ? form.service_name : 'Vrij in te zetten'}
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-xs text-sage-300 uppercase tracking-wider mb-1">Voor</div>
                    <div className="text-sm font-medium">{form.recipient_name || 'Ontvanger'}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-sage-300 font-light">BBalanced</div>
                    <div className="text-xs text-sage-400 font-light">Evergem</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {[
                'Vrij te kiezen behandeling of specifiek pakket',
                'Persoonlijk berichtje toegevoegd',
                'Geen vervaldatum',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-stone-600">
                  <Check size={15} className="text-sage-500 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-cream-50 rounded-2xl p-6 md:p-8 border border-cream-200">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 rounded-full bg-sage-100 flex items-center justify-center mx-auto mb-4">
                  <Check size={26} className="text-sage-600" />
                </div>
                <h3 className="text-lg font-semibold text-stone-900 mb-2">Aanvraag ontvangen!</h3>
                <p className="text-stone-500 text-sm max-w-xs mx-auto">
                  Ik neem zo snel mogelijk contact op om de betaling en levering te regelen.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-base font-semibold text-stone-900 mb-1">Vraag een cadeaubon aan</h3>
                <p className="text-xs text-stone-400 mb-4">
                  Vul het formulier in. Na ontvangst regelen we samen de betaling en bezorging.
                </p>

                <input
                  type="text"
                  placeholder="Jouw naam *"
                  className="input-field"
                  value={form.requester_name}
                  onChange={(e) => setForm(f => ({ ...f, requester_name: e.target.value }))}
                  required
                />
                <input
                  type="email"
                  placeholder="Jouw e-mailadres *"
                  className="input-field"
                  value={form.requester_email}
                  onChange={(e) => setForm(f => ({ ...f, requester_email: e.target.value }))}
                  required
                />
                <input
                  type="text"
                  placeholder="Naam van de ontvanger"
                  className="input-field"
                  value={form.recipient_name}
                  onChange={(e) => setForm(f => ({ ...f, recipient_name: e.target.value }))}
                />

                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-2">Bedrag</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {AMOUNTS.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => { setUseCustom(false); setForm(f => ({ ...f, amount_eur: amt })); }}
                        className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                          !useCustom && form.amount_eur === amt
                            ? 'bg-sage-600 text-white border-sage-600'
                            : 'bg-white border-stone-200 text-stone-700 hover:border-sage-400'
                        }`}
                      >
                        €{amt}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setUseCustom(true)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                        useCustom ? 'bg-sage-600 text-white border-sage-600' : 'bg-white border-stone-200 text-stone-700 hover:border-sage-400'
                      }`}
                    >
                      Ander bedrag
                    </button>
                  </div>
                  {useCustom && (
                    <input
                      type="number"
                      placeholder="Bedrag in €"
                      className="input-field"
                      value={form.custom_amount}
                      onChange={(e) => setForm(f => ({ ...f, custom_amount: e.target.value }))}
                      min={1}
                    />
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">Behandeling</label>
                  <select
                    className="input-field"
                    value={form.service_name}
                    onChange={(e) => setForm(f => ({ ...f, service_name: e.target.value }))}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <textarea
                  placeholder="Persoonlijk berichtje (optioneel)"
                  className="input-field resize-none"
                  rows={3}
                  value={form.personal_message}
                  onChange={(e) => setForm(f => ({ ...f, personal_message: e.target.value }))}
                />

                {error && (
                  <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-2">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-terracotta w-full justify-center disabled:opacity-60"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Verzenden...
                    </span>
                  ) : (
                    <><Gift size={16} /> Cadeaubon Aanvragen</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
