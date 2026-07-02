import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintContext';
import { useLanguage } from '../context/LanguageContext';
import { StatCard } from '../components/StatCard';
import { TrustScoreBar } from '../components/TrustScoreBar';
import { Leaderboard } from '../components/Leaderboard';
import { ComplaintCard } from '../components/ComplaintCard';
import {
  FileText,
  PlusCircle,
  Map,
  CheckSquare,
  Sparkles,
  ArrowRight,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Coins
} from 'lucide-react';

export const UserDashboard: React.FC = () => {
  const { currentUser, allUsers } = useAuth();
  const { complaints } = useComplaints();
  const { t } = useLanguage();

  const citizenComplaints = complaints.filter(c => c.submittedBy === currentUser?.email);

  // Compute status metrics for active user
  const totalSubmitted = citizenComplaints.length;
  const resolvedCount = citizenComplaints.filter(c => c.status === 'Resolved').length;
  const pendingCount = citizenComplaints.filter(c => c.status === 'Submitted' || c.status === 'Under Admin Review' || c.status === 'Categorized' || c.status === 'Assigned to Department' || c.status === 'In Progress').length;
  const rejectedCount = citizenComplaints.filter(c => c.status === 'Rejected / Fake').length;

  // Recent complaints submitted by this user (shown on their own dashboard)
  const myRecentComplaints = citizenComplaints.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Top Welcome Row */}
      <div className="bg-gradient-to-r from-[#064444] to-[#042F2F] p-6 rounded-2xl text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm border border-slate-800">
        <div>
          <span className="text-[10px] bg-[#09A1A1]/20 border border-[#09A1A1]/30 px-2.5 py-1 rounded-full uppercase font-extrabold text-[#7AD8D8] flex items-center gap-1.5 w-fit">
            <Sparkles className="w-3 h-3" /> Active Contributor
          </span>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight mt-2.5">
            Welcome back, {currentUser?.name || 'Citizen'}!
          </h1>
          <p className="text-slate-300 text-xs mt-1 max-w-xl">
            You are helping make our city safer, cleaner, and more efficient. Thank you for reporting!
          </p>
        </div>

        {/* Quick CTA */}
        <Link
          to="/user/add-complaint"
          className="bg-[#09A1A1] hover:bg-[#078888] text-white font-extrabold text-xs px-5 py-3 rounded-xl transition shadow-md shadow-[#09A1A1]/20 flex items-center gap-1.5 self-stretch md:self-auto justify-center cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" /> {t('addComplaint')}
        </Link>
      </div>

      {/* Grid: Stats and Trust score */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left 2 Cols: Quick Stats Grid */}
        <div className="md:col-span-2 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Submitted"
            value={totalSubmitted}
            icon={FileText}
            description="All your reports"
            iconBgColor="bg-[#E9FFFF]"
            iconTextColor="text-[#09A1A1]"
          />
          <StatCard
            title="Resolved"
            value={resolvedCount}
            icon={CheckCircle}
            description="Fixed by city crews"
            iconBgColor="bg-emerald-50"
            iconTextColor="text-emerald-600"
          />
          <StatCard
            title="Active Pending"
            value={pendingCount}
            icon={AlertTriangle}
            description="In review or repair"
            iconBgColor="bg-amber-50"
            iconTextColor="text-[#C97A1A]"
          />
          <StatCard
            title="Fake / Rejected"
            value={rejectedCount}
            icon={XCircle}
            description="Spam penalties"
            iconBgColor="bg-rose-50"
            iconTextColor="text-rose-600"
          />
        </div>

        {/* Trust Score Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h3 className="font-extrabold text-slate-800 text-sm mb-3">Your Citizen Standing</h3>
          {currentUser && <TrustScoreBar score={currentUser.trustScore} />}
        </div>
      </div>

      {/* Grid: Actions, Nearby Issues & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Issue Feeds & Actions */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick Action Navigation Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              to="/user/add-complaint"
              className="bg-white hover:bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center gap-3 transition shadow-xs cursor-pointer group"
            >
              <div className="p-2.5 bg-[#E9FFFF] text-[#09A1A1] rounded-lg group-hover:bg-[#d4fafa] transition">
                <PlusCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-xs text-slate-800">{t('addComplaint')}</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Report local issues</p>
              </div>
            </Link>

            <Link
              to="/user/map"
              className="bg-white hover:bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center gap-3 transition shadow-xs cursor-pointer group"
            >
              <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-100 transition">
                <Map className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-xs text-slate-800">{t('mapView')}</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Explore problem areas</p>
              </div>
            </Link>

            <Link
              to="/user/verify"
              className="bg-white hover:bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center gap-3 transition shadow-xs cursor-pointer group"
            >
              <div className="p-2.5 bg-amber-50 text-[#C97A1A] rounded-lg group-hover:bg-amber-100 transition">
                <CheckSquare className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-xs text-slate-800">{t('communityVerification')}</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">Help audit and vote</p>
              </div>
            </Link>
          </div>

          {/* My Complaints */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-black text-lg text-slate-800">My Complaints</h3>
                <p className="text-xs text-slate-500 mt-0.5">Track real-time status of issues you've reported</p>
              </div>
              <Link
                to="/user/my-complaints"
                className="text-xs font-bold text-[#09A1A1] hover:text-[#064444] flex items-center gap-1"
              >
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-4">
              {myRecentComplaints.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                  <p className="text-sm text-slate-500">You haven't reported any issues yet.</p>
                  <Link
                    to="/user/add-complaint"
                    className="inline-block mt-3 bg-[#09A1A1] hover:bg-[#078888] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition"
                  >
                    Report Your First Problem
                  </Link>
                </div>
              ) : (
                myRecentComplaints.map(issue => (
                  <ComplaintCard key={issue.id} complaint={issue} />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Leaderboard, Profile Brief */}
        <div className="space-y-6">
          {/* Quick Profile Summary */}
          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#E9FFFF] rounded-full blur-xl pointer-events-none"></div>
            <div className="flex items-center gap-3 mb-4 relative z-10">
              {currentUser?.profileImage ? (
                <img
                  src={currentUser.profileImage}
                  alt={currentUser.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#09A1A1]"
                />
              ) : (
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-lg text-[#09A1A1] border border-[#d4fafa]">
                  {currentUser?.name.charAt(0)}
                </div>
              )}
              <div>
                <h4 className="font-bold text-slate-800">{currentUser?.name}</h4>
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#09A1A1] bg-[#E9FFFF] px-2 py-0.5 rounded-md w-fit">
                  Citizen Hero
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 text-center">
              <div className="p-2 bg-slate-50/60 rounded-lg">
                <Coins className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                <span className="text-sm font-black text-slate-800 block">{currentUser?.credits}</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase">Balance</span>
              </div>
              <div className="p-2 bg-slate-50/60 rounded-lg">
                <TrendingUp className="w-4 h-4 text-[#09A1A1] mx-auto mb-1" />
                <span className="text-sm font-black text-slate-800 block">
                  {citizenComplaints.length > 0 ? Math.round((resolvedCount / Math.max(1, totalSubmitted)) * 100) : 0}%
                </span>
                <span className="text-[9px] text-slate-400 font-bold uppercase">Accuracy</span>
              </div>
            </div>
          </div>

          {/* Score Leaderboard */}
          <Leaderboard users={allUsers.filter(u => u.role === 'user')} />
        </div>
      </div>
    </div>
  );
};
