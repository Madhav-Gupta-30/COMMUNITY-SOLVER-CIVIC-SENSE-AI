import React from 'react';
import { Award, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface TrustScoreBarProps {
  score: number;
}

export const TrustScoreBar: React.FC<TrustScoreBarProps> = ({ score }) => {
  let color = 'bg-emerald-500';
  let text = 'Exemplary Citizen';
  let Icon = CheckCircle2;
  let textColor = 'text-emerald-700';
  let bgColor = 'bg-emerald-50';
  let borderColor = 'border-emerald-100';

  if (score <= 35) {
    color = 'bg-rose-500';
    text = 'Probationary State';
    Icon = ShieldAlert;
    textColor = 'text-rose-700';
    bgColor = 'bg-rose-50';
    borderColor = 'border-rose-100';
  } else if (score <= 70) {
    color = 'bg-[#F6C992]';
    text = 'Regular Contributor';
    Icon = Award;
    textColor = 'text-amber-700';
    bgColor = 'bg-amber-50';
    borderColor = 'border-amber-100';
  }

  return (
    <div className={`border rounded-xl p-4 ${bgColor} ${borderColor}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon className={`w-4 h-4 ${textColor}`} />
          <span className={`text-xs font-bold uppercase tracking-wider ${textColor}`}>{text}</span>
        </div>
        <span className="text-sm font-extrabold text-slate-800">{score} / 100</span>
      </div>

      {/* Progress Track */}
      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
        <div 
          className={`h-full ${color} rounded-full transition-all duration-500`}
          style={{ width: `${score}%` }}
        ></div>
      </div>

      <p className="text-[11px] text-slate-500 mt-2">
        {score <= 35 
          ? 'Warning: Submit accurate complaints and verified answers to restore your profile reputation.'
          : score <= 70
          ? 'Maintain accurate reporting to unlock exclusive municipal rewards and priority routing.'
          : 'Outstanding! Your reports are prioritized for rapid resolution with higher assigned weights.'}
      </p>
    </div>
  );
};
