import { useEffect, useState } from 'react';
import { Copy, Check, Users, Loader2 } from 'lucide-react';
import { supabase, Referral } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

export default function ReferralsTab() {
  const { user, profile } = useAuth();
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const { data } = await supabase
        .from('referrals')
        .select('*')
        .eq('referrer_id', user!.id)
        .order('created_at', { ascending: false });
      setReferrals((data ?? []) as Referral[]);
      setLoading(false);
    }
    load();
  }, [user]);

  function handleCopy() {
    if (!profile?.referral_code) return;
    navigator.clipboard.writeText(profile.referral_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const completedReferrals = referrals.filter(r => r.status === 'completed');
  const pointsEarned = completedReferrals.length * 10;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 size={24} className="animate-spin text-sage-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="bg-sage-700 text-white rounded-2xl p-6">
        <h3 className="font-semibold text-lg mb-1">Jouw referral code</h3>
        <p className="text-sage-200 text-sm mb-5">Deel deze code met vrienden. Jullie krijgen allebei 10 punten zodra zij hun eerste sessie boeken.</p>
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-sage-600 rounded-xl px-4 py-3 font-mono font-bold text-lg tracking-widest">
            {profile?.referral_code ?? '—'}
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-white text-sage-700 font-semibold text-sm px-4 py-3 rounded-xl hover:bg-cream-100 transition-colors"
          >
            {copied ? <Check size={15} className="text-sage-600" /> : <Copy size={15} />}
            {copied ? 'Gekopieerd!' : 'Kopieer'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white border border-stone-100 rounded-2xl p-5 text-center">
          <p className="text-3xl font-bold text-stone-800">{referrals.length}</p>
          <p className="text-xs text-stone-400 mt-1">Uitgenodigde vrienden</p>
        </div>
        <div className="bg-white border border-stone-100 rounded-2xl p-5 text-center">
          <p className="text-3xl font-bold text-sage-600">{pointsEarned}</p>
          <p className="text-xs text-stone-400 mt-1">Punten verdiend via referrals</p>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-stone-700 mb-4 uppercase tracking-wide">Jouw referrals</h3>
        {referrals.length === 0 ? (
          <div className="text-center py-10 bg-white border border-stone-100 rounded-2xl">
            <Users size={28} className="mx-auto text-stone-300 mb-3" />
            <p className="text-sm text-stone-400">Nog niemand uitgenodigd. Deel je code en verdien bonuspunten!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {referrals.map(r => (
              <div key={r.id} className="flex items-center justify-between py-3 px-4 bg-white border border-stone-100 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-stone-800">{r.referred_email}</p>
                  <p className="text-xs text-stone-400">
                    Uitgenodigd op {new Date(r.created_at).toLocaleDateString('nl-BE', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  r.status === 'completed'
                    ? 'bg-sage-100 text-sage-700'
                    : 'bg-amber-50 text-amber-700'
                }`}>
                  {r.status === 'completed' ? 'Voltooid · +10 punten' : 'In afwachting'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
