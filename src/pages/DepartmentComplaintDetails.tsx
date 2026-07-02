import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { UploadBox } from '../components/UploadBox';
import { Timeline } from '../components/Timeline';
import { EmptyState } from '../components/FeedbackComponents';
import { Hammer, CheckCircle, ArrowLeft, Send, MapPin, Calendar, Info } from 'lucide-react';

export const DepartmentComplaintDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { complaints, updateStatus } = useComplaints();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  // Find the active complaint
  const complaint = useMemo(() => {
    return complaints.find(c => c.id === id);
  }, [complaints, id]);

  // Form states
  const [resolutionNote, setResolutionNote] = useState('');
  const [proofMedia, setProofMedia] = useState<string | null>(null);
  const [proofType, setProofType] = useState<'image' | 'video' | null>(null);
  const [loading, setLoading] = useState(false);

  const handleMediaSelect = (data: string, type: 'image' | 'video') => {
    setProofMedia(data);
    setProofType(type);
  };

  const handleClearMedia = () => {
    setProofMedia(null);
    setProofType(null);
  };

  const handleStartWork = () => {
    setLoading(true);
    setTimeout(() => {
      updateStatus(
        complaint!.id,
        'In Progress',
        'Field crew dispatched to site. Inspection and setup commenced.',
        undefined
      );
      setLoading(false);
    }, 1000);
  };

  const handleResolve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resolutionNote.trim() || !proofMedia) {
      alert('Please provide a resolution note and upload resolution proof image.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      updateStatus(
        complaint!.id,
        'Resolved',
        resolutionNote.trim(),
        proofMedia
      );
      setLoading(false);
      navigate('/department/dashboard');
    }, 1200);
  };

  if (!complaint) {
    return (
      <EmptyState
        title="Job Not Found"
        description="The assigned work order could not be loaded or has been re-assigned."
        actionButton={
          <Link
            to="/department/dashboard"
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
      {/* Back button */}
      <div>
        <Link
          to="/department/dashboard"
          className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 text-xs font-bold transition mb-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <div className="flex flex-col md:flex-row md:items-center gap-3 justify-between">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
            Work Order: {complaint.id}
          </h1>
          <div className="flex items-center gap-2">
            <StatusBadge status={complaint.status} />
            <PriorityBadge priority={complaint.priority} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Complaint descriptions, reporter photos, and resolution actions */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Reporter details */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-100 pb-2">Reporter Attachment</h3>
            {complaint.media && (
              <div className="w-full h-64 border rounded-xl overflow-hidden bg-slate-50">
                <img
                  src={complaint.media}
                  alt={complaint.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}
            <div className="space-y-2 text-xs">
              <h4 className="font-black text-sm text-slate-800">{complaint.title}</h4>
              <p className="text-slate-600 leading-relaxed italic">" {complaint.description} "</p>
              
              <div className="flex items-center gap-1.5 text-slate-400 font-semibold pt-2 border-t border-slate-50">
                <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <span>{complaint.location}</span>
              </div>
            </div>
          </div>

          {/* Action form */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-100 pb-2">Operational Action Control</h3>

            {complaint.status === 'Assigned to Department' && (
              <div className="space-y-4">
                <p className="text-xs text-slate-500 leading-relaxed">
                  You have been assigned this ticket. Click the button below to mark the work order as **"In Progress"** and notify the citizen that a repair crew is dispatched on-site.
                </p>
                <button
                  onClick={handleStartWork}
                  disabled={loading}
                  className="w-full bg-[#F6C992] hover:bg-amber-600 text-white font-extrabold text-xs uppercase py-3.5 rounded-xl transition shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Hammer className="w-4 h-4" />
                  <span>{loading ? 'Dispatched crews...' : 'Commence Work & Dispatch Crew'}</span>
                </button>
              </div>
            )}

            {complaint.status === 'In Progress' && (
              <form onSubmit={handleResolve} className="space-y-5">
                <div className="p-3.5 bg-[#E9FFFF] border border-[#d4fafa] rounded-xl text-[#042F2F] text-xs flex gap-2.5 leading-relaxed">
                  <Info className="w-4.5 h-4.5 text-[#09A1A1] flex-shrink-0 mt-0.5" />
                  <span>
                    Provide an after-repair resolution photograph and describe the work done to close the ticket. Upon resolution, the reporter will receive **+30 Credits** as a reward.
                  </span>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider">Resolution Summary Description</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="e.g. Cleared all 3 tons of garbage pile from the market corner and disinfected with bleaching powder."
                    value={resolutionNote}
                    onChange={(e) => setResolutionNote(e.target.value)}
                    className="w-full text-xs border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-[#09A1A1]"
                  ></textarea>
                </div>

                {/* Upload box */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider">After-Repair Image Proof</label>
                  <UploadBox
                    onFileSelect={handleMediaSelect}
                    selectedPreview={proofMedia}
                    selectedType={proofType}
                    onClear={handleClearMedia}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase py-3.5 rounded-xl shadow-md shadow-emerald-600/10 transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{loading ? 'Completing Job...' : 'Resolve & Close Work Order'}</span>
                </button>
              </form>
            )}

            {complaint.status === 'Resolved' && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex gap-2.5 items-start">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="text-xs font-semibold leading-relaxed space-y-1">
                  <p className="font-extrabold uppercase">Work Order Resolved & Closed</p>
                  <p>Our field crew has successfully closed this job. The citizen reporter has been credited, and the status remains archived.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Timeline & GIS metadata */}
        <div className="space-y-6">
          {/* Spatial details */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-100 pb-2">Coordinate Pinpoint</h3>
            <div className="space-y-2 text-xs text-slate-500">
              <div className="flex justify-between border-b pb-1.5">
                <span>Address</span>
                <span className="font-bold text-slate-700 truncate max-w-[150px]">{complaint.location}</span>
              </div>
              <div className="flex justify-between border-b pb-1.5">
                <span>Latitude</span>
                <span className="font-mono font-bold text-slate-700">{complaint.latitude}</span>
              </div>
              <div className="flex justify-between">
                <span>Longitude</span>
                <span className="font-mono font-bold text-slate-700">{complaint.longitude}</span>
              </div>
            </div>
          </div>

          {/* Audit trail */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm border-b border-slate-100 pb-2">Audit History</h3>
            <div className="pl-1 pt-1">
              <Timeline events={complaint.timeline} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
