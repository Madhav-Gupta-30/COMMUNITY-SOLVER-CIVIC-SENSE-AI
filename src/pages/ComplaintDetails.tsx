import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { Timeline } from '../components/Timeline';
import { LoadingSpinner, EmptyState } from '../components/FeedbackComponents';
import { MapPin, ThumbsUp, ThumbsDown, MessageSquare, Award, ArrowLeft, Send, Calendar } from 'lucide-react';

export const ComplaintDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { complaints, vote, addComment } = useComplaints();
  const { currentUser } = useAuth();

  const [commentText, setCommentText] = useState('');

  const complaint = useMemo(() => {
    return complaints.find(c => c.id === id);
  }, [complaints, id]);

  const userVote = currentUser?.email && complaint?.votedUsers ? complaint.votedUsers[currentUser.email] : undefined;

  const handleUpvote = () => {
    if (currentUser?.email && complaint) {
      vote(complaint.id, currentUser.email, 'up');
    }
  };

  const handleDownvote = () => {
    if (currentUser?.email && complaint) {
      vote(complaint.id, currentUser.email, 'down');
    }
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !complaint || !currentUser) return;

    addComment(complaint.id, currentUser.name, currentUser.role, commentText.trim());
    setCommentText('');
  };

  if (!complaint) {
    return (
      <EmptyState
        title="Complaint Not Found"
        description="The complaint you are trying to view does not exist or has been archived by the municipal corporation."
        actionButton={
          <Link
            to="/user/dashboard"
            className="bg-[#09A1A1] hover:bg-[#078888] text-white font-extrabold text-xs px-5 py-3 rounded-xl transition"
          >
            Back to Dashboard
          </Link>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Back button link */}
      <div>
        <Link
          to={currentUser?.role === 'admin' ? '/admin/complaints' : '/user/dashboard'}
          className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 text-xs font-bold transition mb-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to List
        </Link>
        <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
            Complaint Reference: {complaint.id}
          </h1>
          <div className="flex items-center gap-2">
            <StatusBadge status={complaint.status} />
            {complaint.priority !== 'Unassigned' && (
              <PriorityBadge priority={complaint.priority} />
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Media, Description & Comments */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Main info card */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            {/* Image attachment */}
            {complaint.media && (
              <div className="w-full h-80 bg-slate-50 border-b border-slate-100">
                <img
                  src={complaint.media}
                  alt={complaint.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <div className="p-6 space-y-4">
              <h2 className="text-xl font-bold text-slate-900 leading-snug">{complaint.title}</h2>
              
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Submitted: {new Date(complaint.submittedAt).toLocaleDateString()}
                </span>
                <span className="text-slate-300">•</span>
                <span>By: {complaint.submittedByName}</span>
              </div>

              <div className="prose text-sm text-slate-600 leading-relaxed max-w-none">
                <p>{complaint.description}</p>
              </div>

              {/* Progress Resolution Proof (if resolved) */}
              {complaint.status === 'Resolved' && (
                <div className="mt-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl space-y-3.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">🎉</span>
                    <h4 className="font-extrabold text-emerald-900 text-xs uppercase tracking-wider">Resolution Proof from Department</h4>
                  </div>
                  {complaint.resolutionProof && (
                    <img
                      src={complaint.resolutionProof}
                      alt="Resolution Proof"
                      className="w-full h-48 object-cover rounded-lg border border-emerald-200"
                    />
                  )}
                  <p className="text-xs text-emerald-800 font-semibold leading-relaxed">
                    <strong>Resolution Summary Note:</strong> {complaint.progressNote || 'Job completed on-site.'}
                  </p>
                </div>
              )}

              {/* Action vote triggers */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={handleUpvote}
                  disabled={!currentUser}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                    userVote === 'up'
                      ? 'bg-[#E9FFFF] border-[#09A1A1] text-[#09A1A1]'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <ThumbsUp className={`w-4 h-4 ${userVote === 'up' ? 'fill-[#09A1A1]' : ''}`} />
                  <span>Upvote ({complaint.upvotes})</span>
                </button>

                <button
                  onClick={handleDownvote}
                  disabled={!currentUser}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                    userVote === 'down'
                      ? 'bg-rose-50 border-rose-300 text-rose-700'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <ThumbsDown className={`w-4 h-4 ${userVote === 'down' ? 'fill-rose-600' : ''}`} />
                  <span>Downvote ({complaint.downvotes})</span>
                </button>
              </div>
            </div>
          </div>

          {/* Comments Panel */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <h3 className="font-black text-lg text-slate-800 flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <MessageSquare className="w-5 h-5 text-[#09A1A1]" /> Comments Forum ({complaint.comments.length})
            </h3>

            {/* List */}
            <div className="space-y-4 max-h-[340px] overflow-y-auto pr-2 divide-y divide-slate-50">
              {complaint.comments.length === 0 ? (
                <p className="text-slate-400 text-xs py-4 text-center">No comments posted yet. Start the conversation!</p>
              ) : (
                complaint.comments.map(c => (
                  <div key={c.id} className="pt-3 flex gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-[#E9FFFF] border border-[#d4fafa] text-[#09A1A1] font-extrabold flex items-center justify-center text-xs flex-shrink-0">
                      {c.userName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-slate-800 text-xs">{c.userName}</span>
                        <span className={`text-[9px] font-black uppercase tracking-wide px-1.5 py-0.5 rounded ${
                          c.userRole === 'admin' ? 'bg-red-50 text-red-700 border border-red-100' :
                          c.userRole === 'department' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {c.userRole}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono ml-auto">
                          {new Date(c.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-slate-600 text-xs mt-1 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">{c.commentText}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Post Box */}
            {currentUser ? (
              <form onSubmit={handlePostComment} className="flex gap-2.5 pt-3 border-t border-slate-100">
                <input
                  type="text"
                  required
                  placeholder="Ask a question or add details..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-1 text-xs border border-slate-300 rounded-xl p-2.5 focus:ring-1 focus:ring-[#09A1A1] focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#09A1A1] hover:bg-[#078888] text-white rounded-xl p-2.5 px-4 transition flex items-center justify-center cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <p className="text-xs text-slate-400 text-center italic">Please log in to participate in discussion forums.</p>
            )}
          </div>
        </div>

        {/* Right Sidebar: Timeline, Map Preview & Rewards */}
        <div className="space-y-6">
          
          {/* Map Location Detail Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <MapPin className="w-4.5 h-4.5 text-[#09A1A1]" /> Location Pinpoint
            </h3>

            {/* Static Mock Grid map representation */}
            <div className="w-full h-36 bg-slate-100 border border-slate-200 rounded-xl relative overflow-hidden flex items-center justify-center">
              <svg className="w-full h-full opacity-30 absolute inset-0 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#f1f5f9" />
                <line x1="20" y1="0" x2="20" y2="150" stroke="#94a3b8" strokeWidth="2" />
                <line x1="120" y1="0" x2="120" y2="150" stroke="#94a3b8" strokeWidth="2" />
                <line x1="0" y1="60" x2="300" y2="60" stroke="#94a3b8" strokeWidth="2" />
              </svg>
              <div className="relative text-center z-10 flex flex-col items-center gap-1.5 p-3">
                <span className="text-2xl animate-bounce">📍</span>
                <span className="text-[10px] font-bold text-slate-700 tracking-wide block truncate max-w-[200px]">
                  {complaint.location}
                </span>
                <span className="text-[9px] font-mono text-slate-400 block">
                  {complaint.latitude.toFixed(4)}N , {complaint.longitude.toFixed(4)}E
                </span>
              </div>
            </div>
          </div>

          {/* Points & Reputation Impact Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <Award className="w-4.5 h-4.5 text-[#09A1A1]" /> Civic Rewards Impact
            </h3>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-2.5 bg-amber-50 border border-amber-100 rounded-lg">
                <span className="text-sm text-amber-800 font-extrabold block">+50 Credits</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase mt-0.5 block">Potential Rewards</span>
              </div>
              <div className="p-2.5 bg-[#E9FFFF] border border-[#d4fafa] rounded-lg">
                <span className="text-sm text-[#064444] font-extrabold block">+15 Trust</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase mt-0.5 block">Standing Gain</span>
              </div>
            </div>
          </div>

          {/* Workflow Timeline Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-100 pb-2">
              Real-time Workflow Audit
            </h3>
            <div className="pl-1.5 pt-1">
              <Timeline events={complaint.timeline} />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
