import { useEffect, useState } from 'react';
import { Star, TrendingUp, Gift, Loader2 } from 'lucide-react';
import { supabase, LoyaltyPoints, LoyaltyTransaction, Campaign } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

const TRANSACTION_LABELS: Record<string, string> = {
  session_earn: 'Sessie',
  referral_bonus: 'Referral bonus',
  birthday_bonus: 'Verjaardagsbonus',
  streak_bonus: 'Streakbonus',
  early_booking_bonus: 'Vroeg geboekt',
  seasonal_bonus: 'Seizoenscampagne',
  redemption: 'Ingewisseld',
};

const REWARD_MILESTONES = [25, 50, 80, 120];

export default function PointsTab() {
  const { user } = useAuth();
  const [points, setPoints] = useState<LoyaltyPoints | null>(null);
  const [transactions, setTransactions] = useState<LoyaltyTransaction[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const [ptRes, txRes, campRes] = await Promise.all([
        supabase.from('loyalty_points').select('*').eq('customer_id', user!.id).maybeSingle(),
        supabase.from('loyalty_transactions').select('*').eq('customer_id', user!.id).order('created_at', { ascending: false }),
        supabase.from('campaigns').select('*').eq('active', true),
      ]);
      setPoints(ptRes.data ?? null);
      setTransactions(txRes.data ?? []);
      setCampaigns(campRes.data ?? []);
      setLoading(false);
    }
    load();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 size={24} className="animate-spin text-sage-500" />
      </div>
    );
  }

  const balance = points?.balance ?? 0;
  const lifetime = points?.lifetime_earned ?? 0;
  const nextMilestone = REWARD_MILESTONES.find(m => m > balance) ?? REWARD_MILESTONES[REWARD_MILESTONES.length - 1];
  const prevMilestone = REWARD_MILESTONES.slice().reverse().find(m => m <= balance) ?? 0;
  const progress = nextMilestone > prevMilestone
    ? Math.round(((balance - prevMilestone) / (nextMilestone - prevMilestone)) * 100)
    : 100;

  return (
    <div className="space-y-8">
      {campaigns.length > 0 && (
        <div className="bg-terracotta-50 border border-terracotta-200 rounded-xl p-4 flex items-start gap-3">
          <Star size={18} className="text-terracotta-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-terracotta-700">Actieve campagne: {campaigns[0].name}</p>
            <p className="text-xs text-terracotta-600">{campaigns[0].description} — punten worden momenteel x{campaigns[0].multiplier} uitgedeeld!</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-sage-700 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2 opacity-80">
            <Star size={14} />
            <span className="text-xs font-semibold uppercase tracking-wide">Huidig saldo</span>
          </div>
          <p className="text-5xl font-bold">{balance}</p>
          <p className="text-sage-200 text-sm mt-1">punten beschikbaar</p>
        </div>
        <div className="bg-white border border-stone-100 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2 text-stone-400">
            <TrendingUp size={14} />
            <span className="text-xs font-semibold uppercase tracking-wide">Totaal verdiend</span>
          </div>
          <p className="text-5xl font-bold text-stone-800">{lifetime}</p>
          <p className="text-stone-400 text-sm mt-1">punten ooit verdiend</p>
        </div>
      </div>

      <div className="bg-white border border-stone-100 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Gift size={16} className="text-sage-600" />
            <span className="text-sm font-semibold text-stone-700">Volgende beloning</span>
          </div>
          <span className="text-xs text-stone-400">{balance} / {nextMilestone} punten</span>
        </div>
        <div className="h-2.5 bg-stone-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-sage-500 rounded-full transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-xs text-stone-400 mt-2">Nog <strong className="text-stone-600">{Math.max(0, nextMilestone - balance)} punten</strong> tot je volgende beloning</p>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-stone-700 mb-4 uppercase tracking-wide">Transactiegeschiedenis</h3>
        {transactions.length === 0 ? (
          <p className="text-sm text-stone-400 text-center py-8">Nog geen transacties. Boek je eerste sessie om te beginnen!</p>
        ) : (
          <div className="space-y-2">
            {transactions.map(tx => (
              <div key={tx.id} className="flex items-center justify-between py-3 px-4 bg-white border border-stone-100 rounded-xl">
                <div>
                  <p className="text-sm font-medium text-stone-800">{tx.description}</p>
                  <p className="text-xs text-stone-400">
                    {TRANSACTION_LABELS[tx.type] ?? tx.type} · {new Date(tx.created_at).toLocaleDateString('nl-BE', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
                <span className={`text-sm font-bold ${tx.points >= 0 ? 'text-sage-600' : 'text-red-500'}`}>
                  {tx.points >= 0 ? '+' : ''}{tx.points}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
