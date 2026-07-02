import React from 'react';
import { User } from '../types';
import { Trophy, Award, Star } from 'lucide-react';

interface LeaderboardProps {
  users: User[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ users }) => {
  // Sort users by credit points in descending order
  const sortedUsers = [...users].sort((a, b) => b.credits - a.credits);

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <h3 className="font-bold text-slate-800">Top Community Heroes</h3>
        </div>
        <span className="text-xs font-semibold text-[#09A1A1] font-mono">Civic Leaders</span>
      </div>

      <div className="divide-y divide-slate-100 max-h-[360px] overflow-y-auto">
        {sortedUsers.map((user, idx) => {
          const rank = idx + 1;
          return (
            <div key={user.id} className="flex items-center justify-between p-3.5 hover:bg-slate-50 transition">
              <div className="flex items-center gap-3">
                {/* Rank Badge */}
                <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-extrabold ${
                  rank === 1 ? 'bg-amber-100 text-amber-800' :
                  rank === 2 ? 'bg-slate-200 text-slate-800' :
                  rank === 3 ? 'bg-orange-100 text-orange-800' :
                  'text-slate-400'
                }`}>
                  {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : rank}
                </span>

                {/* Avatar */}
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border border-slate-200"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-[#09A1A1] border border-slate-200">
                    {user.name.charAt(0)}
                  </div>
                )}

                <div>
                  <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1">
                    {user.name}
                    {rank === 1 && <Star className="w-3.5 h-3.5 fill-amber-400 text-[#F6C992]" />}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium">Reputation: {user.trustScore}%</p>
                </div>
              </div>

              {/* Points */}
              <div className="text-right">
                <span className="text-sm font-black text-slate-900">{user.credits}</span>
                <span className="text-[10px] text-slate-400 block font-bold uppercase">Points</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
