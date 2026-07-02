import React from 'react';
import { TimelineEvent } from '../types';
import { FileText, Eye, CheckCircle, HelpCircle, AlertTriangle, Hammer, XOctagon } from 'lucide-react';

interface TimelineProps {
  events: TimelineEvent[];
}

export const Timeline: React.FC<TimelineProps> = ({ events }) => {
  const getEventIcon = (status: string) => {
    switch (status) {
      case 'Submitted':
        return <FileText className="w-4 h-4 text-slate-600" />;
      case 'Under Admin Review':
        return <Eye className="w-4 h-4 text-[#C97A1A]" />;
      case 'Categorized':
        return <HelpCircle className="w-4 h-4 text-purple-600" />;
      case 'Assigned to Department':
        return <AlertTriangle className="w-4 h-4 text-blue-600" />;
      case 'In Progress':
        return <Hammer className="w-4 h-4 text-orange-600" />;
      case 'Resolved':
        return <CheckCircle className="w-4 h-4 text-emerald-600" />;
      case 'Rejected / Fake':
        return <XOctagon className="w-4 h-4 text-rose-600" />;
      default:
        return <FileText className="w-4 h-4 text-slate-600" />;
    }
  };

  const getIconBg = (status: string) => {
    switch (status) {
      case 'Submitted':
        return 'bg-slate-100 ring-4 ring-white';
      case 'Under Admin Review':
        return 'bg-amber-100 ring-4 ring-white';
      case 'Categorized':
        return 'bg-purple-100 ring-4 ring-white';
      case 'Assigned to Department':
        return 'bg-blue-100 ring-4 ring-white';
      case 'In Progress':
        return 'bg-orange-100 ring-4 ring-white';
      case 'Resolved':
        return 'bg-emerald-100 ring-4 ring-white';
      case 'Rejected / Fake':
        return 'bg-rose-100 ring-4 ring-white';
      default:
        return 'bg-slate-100 ring-4 ring-white';
    }
  };

  return (
    <div className="flow-root">
      <ul className="-mb-8">
        {events.map((event, idx) => (
          <li key={idx}>
            <div className="relative pb-8">
              {idx !== events.length - 1 ? (
                <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-200" aria-hidden="true" />
              ) : null}
              <div className="relative flex space-x-3">
                <div>
                  <span className={`h-8 w-8 rounded-full flex items-center justify-center ${getIconBg(event.status)}`}>
                    {getEventIcon(event.status)}
                  </span>
                </div>
                <div className="flex-1 min-w-0 pt-1.5 flex justify-between space-x-4">
                  <div>
                    <p className="text-sm font-bold text-slate-800">{event.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{event.description}</p>
                    <p className="text-[10px] text-slate-400 mt-1">
                      Updated by: <span className="font-semibold text-slate-600">{event.updatedBy}</span>
                    </p>
                  </div>
                  <div className="text-right text-xs whitespace-nowrap text-slate-400 font-mono">
                    {new Date(event.updatedAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
