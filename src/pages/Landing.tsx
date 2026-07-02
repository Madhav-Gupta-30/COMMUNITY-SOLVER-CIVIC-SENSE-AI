import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Shield, Sparkles, MapPin, Heart, ArrowRight, CheckCircle2, ShieldCheck, Zap, Users } from 'lucide-react';

export const Landing: React.FC = () => {
  const { t } = useLanguage();

  const stats = [
    { label: 'Potholes Patched', count: '1,430+' },
    { label: 'Garbage Cleared', count: '2,810 tons' },
    { label: 'Citizen trust score avg', count: '89.4%' },
    { label: 'Avg resolution speed', count: '3.1 days' }
  ];

  const pillars = [
    {
      icon: MapPin,
      title: 'Geotagged Issues',
      desc: 'Submit complaints with precise geolocation and Snapchat-style live map pins.'
    },
    {
      icon: Users,
      title: 'Community Verification',
      desc: 'Upvote genuine problems or flag fake entries to increase community reliability.'
    },
    {
      icon: Zap,
      title: 'Smart Categorization',
      desc: 'Type naturally in Hindi, English, Hinglish, or Marathi. Admin routes it instantly.'
    }
  ];

  return (
    <div className="bg-[#E9FFFF] min-h-screen">
      {/* Hero Section */}
      <header className="relative bg-gradient-to-br from-[#042F2F] via-[#064444] to-[#09A1A1] text-white overflow-hidden py-20 px-6">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#09A1A1]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#F6C992]/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#09A1A1]/20 border border-[#09A1A1]/40 rounded-full px-4 py-1.5 mb-6 text-xs font-bold tracking-wider text-[#7AD8D8] uppercase animate-bounce">
            <Sparkles className="w-3.5 h-3.5" /> Civic Intelligence Platform
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
            {t('landingHeroTitle')}
          </h1>

          <p className="text-base md:text-xl text-[#a8ecec] mt-6 max-w-3xl mx-auto leading-relaxed">
            {t('landingHeroSub')}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/login"
              className="bg-[#09A1A1] hover:bg-[#078888] text-white font-extrabold px-8 py-4 rounded-xl shadow-lg shadow-[#09A1A1]/30 transition flex items-center gap-2 group text-base"
            >
              Access Portal
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition" />
            </Link>
            <Link
              to="/analytics"
              className="bg-[#042F2F] hover:bg-[#064444] text-[#a8ecec] font-bold px-7 py-4 rounded-xl border border-[#09A1A1]/30 transition"
            >
              View Civic Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Impact Stats Row */}
      <section className="bg-white border-b border-[#d4fafa] py-8 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, idx) => (
            <div key={idx} className="p-2">
              <p className="text-3xl md:text-4xl font-extrabold text-[#09A1A1] tracking-tight">{s.count}</p>
              <p className="text-xs text-slate-400 font-bold uppercase mt-1.5">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-16 px-6 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#09A1A1]">The Problem</span>
          <h2 className="text-3xl font-black text-[#042F2F] mt-2 tracking-tight">
            Traditional grievance systems are broken.
          </h2>
          <p className="text-slate-500 mt-4 leading-relaxed text-sm">
            Citizens report issues only for them to get lost in bureaucratic blackholes. Municipal bodies struggle to prioritize complaints because they lack spatial context, clean pictures, or local authenticity verification.
          </p>
        </div>
        <div className="bg-[#E9FFFF] border border-[#d4fafa] p-8 rounded-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">The Solution</span>
          <h2 className="text-2xl font-extrabold text-[#042F2F] mt-1">Community Hero Platform</h2>
          <p className="text-slate-600 text-xs mt-3 leading-relaxed">
            By combining geotagging, community voting verification, and gamified rewards, we create a self-sustaining civic loop:
          </p>
          <ul className="mt-5 space-y-3.5">
            <li className="flex items-start gap-2 text-sm text-slate-700 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#09A1A1] mt-1 flex-shrink-0" />
              <span>Report issues with image proofs, voice input description, and precise map lat/lng coordinates.</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-700 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#09A1A1] mt-1 flex-shrink-0" />
              <span>Earn credit tokens + trust scores on successful resolution, redeemable for public milestones.</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-slate-700 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#09A1A1] mt-1 flex-shrink-0" />
              <span>Admins triage, prioritize, and route tickets straight to correct department dashboards.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="bg-white border-t border-[#d4fafa] py-16 px-6">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-[#09A1A1]">Features</span>
          <h2 className="text-3xl font-black text-[#042F2F] mt-2 tracking-tight">Engineered for Hyperlocal Civic Action</h2>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="bg-[#E9FFFF] rounded-xl border border-[#d4fafa] p-6 shadow-xs hover:-translate-y-1 transition duration-200">
                <div className="p-3 bg-[#09A1A1]/15 text-[#09A1A1] rounded-lg w-fit mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg text-[#042F2F] mb-2">{p.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Showcase */}
      <section className="bg-gradient-to-r from-[#042F2F] to-[#064444] text-white py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <div className="p-2.5 bg-[#09A1A1]/15 border border-[#09A1A1]/25 text-[#7AD8D8] text-xs font-black tracking-widest uppercase rounded-lg w-fit">
              ✦ AI-Powered Civic Triage
            </div>
            <h2 className="text-3xl font-black tracking-tight">Smart Administrative Dispatch</h2>
            <p className="text-sm text-[#a8ecec] leading-relaxed">
              Citizens don't need to know complex municipal department jargon. Write complaints in Hindlish, Marathi, or English. The backend engine automatically analyzes user statements, flags local duplicates, cross-references with community verifiers, and coordinates administrative priority dispatch instantly.
            </p>
            <div className="pt-2 border-t border-[#09A1A1]/20 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-[#7AD8D8] uppercase font-bold">Multilingual Input</p>
                <p className="text-sm font-semibold text-white mt-1">Hinglish, Marathi, Hindi</p>
              </div>
              <div>
                <p className="text-xs text-[#7AD8D8] uppercase font-bold">Priority Triage</p>
                <p className="text-sm font-semibold text-white mt-1">Automatic Duplication Checks</p>
              </div>
            </div>
          </div>
          <div className="bg-[#09A1A1]/15 border border-[#09A1A1]/25 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#09A1A1]/10 rounded-full blur-2xl"></div>
            <h4 className="font-mono text-xs text-[#7AD8D8] font-bold mb-3 uppercase tracking-wider">Example Audio Transcription</h4>
            <div className="bg-[#021818] p-4 rounded-xl border border-[#09A1A1]/30 font-mono text-xs leading-relaxed text-[#a8ecec]">
              <p className="text-slate-500">// Natural language transcript detected</p>
              <p className="text-[#F6C992] mt-2">"yaha park ke front gate pe paani pipeline bohot tezi se leak ho raha hai, walkway doob chuka hai"</p>
              <p className="text-[#09A1A1] mt-4">// Auto Analysis results:</p>
              <p className="text-slate-300">Category: Water Leakage (Confidence 97%)</p>
              <p className="text-slate-300">Priority: High (Walkway flooded, public asset hazard)</p>
              <p className="text-slate-300">Target: Water Department</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-black text-[#042F2F] tracking-tight">Ready to become your street's champion?</h2>
        <p className="text-slate-500 text-sm mt-3 max-w-xl mx-auto">
          Start reporting potholes, clearing waste dumps, and verifying issues near you to secure exclusive civic credits.
        </p>
        <div className="mt-8">
          <Link
            to="/login"
            className="bg-[#09A1A1] hover:bg-[#078888] text-white font-extrabold px-10 py-4 rounded-xl shadow-lg shadow-[#09A1A1]/20 transition inline-flex items-center gap-2"
          >
            Get Started (Demo Login)
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
