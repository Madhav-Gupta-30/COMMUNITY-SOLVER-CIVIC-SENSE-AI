import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  iconBgColor?: string;
  iconTextColor?: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  description,
  iconBgColor = 'bg-indigo-50',
  iconTextColor = 'text-indigo-600',
  trend
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-500 tracking-wide uppercase">{title}</span>
        <div className={`p-2.5 rounded-lg ${iconBgColor} ${iconTextColor}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">{value}</h3>
        
        {/* Trend Indicator or Subdescription */}
        {trend && (
          <div className="flex items-center gap-1.5 mt-2">
            <span className={`text-xs font-bold ${trend.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
              {trend.value}
            </span>
            <span className="text-xs text-slate-400">vs last week</span>
          </div>
        )}
        
        {description && !trend && (
          <p className="text-xs text-slate-400 mt-1.5 font-medium">{description}</p>
        )}
      </div>
    </div>
  );
};
