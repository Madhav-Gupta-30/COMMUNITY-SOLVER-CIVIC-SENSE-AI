import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { Leaderboard } from '../components/Leaderboard';
import { Award, Coins, HelpCircle, Gift, Sparkles, Shield, ArrowRight, Check } from 'lucide-react';

export const CreditsRewards: React.FC = () => {
  const { currentUser, allUsers } = useAuth();
  const { t } = useLanguage();

  const milestones = [
    {
      id: 'mile_1',
      title: 'Free City Metro Pass (10 Rides)',
      cost: 300,
      icon: '🚇',
      desc: 'Get ten free single-journey tokens on any city line.'
    },
    {
      id: 'mile_2',
      title: '20% Municipal Property Tax Rebate',
      cost: 1000,
      icon: '🏠',
      desc: 'Save 20% on your next annual municipal tax bill.'
    },
    {
      id: 'mile_3',
      title: 'Civic Tree Sapling Donation',
      cost: 150,
      icon: '🌳',
      desc: 'Have a cedar tree planted in your name in the Sector 21 green belts.'
    },
    {
      id: 'mile_4',
      title: 'VIP City Hall Assembly Pass',
      cost: 500,
      icon: '🎟️',
      desc: 'Participate in the live monthly budget allocation town hall with the Mayor.'
    }
  ];

  const creditRules = [
    { action: 'Valid complaint submitted', reward: '+20 Credits', trust: '+2 Trust' },
    { action: 'Complaint verified by community', reward: '+10 Credits', trust: '+3 Trust' },
    { action: 'Complaint resolved', reward: '+30 Credits', trust: '+10 Trust' },
    { action: 'Helpful peer verification', reward: '+5 Credits', trust: '+2 Trust' },
    { action: 'Fake complaint penalty', reward: '-25 Credits', trust: '-20 Trust' },
    { action: 'Wrong verification penalty', reward: '-10 Credits', trust: '-5 Trust' }
  ];

  const recentTransactions = [
    { title: 'Reward: "Streetlight dead" resolved', type: 'add', points: '+30', date: '20 Jun' },
    { title: 'Reward: Peer verification completed', type: 'add', points: '+5', date: '19 Jun' },
    { title: 'Submission: "Sewage overflow in Sector 21"', type: 'add', points: '+20', date: '18 Jun' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
            Civic Rewards & Leaderboard
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Trade your community action credits for real-world benefits and climb the city rankings.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Balance & Store */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Top Balance Display */}
          <div className="bg-gradient-to-br from-[#064444] to-[#042F2F] rounded-2xl p-6 text-white border border-[#09A1A1]/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="space-y-2">
              <span className="text-[10px] bg-[#F6C992]/20 border border-amber-500/30 text-amber-300 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider block w-fit">
                ★ Civic Token Ledger
              </span>
              <p className="text-xs text-slate-300 font-medium">Your current spendable balance:</p>
              <div className="flex items-center gap-2">
                <Coins className="w-8 h-8 text-[#F6C992]" />
                <span className="text-4xl font-black tracking-tight text-amber-300">{currentUser?.credits}</span>
                <span className="text-slate-400 font-bold uppercase text-xs mt-3">Credits</span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 text-xs max-w-xs space-y-1">
              <p className="font-extrabold flex items-center gap-1 text-[#7AD8D8]">
                <Sparkles className="w-3.5 h-3.5" /> High-Trust Status
              </p>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Your trust score of **{currentUser?.trustScore}%** places you in the top 10% of Dwarka citizens.
              </p>
            </div>
          </div>

          {/* Reward Milestones Store */}
          <div className="space-y-4">
            <div>
              <h2 className="font-black text-lg text-slate-800 flex items-center gap-1.5">
                <Gift className="w-5 h-5 text-[#09A1A1]" /> Redeemable Civic Perks
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Swap credits below. Rewards are distributed as digital voucher QR codes.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {milestones.map(m => {
                const canAfford = (currentUser?.credits || 0) >= m.cost;
                return (
                  <div
                    key={m.id}
                    className={`bg-white border rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition ${
                      canAfford ? 'border-slate-200' : 'border-slate-100 opacity-60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-3xl bg-slate-50 p-1.5 rounded-lg border border-slate-100 block">
                          {m.icon}
                        </span>
                        <span className={`text-xs font-black px-2.5 py-1 rounded-full ${
                          canAfford ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-400'
                        }`}>
                          🪙 {m.cost} Credits
                        </span>
                      </div>
                      <h4 className="font-extrabold text-sm text-slate-800 mb-1">{m.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed mb-4">{m.desc}</p>
                    </div>

                    <button
                      disabled={!canAfford}
                      className={`w-full py-2 rounded-lg font-bold text-xs transition cursor-pointer ${
                        canAfford
                          ? 'bg-[#09A1A1] hover:bg-[#078888] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? 'Redeem Voucher' : 'Insufficient Credits'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Rules & Leaderboard */}
        <div className="space-y-6">
          
          {/* Credit rules */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-100 pb-2">
              Credit Accumulation Rules
            </h3>
            <div className="space-y-2.5 text-xs">
              {creditRules.map((r, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">{r.action}</span>
                  <div className="text-right font-mono text-[11px]">
                    <span className="text-emerald-600 font-bold block">{r.reward}</span>
                    <span className="text-[#09A1A1] text-[10px] block">{r.trust}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          <Leaderboard users={allUsers.filter(u => u.role === 'user')} />
        </div>

      </div>
    </div>
  );
};
