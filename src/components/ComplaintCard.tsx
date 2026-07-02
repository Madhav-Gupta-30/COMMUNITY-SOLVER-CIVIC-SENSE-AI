import React from 'react';
import { Link } from 'react-router-dom';
import { Complaint } from '../types';
import { StatusBadge } from './StatusBadge';
import { PriorityBadge } from './PriorityBadge';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { ThumbsUp, ThumbsDown, MessageSquare, MapPin, Calendar, Award } from 'lucide-react';

interface ComplaintCardProps {
  complaint: Complaint;
  showVerifyActions?: boolean;
}

export const ComplaintCard: React.FC<ComplaintCardProps> = ({ complaint, showVerifyActions = false }) => {
  const { vote, verifyCommunityIssue } = useComplaints();
  const { currentUser } = useAuth();

  const userVote = currentUser?.email && complaint.votedUsers ? complaint.votedUsers[currentUser.email] : undefined;
  const userVerified = currentUser?.email && complaint.verifiedUsers ? complaint.verifiedUsers[currentUser.email] : undefined;

  const handleUpvote = (e: React.MouseEvent) => {
    e.preventDefault();
    if (currentUser?.email) {
      vote(complaint.id, currentUser.email, 'up');
    }
  };

  const handleDownvote = (e: React.MouseEvent) => {
    e.preventDefault();
    if (currentUser?.email) {
      vote(complaint.id, currentUser.email, 'down');
    }
  };

  const handleVerify = (e: React.MouseEvent, isGenuine: boolean) => {
    e.preventDefault();
    if (currentUser?.email) {
      verifyCommunityIssue(complaint.id, currentUser.email, isGenuine);
    }
  };

  const totalVotes = complaint.upvotes + complaint.downvotes;
  const confidence = totalVotes > 0 ? Math.round((complaint.upvotes / totalVotes) * 100) : 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col md:flex-row overflow-hidden">
      {/* Media Image */}
      <div className="w-full md:w-56 h-48 md:h-auto relative bg-slate-100 flex-shrink-0">
        {complaint.media ? (
          <img
            src={complaint.media}
            alt={complaint.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 font-medium p-4 text-center bg-slate-50">
            No image attached
          </div>
        )}
        {/* Category Label Overlay */}
        <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[11px] font-bold px-2 py-0.5 rounded-md">
          {complaint.category === 'Pending Admin Review' ? 'Awaiting Review' : complaint.category}
        </span>
      </div>

      {/* Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Header row */}
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <StatusBadge status={complaint.status} />
            {complaint.priority !== 'Unassigned' && (
              <PriorityBadge priority={complaint.priority} />
            )}
            <span className="text-xs text-slate-400 font-medium ml-auto flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(complaint.submittedAt).toLocaleDateString()}
            </span>
          </div>

          {/* Title & Desc */}
          <h3 className="font-bold text-lg text-slate-800 line-clamp-1 mb-1 hover:text-[#09A1A1] transition">
            <Link to={`/user/complaint/${complaint.id}`}>{complaint.title}</Link>
          </h3>
          <p className="text-sm text-slate-500 line-clamp-2 mb-3">
            {complaint.description}
          </p>

          {/* Location details */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-3">
            <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
            <span className="truncate">{complaint.location}</span>
          </div>

          {/* Assignee / Department badge */}
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-4">
            <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-slate-600 font-bold uppercase text-[10px]">
              Dept
            </span>
            <span>{complaint.department === 'Not Assigned' ? 'Unassigned' : complaint.department}</span>
          </div>
        </div>

        {/* Footer actions row */}
        <div className="flex items-center justify-between border-t border-slate-100 pt-3 flex-wrap gap-2.5">
          {/* Voting Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleUpvote}
              disabled={!currentUser}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                userVote === 'up'
                  ? 'bg-[#E9FFFF] border-[#09A1A1] text-[#09A1A1]'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ThumbsUp className={`w-3.5 h-3.5 ${userVote === 'up' ? 'fill-[#09A1A1]' : ''}`} />
              <span>{complaint.upvotes}</span>
            </button>

            <button
              onClick={handleDownvote}
              disabled={!currentUser}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                userVote === 'down'
                  ? 'bg-rose-50 border-rose-300 text-rose-700'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ThumbsDown className={`w-3.5 h-3.5 ${userVote === 'down' ? 'fill-rose-600' : ''}`} />
              <span>{complaint.downvotes}</span>
            </button>

            {/* Comments Counter */}
            <div className="flex items-center gap-1 text-slate-400 text-xs font-semibold px-2">
              <MessageSquare className="w-4 h-4" />
              <span>{complaint.comments.length}</span>
            </div>
          </div>

          {/* Extra Community Verification Panel if specified */}
          {showVerifyActions && currentUser && (
            <div className="flex items-center gap-1.5 ml-auto">
              <button
                onClick={(e) => handleVerify(e, true)}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition ${
                  userVerified === true
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                    : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-700'
                }`}
              >
                ✓ Genuine
              </button>
              <button
                onClick={(e) => handleVerify(e, false)}
                className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition ${
                  userVerified === false
                    ? 'bg-rose-100 border-rose-400 text-rose-800'
                    : 'bg-rose-50 hover:bg-rose-100 border-rose-200 text-rose-700'
                }`}
              >
                ✗ Fake / Duplicate
              </button>
            </div>
          )}

          {/* Details CTA Link */}
          {!showVerifyActions && (
            <Link
              to={currentUser?.role === 'department' ? `/department/complaint/${complaint.id}` : `/user/complaint/${complaint.id}`}
              className="ml-auto text-xs font-bold text-[#09A1A1] hover:text-[#064444] flex items-center gap-1"
            >
              View details →
            </Link>
          )}
        </div>

        {/* Verification Status Banner */}
        {showVerifyActions && (
          <div className="mt-3 p-2 bg-slate-50 rounded-lg flex items-center justify-between text-xs border border-slate-100">
            <span className="text-slate-500">
              Community Confidence: <strong className="text-slate-700">{confidence}%</strong> ({totalVotes} verifiers)
            </span>
            <Link to={`/user/complaint/${complaint.id}`} className="text-[#09A1A1] font-bold hover:underline">
              Inspect Case
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

