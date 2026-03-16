import { useEffect, useState } from 'react';
import { Check, Loader2, ShieldCheck } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

export default function HealthNotesTab() {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [existingId, setExistingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const { data } = await supabase
        .from('health_notes')
        .select('*')
        .eq('customer_id', user!.id)
        .maybeSingle();
      if (data) {
        setContent(data.content);
        setExistingId(data.id);
      }
      setLoading(false);
    }
    load();
  }, [user]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    setError('');
    setSaving(true);

    let err;
    if (existingId) {
      const res = await supabase
        .from('health_notes')
        .update({ content, updated_at: new Date().toISOString() })
        .eq('id', existingId);
      err = res.error;
    } else {
      const res = await supabase
        .from('health_notes')
        .insert({ customer_id: user.id, content });
      err = res.error;
      if (!err) {
        const { data } = await supabase
          .from('health_notes')
          .select('id')
          .eq('customer_id', user.id)
          .maybeSingle();
        setExistingId(data?.id ?? null);
      }
    }

    setSaving(false);
    if (err) {
      setError('Opslaan mislukt. Probeer opnieuw.');
    } else {
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 size={24} className="animate-spin text-sage-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 bg-sage-50 border border-sage-200 rounded-xl p-4">
        <ShieldCheck size={18} className="text-sage-600 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-semibold text-sage-800">Privé en vertrouwelijk</p>
          <p className="text-xs text-sage-600 leading-relaxed mt-0.5">
            Je gezondheidsnotities zijn strikt privé en worden enkel gedeeld met Gerda ter voorbereiding van jouw sessies. Ze zijn niet zichtbaar voor derden.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="bg-white border border-stone-100 rounded-2xl p-6 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-stone-500 mb-2 uppercase tracking-wide">
            Gezondheidsnotities
          </label>
          <textarea
            rows={10}
            className="input-field resize-none leading-relaxed"
            placeholder="Noteer hier gezondheidsinformatie die relevant kan zijn voor jouw sessies, zoals klachten, aandoeningen, medicatie, emotionele thema's of persoonlijke context die je met Gerda wil delen..."
            value={content}
            onChange={e => setContent(e.target.value)}
          />
        </div>
        {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : saved ? <Check size={15} /> : null}
            {saved ? 'Opgeslagen!' : 'Notities opslaan'}
          </button>
        </div>
      </form>
    </div>
  );
}
