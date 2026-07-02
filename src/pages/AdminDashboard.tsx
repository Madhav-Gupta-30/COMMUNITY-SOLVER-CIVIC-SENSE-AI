import React, { useState } from 'react';
import { useComplaints } from '../context/ComplaintContext';
import { Complaint } from '../types';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { 
  Building, ShieldAlert, CheckCircle2, AlertOctagon, 
  Settings, Clock, ChevronRight, User, AlertCircle, FileSpreadsheet
} from 'lucide-react';

const COLORS = ['#10b981', '#059669', '#f59e0b', '#ef4444', '#06b6d4'];

const AdminDashboard: React.FC = () => {
  const { complaints, departments, assignDepartment, updateStatus } = useComplaints();
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'assigned'>('pending');
  
  // Selected complaint for actioning
  const [selectedActionId, setSelectedActionId] = useState<string | null>(null);
  const [assignedDept, setAssignedDept] = useState('');
  const [overridePriority, setOverridePriority] = useState<Complaint['priority']>('medium');
  const [overrideCategory, setOverrideCategory] = useState('');
  const [progressText, setProgressText] = useState('');

  // Calculate metrics
  const totalIssues = complaints.length;
  const pendingCount = complaints.filter(c => c.status === 'Pending Review').length;
  const assignedCount = complaints.filter(c => c.status === 'Assigned to Department' || c.status === 'In Progress').length;
  const resolvedCount = complaints.filter(c => c.status === 'Resolved').length;

  // Prepare chart data (Issue by Category)
  const categoryCounts = complaints.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(categoryCounts).map(([name, value]) => ({
    name,
    value
  }));

  const handleRouteAndAssign = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    if (!assignedDept) return;
    
    const complaint = complaints.find(c => c.id === id);
    if (!complaint) return;

    assignDepartment(id, assignedDept, overridePriority, overrideCategory || complaint.category);
    setSelectedActionId(null);
    setAssignedDept('');
  };

  const handleResolve = (id: string) => {
    updateStatus(id, 'Resolved', progressText || 'Issue resolved successfully by municipal road crew.');
    setSelectedActionId(null);
    setProgressText('');
  };

  const handleSetInProgress = (id: string) => {
    updateStatus(id, 'In Progress', progressText || 'Crew dispatched and actively working on resolving the issue.');
    setSelectedActionId(null);
    setProgressText('');
  };

  const activeComplaints = complaints.filter(c => {
    if (activeTab === 'pending') return c.status === 'Pending Review';
    if (activeTab === 'assigned') return c.status === 'Assigned to Department' || c.status === 'In Progress';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 flex items-center gap-2">
            <Building className="w-6 h-6 text-emerald-600" />
            Municipal Officer Command Center
          </h1>
          <p className="text-xs text-slate-400">
            Route, monitor, audit, and resolve city-wide civic issues across Indian municipalities.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Total Reports</span>
            <span className="text-2xl font-bold text-slate-800">{totalIssues}</span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Pending Review</span>
            <span className="text-2xl font-bold text-rose-600">{pendingCount}</span>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Active / Dispatched</span>
            <span className="text-2xl font-bold text-blue-600">{assignedCount}</span>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Resolved Issues</span>
            <span className="text-2xl font-bold text-emerald-600">{resolvedCount}</span>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Stats and Queue Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {/* Stats Column */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 space-y-6">
          <span className="font-bold text-slate-800 text-sm uppercase tracking-wider block">
            Issues by Category
          </span>
          
          {chartData.length > 0 ? (
            <div className="h-64 flex flex-col items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} iconSize={10} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-sm">
              No categories reported yet.
            </div>
          )}

          {/* Department Directory */}
          <div className="border-t border-slate-100 pt-5">
            <span className="font-bold text-slate-800 text-sm uppercase tracking-wider block mb-3">
              Department Leads Contact
            </span>
            <div className="space-y-3">
              {departments.map(dept => (
                <div key={dept.id} className="text-xs flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <div>
                    <strong className="text-slate-700 block font-semibold">{dept.name}</strong>
                    <span className="text-slate-400 text-[10px]">Head: {dept.head}</span>
                  </div>
                  <span className="text-emerald-600 font-bold font-mono">{dept.contact}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Audit Queue Column */}
        <div className="xl:col-span-2 space-y-4">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
            <button
              onClick={() => { setActiveTab('pending'); setSelectedActionId(null); }}
              className={`px-4 py-2 text-xs font-bold uppercase rounded-lg transition-all cursor-pointer ${
                activeTab === 'pending'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              Pending Review ({pendingCount})
            </button>
            <button
              onClick={() => { setActiveTab('assigned'); setSelectedActionId(null); }}
              className={`px-4 py-2 text-xs font-bold uppercase rounded-lg transition-all cursor-pointer ${
                activeTab === 'assigned'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              Assigned & Active ({assignedCount})
            </button>
            <button
              onClick={() => { setActiveTab('all'); setSelectedActionId(null); }}
              className={`px-4 py-2 text-xs font-bold uppercase rounded-lg transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              All Incidents ({totalIssues})
            </button>
          </div>

          {/* Incidents Queue */}
          <div className="space-y-4">
            {activeComplaints.map(c => {
              const isActioning = selectedActionId === c.id;
              
              return (
                <div key={c.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="p-5 flex flex-col md:flex-row gap-5">
                    
                    {/* Visual Media Thumbnail (Image or Video) */}
                    {c.imageUrl && (
                      <div className="w-full md:w-32 h-24 rounded-lg overflow-hidden border border-slate-100 shrink-0 bg-slate-50 flex items-center justify-center">
                        {c.imageUrl.startsWith('data:video/') || c.imageUrl.endsWith('.mp4') || c.imageUrl.endsWith('.webm') ? (
                          <video 
                            src={c.imageUrl} 
                            className="w-full h-full object-cover" 
                            muted 
                            loop 
                            autoPlay 
                            playsInline 
                          />
                        ) : (
                          <img
                            src={c.imageUrl}
                            alt="Proof"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                    )}

                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                          {c.category}
                        </span>
                        
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                            c.priority === 'critical' ? 'bg-red-50 text-red-600' :
                            c.priority === 'high' ? 'bg-amber-50 text-amber-600' :
                            'bg-slate-50 text-slate-600'
                          }`}>
                            {c.priority} priority
                          </span>
                          <span className="text-slate-400">•</span>
                          <span className="font-bold text-emerald-600">{c.status}</span>
                        </div>
                      </div>

                      <h3 className="font-bold text-slate-800 text-sm leading-snug">{c.title}</h3>
                      <p className="text-xs text-slate-500 line-clamp-2">{c.description}</p>
                      
                      <div className="flex justify-between items-center text-[10px] text-slate-400 pt-1 border-t border-slate-50">
                        <span className="truncate max-w-[200px]">📍 {c.location.address}</span>
                        <span>Upvotes: {c.upvotes} • Verifications: {Object.keys(c.verifiedUsers).length}</span>
                      </div>
                    </div>

                    {/* Quick action button */}
                    <div className="shrink-0 flex items-center justify-end">
                      <button
                        onClick={() => {
                          setSelectedActionId(isActioning ? null : c.id);
                          setAssignedDept(c.department || '');
                          setOverridePriority(c.priority);
                          setOverrideCategory(c.category);
                        }}
                        className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1 transition-all cursor-pointer"
                      >
                        <span>Manage Incident</span>
                        <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActioning ? 'rotate-90' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Actions Drawer Panel */}
                  {isActioning && (
                    <div className="bg-slate-50 border-t border-slate-100 p-5 space-y-4 animate-[slideDown_0.2s_ease-out]">
                      <span className="text-xs font-bold text-slate-700 block uppercase tracking-wider">
                        Update and Assign Incident
                      </span>

                      {/* Assignment and Routing Form */}
                      <form onSubmit={(e) => handleRouteAndAssign(e, c.id)} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end bg-white p-4 rounded-xl border border-slate-100">
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 block mb-1">Assign Department</label>
                          <select
                            value={assignedDept}
                            onChange={(e) => setAssignedDept(e.target.value)}
                            required
                            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-slate-700 outline-none"
                          >
                            <option value="">-- Choose Dept --</option>
                            {departments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 block mb-1">Incident Category</label>
                          <input
                            type="text"
                            value={overrideCategory}
                            onChange={(e) => setOverrideCategory(e.target.value)}
                            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-slate-700 outline-none font-medium"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-bold text-slate-400 block mb-1">Severity Rating</label>
                          <select
                            value={overridePriority}
                            onChange={(e) => setOverridePriority(e.target.value as any)}
                            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-2 text-slate-700 outline-none"
                          >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="critical">Critical</option>
                          </select>
                        </div>

                        <div className="md:col-span-3 flex justify-end">
                          <button
                            type="submit"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all cursor-pointer"
                          >
                            Assign and Route Incident
                          </button>
                        </div>
                      </form>

                      {/* Log progress or resolve */}
                      <div className="bg-white p-4 rounded-xl border border-slate-100 space-y-3">
                        <label className="text-[10px] font-bold text-slate-400 block">Dispatch Crews & Log Resolution</label>
                        <textarea
                          placeholder="Type notes for citizens (e.g. 'Crew is patching the asphalt' or 'Garbage has been cleared and area sanitized')..."
                          value={progressText}
                          onChange={(e) => setProgressText(e.target.value)}
                          rows={2}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-700 outline-none resize-none font-medium"
                        />
                        <div className="flex flex-wrap gap-2 justify-end">
                          <button
                            type="button"
                            onClick={() => handleSetInProgress(c.id)}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all cursor-pointer"
                          >
                            Dispatch Crew (In Progress)
                          </button>
                          <button
                            type="button"
                            onClick={() => handleResolve(c.id)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all cursor-pointer"
                          >
                            Resolve & Close Complaint
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {activeComplaints.length === 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center text-slate-400 text-sm font-semibold">
                No active complaints in this tab queue. Excellent job!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
