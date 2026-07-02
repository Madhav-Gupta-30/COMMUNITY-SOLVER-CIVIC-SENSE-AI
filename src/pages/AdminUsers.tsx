import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, Award, Trash, ShieldCheck, AlertCircle, Coins, HeartHandshake } from 'lucide-react';

export const AdminUsers: React.FC = () => {
  const { allUsers, updateUserStats } = useAuth();
  const [successMsg, setSuccessMsg] = useState('');

  const citizensOnly = allUsers.filter(u => u.role === 'user');

  const handleGrantBonus = (email: string, amount: number) => {
    updateUserStats(email, amount, 5); // grant amount points and +5 trust score for exceptional service
    setSuccessMsg(`Successfully granted +${amount} credits to citizen ${email}!`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleFlagPenalize = (email: string) => {
    updateUserStats(email, -50, -15); // deduct 50 credits and 15 trust score as spam penalty
    setSuccessMsg(`Applied spam penalty (-50 credits, -15 trust) to user ${email}.`);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 flex items-center gap-2">
          <Users className="w-8 h-8 text-[#09A1A1]" /> Citizen Directory & standing
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Monitor citizen trust reputations, adjust credits, award exemplary contributors, or penalize duplicate spammers.
        </p>
      </div>

      {successMsg && (
        <div className="bg-[#E9FFFF] border border-[#d4fafa] text-[#064444] p-4 rounded-xl text-xs font-bold shadow-xs animate-fadeIn">
          {successMsg}
        </div>
      )}

      {/* Directory Grid */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">Citizen Name</th>
                <th className="p-4">Contact Details</th>
                <th className="p-4">Credit Score</th>
                <th className="p-4">Trust Standing</th>
                <th className="p-4">Earned Badges</th>
                <th className="p-4 text-center">Adjust Credits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {citizensOnly.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    <AlertCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    No registered citizens in database.
                  </td>
                </tr>
              ) : (
                citizensOnly.map(user => (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition">
                    
                    {/* User profile details */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {user.profileImage ? (
                          <img
                            src={user.profileImage}
                            alt={user.name}
                            className="w-9 h-9 rounded-full object-cover border border-slate-200 shadow-xs"
                          />
                        ) : (
                          <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center font-bold text-sm text-[#09A1A1] border border-slate-200">
                            {user.name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <h4 className="font-extrabold text-slate-800 text-xs">{user.name}</h4>
                          <span className="text-[10px] text-slate-400 font-semibold">{user.location || 'Location Not Geotagged'}</span>
                        </div>
                      </div>
                    </td>

                    {/* Email details */}
                    <td className="p-4 text-slate-500 font-mono">
                      {user.email}
                    </td>

                    {/* Credit score */}
                    <td className="p-4 font-extrabold text-slate-900 text-sm">
                      {user.credits}
                    </td>

                    {/* Trust standing rating */}
                    <td className="p-4">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          user.trustScore > 70 ? 'bg-emerald-500' :
                          user.trustScore > 35 ? 'bg-amber-400' :
                          'bg-rose-500'
                        }`}></span>
                        <span className="font-bold">{user.trustScore}%</span>
                        <span className="text-[10px] text-slate-400">({
                          user.trustScore > 70 ? 'High' :
                          user.trustScore > 35 ? 'Normal' :
                          'Probation'
                        })</span>
                      </div>
                    </td>

                    {/* Badges list */}
                    <td className="p-4 max-w-[180px] truncate">
                      <div className="flex flex-wrap gap-1">
                        {user.badges && user.badges.length > 0 ? (
                          user.badges.map((b, idx) => (
                            <span key={idx} className="bg-slate-100 text-slate-600 border border-slate-200 rounded px-1.5 py-0.5 text-[9px] font-bold inline-block">
                              {b}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400 text-[10px] italic">No Badges</span>
                        )}
                      </div>
                    </td>

                    {/* Controls adjustments */}
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleGrantBonus(user.email, 50)}
                          className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase p-1.5 px-3 rounded-lg border border-emerald-200 transition cursor-pointer"
                        >
                          +50 Bonus
                        </button>
                        <button
                          onClick={() => handleFlagPenalize(user.email)}
                          className="bg-rose-50 hover:bg-rose-100 text-rose-800 font-extrabold text-[10px] uppercase p-1.5 px-3 rounded-lg border border-rose-200 transition cursor-pointer"
                        >
                          Spam Penalty
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
