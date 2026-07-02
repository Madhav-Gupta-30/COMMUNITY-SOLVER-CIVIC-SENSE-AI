import React from 'react';

interface PriorityBadgeProps {
  priority: 'Low' | 'Medium' | 'High' | 'Emergency' | 'Unassigned';
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  let styles = '';
  switch (priority) {
    case 'Low':
      styles = 'bg-slate-50 text-slate-700 border-slate-200';
      break;
    case 'Medium':
      styles = 'bg-yellow-50 text-yellow-800 border-yellow-200';
      break;
    case 'High':
      styles = 'bg-orange-100 text-orange-900 border-orange-300';
      break;
    case 'Emergency':
      styles = 'bg-red-100 text-red-950 border-red-300 font-bold tracking-wide animate-pulse';
      break;
    default:
      styles = 'bg-slate-50 text-slate-400 border-slate-100';
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold border ${styles}`}>
      {priority === 'Emergency' && (
        <span className="flex h-2 w-2 mr-1.5 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
        </span>
      )}
      {priority}
    </span>
  );
};
