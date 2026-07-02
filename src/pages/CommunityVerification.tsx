import React, { useMemo } from 'react';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { ComplaintCard } from '../components/ComplaintCard';
import { EmptyState } from '../components/FeedbackComponents';
import { ShieldCheck, HelpCircle, Info, CheckCircle2 } from 'lucide-react';

export const CommunityVerification: React.FC = () => {
  const { complaints } = useComplaints();
  const { currentUser } = useAuth();

  // Issues eligible for verification (not resolved/rejected, and not your own submission)
  const eligibleIssues = useMemo(() => {
    return complaints.filter(
      c => c.status !== 'Resolved' &&
           c.status !== 'Rejected / Fake' &&
           c.submittedBy !== currentUser?.email
    );
  }, [complaints, currentUser]);

  // Split based on whether the current user has already cast a verification vote
  const pendingIssues = useMemo(() => {
    return eligibleIssues.filter(
      c => !currentUser?.email || c.verifiedUsers?.[currentUser.email] === undefined
    );
  }, [eligibleIssues, currentUser]);

  const verifiedIssues = useMemo(() => {
    if (!currentUser?.email) return [];
    return eligibleIssues.filter(c => c.verifiedUsers?.[currentUser.email] !== undefined);
  }, [eligibleIssues, currentUser]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
            Community Verification Portal
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit reported issues in your neighborhood. Help the municipality triage duplicate, outdated, or malicious submissions.
          </p>
        </div>
      </div>

      {/* Reward Info Alert */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
        <Info className="w-5 h-5 text-[#C97A1A] flex-shrink-0 mt-0.5" />
        <div className="text-xs text-amber-950 space-y-1">
          <p className="font-extrabold uppercase tracking-wide text-amber-700">Verification Guidelines & Rewards</p>
          <ul className="list-disc pl-4 space-y-1 font-medium leading-relaxed">
            <li>Review the attached image proof, coordinates, and description carefully.</li>
            <li>Vote **"Genuine"** if you are familiar with the area and know the issue exists.</li>
            <li>Vote **"Fake / Duplicate"** if the report is spam, already resolved, or false.</li>
            <li><strong>Rewards:</strong> Earn **+5 credits** and **+2 trust score points** for every helpful peer verification!</li>
          </ul>
        </div>
      </div>

      {/* Pending Verification */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#C97A1A]" />
          <h2 className="font-extrabold text-sm text-slate-800 uppercase tracking-wide">
            Pending Verification ({pendingIssues.length})
          </h2>
        </div>

        {pendingIssues.length === 0 ? (
          <EmptyState
            title="All Caught Up!"
            description="There are currently no community complaints awaiting verification. Check back later when neighbors submit new civic issues!"
          />
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {pendingIssues.map(issue => (
              <ComplaintCard key={issue.id} complaint={issue} showVerifyActions={true} />
            ))}
          </div>
        )}
      </div>

      {/* Verified Issues - moved here automatically once you cast a vote */}
      {verifiedIssues.length > 0 && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <h2 className="font-extrabold text-sm text-slate-800 uppercase tracking-wide">
              Verified Issues ({verifiedIssues.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {verifiedIssues.map(issue => (
              <ComplaintCard key={issue.id} complaint={issue} showVerifyActions={true} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
