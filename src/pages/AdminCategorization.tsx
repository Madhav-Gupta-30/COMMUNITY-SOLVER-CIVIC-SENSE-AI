import React, { useState, useMemo } from 'react';
import { useComplaints } from '../context/ComplaintContext';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { CheckCircle, AlertCircle, Info, Send, Calendar, MapPin } from 'lucide-react';

export const AdminCategorization: React.FC = () => {
  const { complaints, categorizeAndAssign, updateStatus } = useComplaints();

  // Filter complaints that need categorization
  const triageQueue = useMemo(() => {
    return complaints.filter(
      c => c.status === 'Submitted' || c.category === 'Pending Admin Review'
    );
  }, [complaints]);

  // Selected issue state
  const [selectedIssueId, setSelectedIssueId] = useState<string>(
    triageQueue[0]?.id || ''
  );

  const activeIssue = useMemo(() => {
    return complaints.find(c => c.id === (selectedIssueId || triageQueue[0]?.id));
  }, [complaints, selectedIssueId, triageQueue]);

  // Form states
  const [category, setCategory] = useState<any>('Road Damage');
  const [priority, setPriority] = useState<any>('Medium');
  const [department, setDepartment] = useState('Road Maintenance Department');
  const [adminNote, setAdminNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeIssue) return;

    setLoading(true);
    setTimeout(() => {
      categorizeAndAssign(activeIssue.id, category, priority, department, adminNote);
      setSuccessMsg(`Successfully categorized and dispatched Work Order for issue reference ${activeIssue.id}!`);
      setAdminNote('');
      
      // Auto-select next item in queue
      const nextItem = triageQueue.find(item => item.id !== activeIssue.id);
      setSelectedIssueId(nextItem?.id || '');
      
      setLoading(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }, 1200);
  };

  const handleFlagAsFake = () => {
    if (!activeIssue) return;
    if (window.confirm('Are you sure you want to flag this issue as Fake? A points penalty will be applied to the reporter.')) {
      updateStatus(activeIssue.id, 'Rejected / Fake', 'Moderator inspected and flagged as duplicate, false or malicious spam.', undefined);
      
      const nextItem = triageQueue.find(item => item.id !== activeIssue.id);
      setSelectedIssueId(nextItem?.id || '');
    }
  };

  // Helper dictionary to auto-recommend department based on category
  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    switch (cat) {
      case 'Road Damage':
      case 'Pothole':
        setDepartment('Road Maintenance Department');
        break;
      case 'Garbage / Waste Management':
        setDepartment('Sanitation Department');
        break;
      case 'Water Leakage':
        setDepartment('Water Department');
        break;
      case 'Streetlight / Electricity':
        setDepartment('Electricity Department');
        break;
      case 'Sewage / Drainage':
        setDepartment('Drainage Department');
        break;
      default:
        setDepartment('Public Works Department');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900">
          Civic Intelligence & Dispatch Center
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Triage new complaints reported by citizens. Convert natural language descriptions into active work orders.
        </p>
      </div>

      {successMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-center gap-2.5 animate-fadeIn text-xs font-bold shadow-xs">
          <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {triageQueue.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm max-w-xl mx-auto">
          <div className="w-16 h-16 bg-[#E9FFFF] text-[#09A1A1] rounded-full flex items-center justify-center mx-auto mb-4 border">
            ✓
          </div>
          <h2 className="text-xl font-bold text-slate-800">Triage Queue Cleared!</h2>
          <p className="text-slate-400 text-xs mt-1 leading-relaxed">
            There are currently no new complaints reported that require administrative categorization. Excellent job keeping the queue updated!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[640px]">
          
          {/* Left Column: Triage Queue List */}
          <div className="border border-slate-200 bg-slate-50 rounded-2xl overflow-hidden shadow-sm flex flex-col h-full">
            <div className="p-4 bg-white border-b border-slate-200 flex items-center justify-between">
              <h3 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider">Awaiting Triage ({triageQueue.length})</h3>
              <span className="text-[10px] bg-yellow-50 text-yellow-800 font-bold px-2 py-0.5 rounded-md border border-yellow-100">Pending Review</span>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
              {triageQueue.map(item => {
                const totalVotes = item.upvotes + item.downvotes;
                const confidence = totalVotes > 0 ? Math.round((item.upvotes / totalVotes) * 100) : 0;
                const isSelected = activeIssue?.id === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedIssueId(item.id);
                      setSuccessMsg('');
                    }}
                    className={`w-full text-left p-4 flex items-start gap-3 transition ${
                      isSelected ? 'bg-white border-l-4 border-[#09A1A1] shadow-sm' : 'hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                        <span className="text-[9px] bg-slate-100 text-slate-500 font-mono font-bold px-1 rounded uppercase">{item.id}</span>
                        <StatusBadge status={item.status} />
                      </div>
                      <h4 className="font-bold text-xs text-slate-800 truncate">{item.title}</h4>
                      <p className="text-[10px] text-slate-400 mt-1 truncate">{item.location}</p>
                      
                      <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-400 font-semibold">
                        <span>👍 {item.upvotes} Votes</span>
                        <span>•</span>
                        <span>Confidence: {confidence}%</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 2 Columns: Categorization and Dispatch Form */}
          {activeIssue && (
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between h-full overflow-y-auto space-y-6">
              
              {/* Header metadata */}
              <div>
                <div className="flex items-center justify-between border-b border-slate-150 pb-3 flex-wrap gap-2">
                  <div>
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-mono font-bold uppercase">{activeIssue.id}</span>
                    <h3 className="font-extrabold text-slate-800 mt-1">{activeIssue.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleFlagAsFake}
                    className="border border-rose-200 hover:bg-rose-50 text-rose-600 font-bold text-xs px-3 py-1.5 rounded-lg transition cursor-pointer"
                  >
                    Flag as Fake / Spam
                  </button>
                </div>

                {/* Subdetails layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Report Details</p>
                    <p className="font-medium text-slate-700 leading-relaxed italic">" {activeIssue.description} "</p>
                  </div>
                  <div className="space-y-2 border-t md:border-t-0 md:border-l border-slate-200 pt-2.5 md:pt-0 md:pl-4">
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Report Attributes</p>
                    <p className="flex items-center gap-1 font-semibold text-slate-600"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {activeIssue.location}</p>
                    <p className="flex items-center gap-1 font-semibold text-slate-600"><Calendar className="w-3.5 h-3.5 text-slate-400" /> {new Date(activeIssue.submittedAt).toLocaleDateString()}</p>
                    <p className="font-semibold text-slate-600">Reporter: {activeIssue.submittedByName}</p>
                  </div>
                </div>

                {/* Image preview (if attached) */}
                {activeIssue.media && (
                  <div className="mt-4 border border-slate-150 rounded-xl overflow-hidden h-36">
                    <img
                      src={activeIssue.media}
                      alt="Triage media"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>

              {/* Form elements */}
              <form onSubmit={handleDispatch} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  
                  {/* Category Selection */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wide">Issue Category</label>
                    <select
                      value={category}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="w-full text-xs border border-slate-300 rounded-lg p-2 bg-slate-50/50 focus:bg-white focus:outline-none cursor-pointer font-bold"
                    >
                      <option value="Road Damage">Road Damage</option>
                      <option value="Pothole">Pothole</option>
                      <option value="Garbage / Waste Management">Garbage / Waste</option>
                      <option value="Water Leakage">Water Leakage</option>
                      <option value="Sewage / Drainage">Sewage / Drainage</option>
                      <option value="Streetlight / Electricity">Streetlight / Electricity</option>
                      <option value="Public Safety">Public Safety</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Priority dispatch */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wide">Work Priority</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as any)}
                      className="w-full text-xs border border-slate-300 rounded-lg p-2 bg-slate-50/50 focus:bg-white focus:outline-none cursor-pointer font-bold text-slate-700"
                    >
                      <option value="Low">Low Priority</option>
                      <option value="Medium">Medium Priority</option>
                      <option value="High">High Priority</option>
                      <option value="Emergency">Emergency Hazard</option>
                    </select>
                  </div>

                  {/* Concerned department */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wide">Action Department</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full text-xs border border-slate-300 rounded-lg p-2 bg-slate-50/50 focus:bg-white focus:outline-none cursor-pointer font-bold text-slate-700"
                    >
                      <option value="Road Maintenance Department">Road Maintenance Dept</option>
                      <option value="Sanitation Department">Sanitation Department</option>
                      <option value="Water Department">Water Department</option>
                      <option value="Electricity Department">Electricity Department</option>
                      <option value="Drainage Department">Drainage Department</option>
                      <option value="Public Works Department">Public Works Dept</option>
                    </select>
                  </div>

                </div>

                {/* Admin Note */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wide">Administrative Note / Directives</label>
                  <input
                    type="text"
                    placeholder="Provide details for the field crew (e.g. Inspect the leaking gate valve near walkway)."
                    value={adminNote}
                    onChange={(e) => setAdminNote(e.target.value)}
                    className="w-full text-xs border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-[#09A1A1] focus:border-[#09A1A1] transition"
                  />
                </div>

                {/* Dispatch Trigger CTA */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#09A1A1] hover:bg-[#078888] text-white font-extrabold text-xs uppercase py-3.5 rounded-xl transition shadow-md shadow-[#09A1A1]/10 cursor-pointer flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Dispatching Work Order...</span>
                    </>
                  ) : (
                    <span>Authorize & Dispatch Work Order</span>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
