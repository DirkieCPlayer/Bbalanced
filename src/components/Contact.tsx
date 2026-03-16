import { useState } from 'react';
import { Phone, Mail, MapPin, Send, Check, ExternalLink } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useReveal } from '../hooks/useReveal';

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Vul alle verplichte velden in.');
      return;
    }
    setError('');
    setSubmitting(true);
    const { error: dbErr } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    });
    setSubmitting(false);
    if (dbErr) {
      setError('Er ging iets mis. Probeer opnieuw.');
    } else {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="section-padding bg-cream-50">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="reveal text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-sage-600 bg-sage-50 px-4 py-1.5 rounded-full mb-4">
            Contact
          </span>
          <h2 className="section-heading">Neem contact op</h2>
          <p className="section-subheading mx-auto text-center">
            Heb je vragen over een behandeling, of wil je gewoon even overleggen?
            Stuur een berichtje of bel gerust.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6 space-y-5">
              <a
                href="tel:+32479646552"
                className="flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-sage-50 flex items-center justify-center shrink-0 group-hover:bg-sage-100 transition-colors">
                  <Phone size={18} className="text-sage-600" />
                </div>
                <div>
                  <div className="text-xs text-stone-400 uppercase tracking-wider mb-0.5">Telefoon</div>
                  <div className="text-sm font-medium text-stone-800 group-hover:text-sage-700 transition-colors">
                    +32 479 64 65 52
                  </div>
                </div>
              </a>

              <a
                href="mailto:gerda@bbalanced.be"
                className="flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-sage-50 flex items-center justify-center shrink-0 group-hover:bg-sage-100 transition-colors">
                  <Mail size={18} className="text-sage-600" />
                </div>
                <div>
                  <div className="text-xs text-stone-400 uppercase tracking-wider mb-0.5">E-mail</div>
                  <div className="text-sm font-medium text-stone-800 group-hover:text-sage-700 transition-colors">
                    gerda@bbalanced.be
                  </div>
                </div>
              </a>
            </div>

            <div className="card p-6 space-y-4">
              <h3 className="text-sm font-semibold text-stone-700">Locaties</h3>

              <a
                href="https://maps.google.com/?q=Fazantenstraat+48,+9940+Evergem"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-sage-50 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-sage-100 transition-colors">
                  <MapPin size={14} className="text-sage-600" />
                </div>
                <div>
                  <div className="text-xs font-medium text-stone-700 group-hover:text-sage-700 transition-colors">
                    Fazantenstraat 48
                    <ExternalLink size={10} className="inline ml-1 text-stone-400" />
                  </div>
                  <div className="text-xs text-stone-400">9940 Evergem</div>
                  <div className="text-xs text-stone-400 mt-0.5">Ma, Di, Wo, Vr, Za</div>
                </div>
              </a>

              <a
                href="https://maps.google.com/?q=Grote+Baan+18,+9920+Lievegem"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-stone-200 transition-colors">
                  <MapPin size={14} className="text-stone-500" />
                </div>
                <div>
                  <div className="text-xs font-medium text-stone-600 group-hover:text-stone-800 transition-colors">
                    Tanu — Grote Baan 18
                    <ExternalLink size={10} className="inline ml-1 text-stone-400" />
                  </div>
                  <div className="text-xs text-stone-400">9920 Lievegem</div>
                  <div className="text-xs text-stone-400 mt-0.5">Donderdag</div>
                </div>
              </a>
            </div>

            <div className="card p-6">
              <div className="rounded-xl overflow-hidden h-36 bg-stone-100 relative">
                <img
                  src="https://images.pexels.com/photos/1036808/pexels-photo-1036808.jpeg?auto=compress&cs=tinysrgb&w=600&q=60"
                  alt="Evergem"
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <a
                    href="https://maps.google.com/?q=Fazantenstraat+48,+9940+Evergem"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/90 backdrop-blur-sm text-stone-700 text-xs font-medium px-4 py-2 rounded-full hover:bg-white transition-colors flex items-center gap-1.5"
                  >
                    <MapPin size={12} />
                    Bekijk op kaart
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 card p-6 md:p-8">
            {submitted ? (
              <div className="flex flex-col items-center text-center py-10">
                <div className="w-14 h-14 rounded-full bg-sage-100 flex items-center justify-center mb-4">
                  <Check size={26} className="text-sage-600" />
                </div>
                <h3 className="text-lg font-semibold text-stone-900 mb-2">Bericht verzonden!</h3>
                <p className="text-stone-500 text-sm max-w-xs">
                  Bedankt voor je bericht. Ik neem zo snel mogelijk contact met je op.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-base font-semibold text-stone-900 mb-4">Stuur een bericht</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Naam *"
                    className="input-field"
                    value={form.name}
                    onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                    required
                  />
                  <input
                    type="email"
                    placeholder="E-mailadres *"
                    className="input-field"
                    value={form.email}
                    onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                    required
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Telefoonnummer"
                  className="input-field"
                  value={form.phone}
                  onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))}
                />
                <textarea
                  placeholder="Jouw bericht *"
                  className="input-field resize-none"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                  required
                />

                {error && (
                  <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-xl px-4 py-2">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full justify-center disabled:opacity-60"
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Verzenden...
                    </span>
                  ) : (
                    <><Send size={16} /> Verstuur Bericht</>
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
