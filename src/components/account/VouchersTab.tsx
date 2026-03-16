import { useEffect, useState } from 'react';
import { Gift, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';

type VoucherRow = {
  id: string;
  requester_name: string;
  requester_email: string;
  recipient_name: string;
  amount_eur: number | null;
  service_name: string | null;
  personal_message: string;
  created_at: string;
};

export default function VouchersTab() {
  const { user, profile } = useAuth();
  const [purchased, setPurchased] = useState<VoucherRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !profile) return;
    async function load() {
      const { data } = await supabase
        .from('gift_voucher_requests')
        .select('*')
        .eq('requester_email', profile!.email)
        .order('created_at', { ascending: false });
      setPurchased((data ?? []) as VoucherRow[]);
      setLoading(false);
    }
    load();
  }, [user, profile]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 size={24} className="animate-spin text-sage-500" />
      </div>
    );
  }

  function formatDate(d: string) {
    return new Date(d).toLocaleDateString('nl-BE', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-stone-700 mb-4 uppercase tracking-wide">Aangekochte cadeaubonnen</h3>
        {purchased.length === 0 ? (
          <div className="text-center py-10 bg-white border border-stone-100 rounded-2xl">
            <Gift size={28} className="mx-auto text-stone-300 mb-3" />
            <p className="text-sm text-stone-400">Nog geen cadeaubonnen aangekocht.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {purchased.map(v => (
              <div key={v.id} className="bg-white border border-stone-100 rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <p className="text-sm font-semibold text-stone-900">
                      Voor: {v.recipient_name}
                    </p>
                    <p className="text-xs text-stone-400 mt-0.5">{formatDate(v.created_at)}</p>
                  </div>
                  <div className="text-right">
                    {v.amount_eur && (
                      <span className="text-lg font-bold text-sage-700">€{v.amount_eur}</span>
                    )}
                    {v.service_name && !v.amount_eur && (
                      <span className="text-sm font-semibold text-sage-700">{v.service_name}</span>
                    )}
                  </div>
                </div>
                {v.service_name && v.amount_eur && (
                  <p className="text-xs text-stone-500 mb-1">Behandeling: {v.service_name}</p>
                )}
                {v.personal_message && (
                  <p className="text-xs text-stone-400 italic border-l-2 border-stone-200 pl-3 mt-2">"{v.personal_message}"</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
