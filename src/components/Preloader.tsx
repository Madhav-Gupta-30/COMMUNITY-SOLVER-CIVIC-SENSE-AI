import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Radio, Loader2 } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

const STATUS_MESSAGES = [
  'Initializing Secure Municipal Framework...',
  'Sourcing Hyperlocal Civic Feeds...',
  'Deploying Smart AI Dispatch Protocols...',
  'Establishing Citizen-Officer Link...'
];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Cycle through messages
    const messageTimer = setInterval(() => {
      setMsgIndex(prev => (prev < STATUS_MESSAGES.length - 1 ? prev + 1 : prev));
    }, 450);

    // Complete loader after 2.0s
    const completeTimer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 400); // Allow fade animation to complete
    }, 2000);

    return () => {
      clearInterval(messageTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="fixed inset-0 bg-slate-900 z-[9999] flex flex-col items-center justify-center text-white px-4 select-none"
        >
          {/* Glowing Radial Background Accent */}
          <div className="absolute w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col items-center text-center max-w-md">
            
            {/* Spinning Radar Pulsing Logo Container */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 80 }}
              className="relative mb-8"
            >
              {/* Outer Pulsing Ripples */}
              <div className="absolute inset-0 bg-emerald-500/20 rounded-2xl animate-ping scale-150 opacity-25" />
              <div className="absolute inset-0 bg-emerald-500/10 rounded-2xl animate-pulse scale-125" />
              
              {/* Logo Box */}
              <div className="relative bg-emerald-600 text-white p-5 rounded-2xl shadow-2xl shadow-emerald-500/20 border border-emerald-400/20">
                <Radio className="w-10 h-10 animate-pulse text-emerald-100" />
              </div>
            </motion.div>

            {/* Application Name */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="mb-4"
            >
              <h1 className="text-2xl font-black tracking-tight text-white flex items-center justify-center gap-2">
                CivicSense AI
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider border border-emerald-500/30">
                  India
                </span>
              </h1>
              <p className="text-xs text-emerald-400 font-semibold tracking-widest uppercase mt-1">
                Hyperlocal Redressal Portal
              </p>
            </motion.div>

            {/* Spinner and Changing Status Messages */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="flex items-center gap-2.5 bg-slate-800/60 border border-slate-700/50 rounded-2xl px-5 py-3 shadow-inner"
            >
              <Loader2 className="w-4 h-4 text-emerald-500 animate-spin" />
              <div className="h-5 flex items-center">
                <motion.span
                  key={msgIndex}
                  initial={{ y: 5, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -5, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs text-slate-300 font-medium whitespace-nowrap"
                >
                  {STATUS_MESSAGES[msgIndex]}
                </motion.span>
              </div>
            </motion.div>

            {/* Progress Bar Track */}
            <div className="w-48 h-1.5 bg-slate-800 rounded-full mt-8 overflow-hidden border border-slate-700/30">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.9, ease: 'easeInOut' }}
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
              />
            </div>
            
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-4">
              Government of India Initiative
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
