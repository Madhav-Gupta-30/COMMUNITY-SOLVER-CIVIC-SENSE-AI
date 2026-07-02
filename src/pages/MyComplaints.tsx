import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useComplaints } from '../context/ComplaintContext';
import { ComplaintCard } from '../components/ComplaintCard';
import { EmptyState } from '../components/FeedbackComponents';
import { FileText, PlusCircle } from 'lucide-react';

export const MyComplaints: React.FC = () => {
  const { currentUser } = useAuth();
  const { complaints } = useComplaints();

  const myIssues = useMemo(() => {
    return complaints.filter(c => c.submittedBy === currentUser?.email);
  }, [complaints, currentUser]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
            My Registered Complaints
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track real-time workflow statuses, administrative comments, and resolution timelines for your tickets.
          </p>
        </div>

        <Link
          to="/user/add-complaint"
          className="bg-[#09A1A1] hover:bg-[#078888] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" /> File New Issue
        </Link>
      </div>

      {myIssues.length === 0 ? (
        <EmptyState
          title="No Registered complaints"
          description="You have not submitted any hyperlocal civic issues yet. Report deep potholes, leaking valves, dark spots, or illegal garbage piles to make your street safer and earn reward points!"
          actionButton={
            <Link
              to="/user/add-complaint"
              className="bg-[#09A1A1] hover:bg-[#078888] text-white font-extrabold text-xs px-5 py-3 rounded-xl transition shadow-md shadow-[#09A1A1]/10 cursor-pointer"
            >
              Report Your First Problem
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5">
          {myIssues.map(issue => (
            <ComplaintCard key={issue.id} complaint={issue} />
          ))}
        </div>
      )}
    </div>
  );
};
