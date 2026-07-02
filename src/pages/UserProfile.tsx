import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintContext';
import { TrustScoreBar } from '../components/TrustScoreBar';
import { Award, ShieldCheck, MapPin, Mail, Sparkles, HelpCircle, ThumbsUp, Activity, CheckSquare } from 'lucide-react';

export const UserProfile: React.FC = () => {
  const { currentUser } = useAuth();
  const { complaints } = useComplaints();

  const citizenComplaints = complaints.filter(c => c.submittedBy === currentUser?.email);
  const resolvedCount = citizenComplaints.filter(c => c.status === 'Resolved').length;

  const ALL_BADGES = [
    { name: 'Street Hero', desc: 'Reported 10+ validated road or pothole issues', icon: '🕳️', required: 10, key: 'street_hero' },
    { name: 'Clean City Champion', desc: 'Reported 5+ validated garbage issues', icon: '🗑️', required: 5, key: 'clean_city' },
    { name: 'Water Warrior', desc: 'Reported 5+ validated water pipeline leaks', icon: '💧', required: 5, key: 'water_warrior' },
    { name: 'Night Safety Hero', desc: 'Reported 5+ streetlight issues', icon: '🚦', required: 5, key: 'night_safety' },
    { name: 'Community Validator', desc: 'Completed 20+ helpful peer verifications', icon: '✓', required: 20, key: 'community_validator' },
    { name: 'Civic Legend', desc: 'Accumulated 1,000+ total credit points', icon: '👑', required: 1000, key: 'civic_legend' }
  ];

  const earnedBadges = currentUser?.badges || ['Street Hero', 'Clean City Champion', 'Community Validator'];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Profile Header Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#E9FFFF] rounded-full blur-3xl"></div>

        {/* Avatar image / initials */}
        <div className="relative flex-shrink-0">
          {currentUser?.profileImage ? (
            <img
              src={currentUser.profileImage}
              alt={currentUser.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-[#09A1A1] shadow-md"
            />
          ) : (
            <div className="w-24 h-24 bg-[#d4fafa] rounded-full flex items-center justify-center font-bold text-3xl text-[#09A1A1] border-4 border-white shadow-md">
              {currentUser?.name.charAt(0)}
            </div>
          )}
          <span className="absolute bottom-0 right-1 bg-[#09A1A1] text-white rounded-full p-1.5 shadow-sm">
            <Sparkles className="w-4 h-4" />
          </span>
        </div>

        {/* Details text */}
        <div className="text-center md:text-left flex-1 space-y-2">
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <h1 className="text-2xl font-black text-slate-800">{currentUser?.name}</h1>
            <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#E9FFFF] text-[#09A1A1] border border-[#d4fafa] self-center md:self-auto uppercase tracking-wider">
              Citizen Level 4
            </span>
          </div>

          <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-4 gap-y-1.5 text-xs text-slate-400 font-semibold">
            <div className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>{currentUser?.email}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{currentUser?.location || 'Jaipur, India'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid statistics columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Stats Grid */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Key Metrics Dashboard */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-extrabold text-slate-800 text-sm mb-4 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <Activity className="w-4 h-4 text-[#09A1A1]" /> Performance Metrics
            </h3>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-2xl font-black text-slate-900">{citizenComplaints.length}</span>
                <span className="text-[10px] text-slate-400 font-bold block uppercase mt-1">Reported</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-2xl font-black text-slate-900">
                  {citizenComplaints.length > 0 ? Math.round((resolvedCount / citizenComplaints.length) * 100) : 100}%
                </span>
                <span className="text-[10px] text-slate-400 font-bold block uppercase mt-1">Accuracy</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-2xl font-black text-slate-900">{currentUser?.credits}</span>
                <span className="text-[10px] text-slate-400 font-bold block uppercase mt-1">Token Balance</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4 text-center border-t border-slate-100 pt-4">
              <div className="flex items-center justify-center gap-2">
                <ThumbsUp className="w-4.5 h-4.5 text-emerald-500" />
                <div className="text-left">
                  <span className="text-sm font-black text-slate-800 block">74 Upvotes</span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase block">Received</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 border-l border-slate-100">
                <CheckSquare className="w-4.5 h-4.5 text-[#09A1A1]" />
                <div className="text-left">
                  <span className="text-sm font-black text-slate-800 block">34 Cases</span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase block">Verified by You</span>
                </div>
              </div>
            </div>
          </div>

          {/* Earned Badges Showcase */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-extrabold text-slate-800 text-sm mb-4 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <Award className="w-4 h-4 text-[#09A1A1]" /> Civic Badges Wallet
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ALL_BADGES.map((b) => {
                const hasBadge = earnedBadges.includes(b.name);
                return (
                  <div
                    key={b.key}
                    className={`p-3 rounded-xl border flex items-center gap-3 transition ${
                      hasBadge
                        ? 'bg-gradient-to-r from-amber-50/50 to-white border-amber-200 text-slate-800'
                        : 'bg-slate-50 border-slate-200 opacity-50'
                    }`}
                  >
                    <span className="text-2xl p-2 bg-white rounded-lg shadow-xs border border-slate-100">
                      {b.icon}
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-extrabold text-xs text-slate-800 flex items-center gap-1">
                        {b.name}
                        {hasBadge && <span className="text-[10px] text-[#C97A1A] font-bold">★ Active</span>}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Trust Standing & Info */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 className="font-extrabold text-slate-800 text-sm mb-3">Community Reputation</h3>
            {currentUser && <TrustScoreBar score={currentUser.trustScore} />}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3 text-xs text-slate-500">
            <h4 className="font-bold text-slate-700">Profile Information</h4>
            <div className="flex justify-between border-b border-slate-50 pb-2">
              <span>Account ID</span>
              <span className="font-mono font-bold text-slate-700">{currentUser?.id}</span>
            </div>
            <div className="flex justify-between border-b border-slate-50 pb-2">
              <span>Active Status</span>
              <span className="text-emerald-600 font-bold">✓ Verified Contributor</span>
            </div>
            <div className="flex justify-between">
              <span>Member Since</span>
              <span className="font-bold text-slate-700">January 2026</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
