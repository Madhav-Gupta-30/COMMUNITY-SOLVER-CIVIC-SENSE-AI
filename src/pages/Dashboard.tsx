import React, { useState } from 'react';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { Complaint } from '../types';
import { 
  ThumbsUp, MessageSquare, CheckCircle, Clock, MapPin, 
  Search, Filter, Calendar, Award, User, LogOut, Check, ChevronDown, ChevronUp
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { complaints, addVote, verifyComplaint, addComment } = useComplaints();
  const { currentUser } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [expandedCommentsId, setExpandedCommentsId] = useState<string | null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [expandedTimelineId, setExpandedTimelineId] = useState<string | null>(null);

  const categories = Array.from(new Set(complaints.map(c => c.category)));

  // Filter complaints
  const filteredComplaints = complaints.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.location.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || c.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleCommentSubmit = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    const commentText = commentInputs[id];
    if (!commentText || !commentText.trim()) return;
    addComment(id, commentText);
    setCommentInputs(prev => ({ ...prev, [id]: '' }));
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'high':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'medium':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Resolved':
        return 'bg-emerald-100 text-emerald-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Assigned to Department':
        return 'bg-emerald-50 text-emerald-800';
      case 'Rejected':
        return 'bg-rose-100 text-rose-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Citizen Stats Banner with emerald/teal/slate styling */}
      {currentUser && (
        <div className="bg-gradient-to-r from-emerald-900 via-teal-950 to-slate-950 text-white rounded-2xl shadow-sm border border-slate-800 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xl md:text-2xl font-bold">Namaste, {currentUser.name}!</span>
              <span className="bg-emerald-500/30 text-emerald-300 text-xs px-2.5 py-0.5 rounded-full font-semibold border border-emerald-500/20">
                Level {currentUser.trustLevel} Civic Guardian
              </span>
            </div>
            <p className="text-slate-300 text-sm">
              Your reports and verifications keep our neighborhoods clean and safe. Thank you!
            </p>
          </div>
          
          <div className="flex items-center gap-6 bg-white/5 border border-white/10 rounded-xl p-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-slate-400 font-semibold block uppercase">Earned Points</span>
                <span className="text-xl font-bold text-amber-400">{currentUser.points} pts</span>
              </div>
            </div>
            <div className="h-8 w-px bg-white/10"></div>
            <div>
              <span className="text-xs text-slate-400 font-semibold block uppercase">Trust Score</span>
              <span className="text-xl font-bold text-emerald-400">
                {(currentUser.trustLevel * 50 + currentUser.points / 10).toFixed(0)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        {/* Filters Panel */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-800 flex items-center gap-2 text-sm uppercase tracking-wider">
              <Filter className="w-4 h-4 text-emerald-600" />
              Filter Issues
            </span>
          </div>

          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by keywords, place..."
                className="w-full text-sm pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 outline-none focus:border-emerald-500 focus:bg-white transition-all"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="text-xs font-semibold text-slate-500 block mb-1">By Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-700 outline-none focus:border-emerald-500 transition-all"
              >
                <option value="all">All Categories</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="text-xs font-semibold text-slate-500 block mb-1">By Status</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-700 outline-none focus:border-emerald-500 transition-all"
              >
                <option value="all">All Statuses</option>
                <option value="Pending Review">Pending Review</option>
                <option value="Assigned to Department">Assigned to Department</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        {/* Complaints Feed */}
        <div className="xl:col-span-3 space-y-5">
          <div className="flex justify-between items-center">
            <span className="font-bold text-slate-800 text-lg">
              Neighbourhood Feed ({filteredComplaints.length})
            </span>
          </div>

          {filteredComplaints.map(c => {
            const hasVotedUp = currentUser && c.votedUsers[currentUser.email] === 'up';
            const hasVerified = currentUser && c.verifiedUsers[currentUser.email];
            const isCommentsExpanded = expandedCommentsId === c.id;
            const isTimelineExpanded = expandedTimelineId === c.id;

            return (
              <div key={c.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row gap-6 p-6 transition-all hover:shadow-md hover:border-slate-200/80">
                
                {/* Visual Image/Video or Placeholder */}
                {c.imageUrl ? (
                  <div className="w-full md:w-48 h-48 md:h-auto rounded-xl overflow-hidden shrink-0 border border-slate-100 bg-slate-50 flex items-center justify-center">
                    {c.imageUrl.startsWith('data:video/') || c.imageUrl.endsWith('.mp4') || c.imageUrl.endsWith('.webm') ? (
                      <video 
                        src={c.imageUrl} 
                        controls
                        playsInline
                        className="w-full h-full object-cover max-h-48 md:max-h-full" 
                      />
                    ) : (
                      <img 
                        src={c.imageUrl} 
                        alt={c.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                    )}
                  </div>
                ) : (
                  <div className="w-full md:w-48 h-48 md:h-auto rounded-xl shrink-0 border border-slate-100 bg-slate-50 flex flex-col items-center justify-center p-4 text-center">
                    <span className="text-3xl mb-1">📢</span>
                    <span className="text-xs text-slate-400 font-bold uppercase">No Photo Attached</span>
                    <span className="text-[10px] text-slate-300">Verified via Geolocation</span>
                  </div>
                )}

                {/* Content Side */}
                <div className="flex-1 flex flex-col justify-between space-y-4">
                  
                  {/* Top line with category, status and priority */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs uppercase font-bold tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg">
                        {c.category}
                      </span>
                      
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${getPriorityStyle(c.priority)} border`}>
                          {c.priority} priority
                        </span>
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${getStatusStyle(c.status)}`}>
                          {c.status}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-1">{c.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-3">{c.description}</p>
                    
                    {c.progressNote && (
                      <div className="bg-emerald-50/50 border border-emerald-100 text-emerald-800 rounded-xl p-3 text-xs mb-3 flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold block text-emerald-900">Latest progress:</span>
                          {c.progressNote}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-red-400" />
                        <span className="truncate max-w-[200px]">{c.location.address}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(c.submittedAt).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        Submitted by <strong className="text-slate-600 font-medium">{c.submittedBy.name}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      {/* Upvote Button */}
                      <button
                        onClick={() => addVote(c.id, 'up')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          hasVotedUp
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                        }`}
                      >
                        <ThumbsUp className={`w-3.5 h-3.5 ${hasVotedUp ? 'fill-white' : ''}`} />
                        <span>Upvote ({c.upvotes})</span>
                      </button>

                      {/* Comment Trigger */}
                      <button
                        onClick={() => setExpandedCommentsId(isCommentsExpanded ? null : c.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          isCommentsExpanded
                            ? 'bg-slate-200 text-slate-800'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                        }`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Discuss ({c.comments.length})</span>
                      </button>

                      {/* Timeline trigger */}
                      <button
                        onClick={() => setExpandedTimelineId(isTimelineExpanded ? null : c.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          isTimelineExpanded
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>Timeline</span>
                      </button>
                    </div>

                    {/* Community Verification */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => verifyComplaint(c.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                          hasVerified
                            ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>
                          {hasVerified ? 'Verified by You' : 'Verify Issue'}
                          <span className="font-normal text-[10px] ml-1">({Object.keys(c.verifiedUsers).length} proofs)</span>
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Interactive Timeline Dropdown */}
                  {isTimelineExpanded && (
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-4 animate-[slideDown_0.2s_ease-out]">
                      <span className="text-xs font-extrabold uppercase text-slate-400 block tracking-wider">
                        Progress Timeline
                      </span>
                      <div className="relative border-l border-slate-200 pl-4 ml-2 space-y-4">
                        {c.timeline.map((event, idx) => (
                          <div key={event.id} className="relative">
                            {/* Marker circle */}
                            <div className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full ${
                              idx === c.timeline.length - 1 ? 'bg-emerald-600 ring-4 ring-emerald-100' : 'bg-slate-300'
                            }`} />
                            <div className="text-xs">
                              <span className="font-bold text-slate-700 block">{event.status}</span>
                              <p className="text-slate-600 mt-0.5">{event.notes}</p>
                              <span className="text-[10px] text-slate-400 mt-1 block">
                                {new Date(event.updatedAt).toLocaleString()} • by {event.updatedBy}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Comments/Discussion Area */}
                  {isCommentsExpanded && (
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-4 animate-[slideDown_0.2s_ease-out]">
                      <span className="text-xs font-extrabold uppercase text-slate-400 block tracking-wider">
                        Citizen Discussion
                      </span>
                      
                      {/* Comments list */}
                      <div className="space-y-3">
                        {c.comments.map(comm => (
                          <div key={comm.id} className="bg-white p-3 rounded-lg border border-slate-100 text-xs">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-bold text-slate-700 flex items-center gap-1">
                                {comm.userName}
                                <span className={`text-[9px] px-1.5 py-0.2 rounded-full uppercase font-bold ${
                                  comm.userRole === 'department' ? 'bg-emerald-100 text-emerald-800' :
                                  comm.userRole === 'admin' ? 'bg-rose-100 text-rose-800' :
                                  'bg-slate-100 text-slate-600'
                                }`}>
                                  {comm.userRole}
                                </span>
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {new Date(comm.createdAt).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-slate-600 leading-relaxed">{comm.text}</p>
                          </div>
                        ))}
                        {c.comments.length === 0 && (
                          <p className="text-slate-400 text-xs italic text-center py-2">
                            No discussion yet. Share your inputs or local updates!
                          </p>
                        )}
                      </div>

                      {/* Add comment form */}
                      {currentUser && (
                        <form onSubmit={(e) => handleCommentSubmit(e, c.id)} className="flex gap-2">
                          <input
                            type="text"
                            value={commentInputs[c.id] || ''}
                            onChange={(e) => setCommentInputs(prev => ({ ...prev, [c.id]: e.target.value }))}
                            placeholder="Write a constructive update, tag location detail..."
                            className="flex-1 text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-emerald-500 transition-all text-slate-700"
                          />
                          <button
                            type="submit"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg px-4 py-2 transition-all cursor-pointer"
                          >
                            Post
                          </button>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {filteredComplaints.length === 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center text-slate-500">
              <span className="text-4xl block mb-2">🔍</span>
              <p className="font-bold text-slate-800">No matching issues found</p>
              <p className="text-xs text-slate-400 mt-1">
                Try searching for different keywords or checking all categories.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
