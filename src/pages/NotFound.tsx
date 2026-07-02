import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center px-4 text-center py-12">
      <div className="p-4 bg-[#E9FFFF] border border-[#d4fafa] rounded-full text-[#09A1A1] mb-5">
        <HelpCircle className="w-12 h-12" />
      </div>
      <h1 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">
        404 - Page Not Found
      </h1>
      <p className="text-slate-500 mt-2.5 max-w-sm leading-relaxed text-sm">
        The requested panel could not be found, or you do not have sufficient administrative privileges to view this asset.
      </p>

      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-1.5 bg-[#09A1A1] hover:bg-[#078888] text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-sm transition cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Go Back Home
      </Link>
    </div>
  );
};
