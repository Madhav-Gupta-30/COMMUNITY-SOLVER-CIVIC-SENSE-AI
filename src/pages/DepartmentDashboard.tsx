import React, { useMemo } from 'react';
import { useComplaints } from '../context/ComplaintContext';
import { useAuth } from '../context/AuthContext';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { Link } from 'react-router-dom';
import { Building, AlertTriangle, CheckCircle, Clock, Eye, Hammer, ArrowRight } from 'lucide-react';

export const DepartmentDashboard: React.FC = () => {
  const { complaints } = useComplaints();
  const { currentUser } = useAuth();

  // Retrieve the active department name
  const departmentName = useMemo(() => {
    return (
      localStorage.getItem('ch_session_dept_name') ||
      currentUser?.name ||
      'Road Maintenance Department'
    );
  }, [currentUser]);

  // Filter complaints assigned to this department
  const deptComplaints = useMemo(() => {
    return complaints.filter(c => c.department === departmentName);
  }, [complaints, departmentName]);

  // Compute stats
  const pendingCount = deptComplaints.filter(c => c.status === 'Assigned to Department').length;
  const inProgressCount = deptComplaints.filter(c => c.status === 'In Progress').length;
  const resolvedCount = deptComplaints.filter(c => c.status === 'Resolved').length;
  const highPriorityCount = deptComplaints.filter(c => c.priority === 'High' || c.priority === 'Emergency').length;

  return (
    <div className="space-y-6">
      
      {/* Top Welcome Title */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-full blur-xl pointer-events-none"></div>
        <div className="flex items-center gap-3.5">
          <div className="p-3 bg-amber-100 text-amber-700 rounded-xl border border-amber-200 shadow-xs">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] bg-amber-100 text-amber-800 font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">Department Center</span>
            <h1 className="text-xl md:text-2xl font-black text-slate-800 mt-1">{departmentName}</h1>
          </div>
        </div>
        <div className="text-right text-xs font-mono text-slate-400 font-bold bg-slate-50 p-2 border rounded-lg">
          City Field Operations
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Assigned (New)"
          value={pendingCount}
          icon={AlertTriangle}
          description="Awaiting dispatch crew"
          iconBgColor="bg-blue-50"
          iconTextColor="text-blue-600"
        />
        <StatCard
          title="In Progress"
          value={inProgressCount}
          icon={Hammer}
          description="Active repair crews"
          iconBgColor="bg-amber-50"
          iconTextColor="text-[#C97A1A]"
        />
        <StatCard
          title="Solved & Closed"
          value={resolvedCount}
          icon={CheckCircle}
          description="With image proofs"
          iconBgColor="bg-emerald-50"
          iconTextColor="text-emerald-600"
        />
        <StatCard
          title="Critical Alerts"
          value={highPriorityCount}
          icon={Clock}
          description="Urgent high/emergency"
          iconBgColor="bg-rose-50"
          iconTextColor="text-rose-600"
        />
      </div>

      {/* Active Work Orders Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div>
          <h3 className="font-extrabold text-slate-800 text-sm">Active Job Work-Orders</h3>
          <p className="text-xs text-slate-400 mt-0.5 font-semibold">Field jobs assigned to your technicians</p>
        </div>

        <div className="overflow-x-auto border border-slate-100 rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-150 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">Reference ID</th>
                <th className="p-4">Incident details</th>
                <th className="p-4">Priority Rank</th>
                <th className="p-4">Current Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600 font-medium">
              {deptComplaints.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">
                    No work orders assigned to your department yet. Excellent standing!
                  </td>
                </tr>
              ) : (
                deptComplaints.map(comp => (
                  <tr key={comp.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 font-mono font-bold text-slate-800 uppercase">{comp.id}</td>
                    <td className="p-4 max-w-[320px]">
                      <h4 className="font-extrabold text-slate-800 truncate">{comp.title}</h4>
                      <p className="text-slate-400 truncate text-[11px]">{comp.location}</p>
                    </td>
                    <td className="p-4">
                      <PriorityBadge priority={comp.priority} />
                    </td>
                    <td className="p-4">
                      <StatusBadge status={comp.status} />
                    </td>
                    <td className="p-4 text-center">
                      <Link
                        to={`/department/complaint/${comp.id}`}
                        className="bg-[#09A1A1] hover:bg-[#078888] text-white font-extrabold text-[10px] uppercase px-3 py-1.5 rounded-lg shadow-xs transition"
                      >
                        Inspect & Update
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
