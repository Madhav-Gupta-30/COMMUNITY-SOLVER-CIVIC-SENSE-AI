import React from 'react';
import { AlertCircle, FileSearch } from 'lucide-react';

export const LoadingSpinner: React.FC<{ message?: string }> = ({ message = 'Loading details...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <div className="w-10 h-10 border-4 border-[#09A1A1] border-t-transparent rounded-full animate-spin"></div>
      <p className="text-sm font-semibold text-slate-500 mt-3 animate-pulse">{message}</p>
    </div>
  );
};

interface EmptyStateProps {
  title: string;
  description: string;
  actionButton?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ title, description, actionButton }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-8 py-12 text-center shadow-xs flex flex-col items-center justify-center">
      <div className="p-4 bg-slate-50 text-slate-400 rounded-full mb-3.5 border border-slate-100">
        <FileSearch className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-1">{title}</h3>
      <p className="text-sm text-slate-400 max-w-sm mx-auto mb-5 leading-relaxed">{description}</p>
      {actionButton && <div className="mt-1">{actionButton}</div>}
    </div>
  );
};
