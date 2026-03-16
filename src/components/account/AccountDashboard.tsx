import { useState } from 'react';
import { X, Star, CalendarDays, Users, Gift, User, HeartPulse, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import PointsTab from './PointsTab';
import SessionsTab from './SessionsTab';
import ReferralsTab from './ReferralsTab';
import VouchersTab from './VouchersTab';
import ProfileTab from './ProfileTab';
import HealthNotesTab from './HealthNotesTab';

type Tab = 'points' | 'sessions' | 'referrals' | 'vouchers' | 'profile' | 'health';

const TABS = [
  { id: 'points' as Tab, label: 'Punten', icon: Star },
  { id: 'sessions' as Tab, label: 'Mijn Sessies', icon: CalendarDays },
  { id: 'referrals' as Tab, label: 'Verwijzingen', icon: Users },
  { id: 'vouchers' as Tab, label: 'Cadeaubonnen', icon: Gift },
  { id: 'profile' as Tab, label: 'Profiel', icon: User },
  { id: 'health' as Tab, label: 'Gezondheid', icon: HeartPulse },
];

interface AccountDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export default function AccountDashboard({ isOpen, onClose, onOpenBooking }: AccountDashboardProps) {
  const { profile, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>('points');

  if (!isOpen) return null;

  async function handleSignOut() {
    await signOut();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative ml-auto w-full max-w-2xl bg-cream-50 h-full overflow-hidden flex flex-col shadow-2xl">
        <div className="bg-white border-b border-stone-100 px-6 py-4 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-base font-semibold text-stone-900">Mijn Account</h2>
            {profile && (
              <p className="text-xs text-stone-400 mt-0.5">{profile.full_name} · {profile.email}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-stone-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-stone-100"
            >
              <LogOut size={13} />
              Uitloggen
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-stone-100 transition-colors"
            >
              <X size={18} className="text-stone-500" />
            </button>
          </div>
        </div>

        <div className="bg-white border-b border-stone-100 px-6 overflow-x-auto shrink-0">
          <div className="flex gap-1 min-w-max">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-3.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-sage-600 text-sage-700'
                    : 'border-transparent text-stone-400 hover:text-stone-600'
                }`}
              >
                <tab.icon size={13} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'points' && <PointsTab />}
          {activeTab === 'sessions' && <SessionsTab onOpenBooking={() => { onClose(); onOpenBooking(); }} />}
          {activeTab === 'referrals' && <ReferralsTab />}
          {activeTab === 'vouchers' && <VouchersTab />}
          {activeTab === 'profile' && <ProfileTab />}
          {activeTab === 'health' && <HealthNotesTab />}
        </div>
      </div>
    </div>
  );
}
