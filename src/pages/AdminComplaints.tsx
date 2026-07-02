import React, { useState, useMemo } from 'react';
import { useComplaints } from '../context/ComplaintContext';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { Link } from 'react-router-dom';
import { Search, Filter, ShieldCheck, Eye, Trash, AlertCircle } from 'lucide-react';

export const AdminComplaints: React.FC = () => {
  const { complaints, updateStatus } = useComplaints();

  // Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const filtered = useMemo(() => {
    return complaints.filter(c => {
      if (statusFilter !== 'all' && c.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && c.category !== categoryFilter) return false;
      if (priorityFilter !== 'all' && c.priority !== priorityFilter) return false;

      if (search) {
        const query = search.toLowerCase();
        return (
          c.title.toLowerCase().includes(query) ||
          c.id.toLowerCase().includes(query) ||
          c.location.toLowerCase().includes(query) ||
          c.submittedByName.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [complaints, search, statusFilter, categoryFilter, priorityFilter]);

  const handleReject = (id: string) => {
    if (window.confirm('Are you sure you want to flag this report as Fake / Duplicate? Citizen points penalty will apply.')) {
      updateStatus(id, 'Rejected / Fake', 'Rejected by moderator after inspect review.', undefined);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
          Global Complaint Directory
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Moderate complaints, review media attachments, inspect peer verification tallies, and oversee departments.
        </p>
      </div>

      {/* Filter toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search reference ID, title, address, or reporter name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs pl-9 pr-3 py-2 border border-slate-300 bg-slate-50/50 hover:bg-slate-50 focus:bg-white rounded-lg focus:ring-1 focus:ring-[#09A1A1] focus:outline-none transition"
            />
          </div>

          <div className="flex flex-wrap gap-2.5">
            {/* Status select */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs border border-slate-300 rounded-lg p-2 px-3 bg-slate-50 focus:bg-white focus:outline-none font-semibold cursor-pointer text-slate-600"
            >
              <option value="all">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Assigned to Department">Assigned</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected / Fake">Fake/Rejected</option>
            </select>

            {/* Category select */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-xs border border-slate-300 rounded-lg p-2 px-3 bg-slate-50 focus:bg-white focus:outline-none font-semibold cursor-pointer text-slate-600"
            >
              <option value="all">All Categories</option>
              <option value="Road Damage">Road Damage</option>
              <option value="Garbage / Waste Management">Garbage</option>
              <option value="Water Leakage">Water Leakage</option>
              <option value="Sewage / Drainage">Sewage/Drainage</option>
              <option value="Streetlight / Electricity">Streetlight</option>
              <option value="Public Safety">Public Safety</option>
            </select>

            {/* Priority select */}
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="text-xs border border-slate-300 rounded-lg p-2 px-3 bg-slate-50 focus:bg-white focus:outline-none font-semibold cursor-pointer text-slate-600"
            >
              <option value="all">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Emergency">Emergency</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid Results Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">Complaint ID</th>
                <th className="p-4">Issue Details</th>
                <th className="p-4">Category / Dept</th>
                <th className="p-4">Auditing stats</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">
                    <AlertCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    No registered complaints match the current filters.
                  </td>
                </tr>
              ) : (
                filtered.map(comp => {
                  const totalVotes = comp.upvotes + comp.downvotes;
                  const confidence = totalVotes > 0 ? Math.round((comp.upvotes / totalVotes) * 100) : 0;

                  return (
                    <tr key={comp.id} className="hover:bg-slate-50/50 transition">
                      {/* ID */}
                      <td className="p-4 font-mono font-bold text-slate-800 uppercase">
                        {comp.id}
                      </td>

                      {/* Issue details */}
                      <td className="p-4 space-y-1 max-w-[280px]">
                        <h4 className="font-extrabold text-slate-800 truncate">{comp.title}</h4>
                        <p className="text-slate-400 truncate text-[11px]">{comp.location}</p>
                        <div className="flex gap-1.5 pt-0.5">
                          <StatusBadge status={comp.status} />
                          {comp.priority !== 'Unassigned' && (
                            <PriorityBadge priority={comp.priority} />
                          )}
                        </div>
                      </td>

                      {/* Category & Dept */}
                      <td className="p-4 space-y-1">
                        <span className="font-semibold text-slate-700 block">
                          {comp.category === 'Pending Admin Review' ? 'Awaiting Review' : comp.category}
                        </span>
                        <span className="text-[10px] text-slate-400 block font-mono">
                          Dept: {comp.department === 'Not Assigned' ? 'Not Dispatched' : comp.department.replace(' Department', '')}
                        </span>
                      </td>

                      {/* Auditing Stats */}
                      <td className="p-4 space-y-1 font-semibold text-slate-600">
                        <span className="block text-[11px]">👍 {comp.upvotes} Upvotes</span>
                        <span className="text-[10px] text-slate-400 block">
                          Confidence: {confidence}% ({totalVotes} verifiers)
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-2.5">
                          <Link
                            to={`/user/complaint/${comp.id}`}
                            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-slate-900 transition flex items-center gap-1 font-bold"
                            title="Inspect details"
                          >
                            <Eye className="w-4 h-4" /> <span>Inspect</span>
                          </Link>
                          {comp.status === 'Submitted' && (
                            <Link
                              to="/admin/categorization"
                              className="bg-[#E9FFFF] hover:bg-[#d4fafa] text-[#09A1A1] p-1.5 px-3 rounded-lg text-[10px] font-bold uppercase transition"
                            >
                              Dispatch
                            </Link>
                          )}
                          {comp.status !== 'Rejected / Fake' && comp.status !== 'Resolved' && (
                            <button
                              onClick={() => handleReject(comp.id)}
                              className="p-1.5 hover:bg-rose-50 rounded-lg text-rose-500 hover:text-rose-700 transition"
                              title="Flag as Fake"
                            >
                              <Trash className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
