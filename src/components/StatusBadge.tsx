import React from 'react';

interface StatusBadgeProps {
  status: 'Submitted' | 'Under Admin Review' | 'Categorized' | 'Assigned to Department' | 'In Progress' | 'Resolved' | 'Rejected / Fake';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  let styles = '';
  switch (status) {
    case 'Submitted':
      styles = 'bg-slate-100 text-slate-800 border-slate-200';
      break;
    case 'Under Admin Review':
      styles = 'bg-yellow-50 text-yellow-800 border-yellow-200';
      break;
    case 'Categorized':
      styles = 'bg-purple-50 text-purple-800 border-purple-200';
      break;
    case 'Assigned to Department':
      styles = 'bg-blue-50 text-blue-800 border-blue-200';
      break;
    case 'In Progress':
      styles = 'bg-amber-100 text-amber-900 border-amber-300 animate-pulse';
      break;
    case 'Resolved':
      styles = 'bg-emerald-100 text-emerald-900 border-emerald-300';
      break;
    case 'Rejected / Fake':
      styles = 'bg-rose-100 text-rose-900 border-rose-300';
      break;
    default:
      styles = 'bg-slate-100 text-slate-800 border-slate-200';
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${styles}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
        status === 'Resolved' ? 'bg-emerald-500' : 
        status === 'In Progress' ? 'bg-[#F6C992]' : 
        status === 'Rejected / Fake' ? 'bg-rose-500' : 'bg-slate-400'
      }`}></span>
      {status}
    </span>
  );
};
