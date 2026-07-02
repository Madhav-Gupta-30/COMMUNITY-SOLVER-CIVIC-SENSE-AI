import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { 
  ShieldCheck, User, Building, LogIn, Sparkles, Mail, Key, Info, Check, Radio
} from 'lucide-react';

export const Login: React.FC = () => {
  const { login } = useAuth();
  
  // States
  const [selectedRole, setSelectedRole] = useState<'citizen' | 'admin' | 'department'>('citizen');
  const [email, setEmail] = useState('kritijindal03@gmail.com');
  const [name, setName] = useState('Kriti Jindal');
  const [dept, setDept] = useState('Roads & Infrastructure');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Auto-fill values when preset buttons are clicked
  const handleSelectPreset = (role: 'citizen' | 'admin' | 'department') => {
    setSelectedRole(role);
    setError('');
    if (role === 'citizen') {
      setEmail('kritijindal03@gmail.com');
      setName('Kriti Jindal');
    } else if (role === 'admin') {
      setEmail('admin.officer@gov.in');
      setName('Officer Aditya Roy');
    } else {
      setEmail('roads.head@gov.in');
      setName('Vikram Malhotra');
      setDept('Roads & Infrastructure');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) {
      setError('Please fill in both name and email.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      login(email, selectedRole, selectedRole === 'department' ? dept : undefined, name);
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Decorative background shapes */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-3xl opacity-60 pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-amber-50 rounded-full blur-3xl opacity-40 pointer-events-none translate-y-1/2" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="bg-emerald-600 text-white p-3 rounded-2xl shadow-xl shadow-emerald-600/10 mb-3 flex items-center justify-center">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-1.5 justify-center">
            CivicSense AI
            <span className="bg-emerald-50 text-emerald-700 text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider border border-emerald-100">
              India Region
            </span>
          </h1>
          <p className="text-[10px] text-slate-400 font-extrabold tracking-widest uppercase mt-0.5">
            Hyperlocal Redressal Portal
          </p>
        </div>

        {/* Info Box */}
        <div className="bg-emerald-50/70 border border-emerald-100 rounded-2xl p-3.5 mb-6 text-xs text-emerald-800 flex gap-2.5">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold">National Civic Coordination Network:</strong> Use preloaded Indian municipal credentials or sign in with your email to access community dashboards.
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 rounded-3xl border border-slate-100 sm:px-10">
          
          {/* Persona selector tabs */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 text-center">
              Choose Portal Mode
            </label>
            <div className="grid grid-cols-3 gap-2">
              
              {/* Citizen Card */}
              <button
                type="button"
                onClick={() => handleSelectPreset('citizen')}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all ${
                  selectedRole === 'citizen'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-700 ring-2 ring-emerald-500/10'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-500'
                }`}
              >
                <User className="w-5 h-5 mb-1.5" />
                <span className="text-xs font-bold block">Citizen</span>
              </button>

              {/* Admin Card */}
              <button
                type="button"
                onClick={() => handleSelectPreset('admin')}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all ${
                  selectedRole === 'admin'
                    ? 'bg-amber-50 border-amber-500 text-amber-700 ring-2 ring-amber-500/10'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-500'
                }`}
              >
                <ShieldCheck className="w-5 h-5 mb-1.5" />
                <span className="text-xs font-bold block">Admin Ops</span>
              </button>

              {/* Dept Head Card */}
              <button
                type="button"
                onClick={() => handleSelectPreset('department')}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all ${
                  selectedRole === 'department'
                    ? 'bg-blue-50 border-blue-500 text-blue-700 ring-2 ring-blue-500/10'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-500'
                }`}
              >
                <Building className="w-5 h-5 mb-1.5" />
                <span className="text-xs font-bold block">Dept Head</span>
              </button>

            </div>
          </div>

          <div className="h-px bg-slate-100 my-5" />

          {/* Quick Preset Selector Indicators */}
          <div className="mb-5 bg-slate-50 border border-slate-100 rounded-2xl p-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Preloaded Portal Profile
            </span>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-800">
                  {selectedRole === 'citizen' && 'Kriti Jindal (Resident)'}
                  {selectedRole === 'admin' && 'Officer Aditya Roy (Operations Head)'}
                  {selectedRole === 'department' && 'Vikram Malhotra (Roads Division Head)'}
                </p>
                <p className="text-[10px] text-slate-400 font-medium">
                  {selectedRole === 'citizen' && 'kritijindal03@gmail.com • Guard Level 3'}
                  {selectedRole === 'admin' && 'admin.officer@gov.in • Verification Officer'}
                  {selectedRole === 'department' && 'roads.head@gov.in • Action/Closure Authority'}
                </p>
              </div>
              <div className="bg-emerald-500 text-white rounded-full p-1 shadow-sm">
                <Check className="w-3.5 h-3.5 stroke-[3px]" />
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 text-xs font-bold text-rose-600 bg-rose-50 border border-rose-100 p-2.5 rounded-xl">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Full Name input */}
            <div>
              <label htmlFor="name-input" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Full Name / Officer Designation
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="name-input"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white outline-none transition-all"
                  placeholder="Enter your name"
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email-input" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                Official / Personal Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white outline-none transition-all"
                  placeholder="name@domain.com"
                />
              </div>
            </div>

            {/* Department Input (only if department head is chosen) */}
            {selectedRole === 'department' && (
              <div>
                <label htmlFor="dept-input" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Assigned Department Division
                </label>
                <select
                  id="dept-input"
                  value={dept}
                  onChange={(e) => setDept(e.target.value)}
                  className="w-full px-4 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white outline-none transition-all"
                >
                  <option value="Roads & Infrastructure">Roads & Infrastructure Division</option>
                  <option value="Sanitation & Waste Management">Sanitation & Waste Management</option>
                  <option value="Water & Power Utilities">Water & Power Utilities</option>
                  <option value="Parks & Recreation">Parks & Recreation Division</option>
                  <option value="Public Safety & Code Enforcement">Public Safety & Code Enforcement</option>
                </select>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isSubmitting
                  ? 'bg-slate-400 shadow-none'
                  : selectedRole === 'citizen'
                  ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/10'
                  : selectedRole === 'admin'
                  ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/10'
                  : 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/10'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>{isSubmitting ? 'Verifying Credentials...' : 'Secure Portal Entry'}</span>
            </button>

          </form>
        </div>
      </div>

      <div className="mt-8 text-center text-[11px] text-slate-400 font-medium relative z-10 max-w-sm mx-auto">
        By continuing, you agree to comply with Indian municipal regulations and transparent reporting guidelines. All actions logged with regional dispatch IP.
      </div>
    </div>
  );
};
