import React, { useEffect, useState } from 'react';
import { Clock, ShieldAlert, CheckCircle, Lock } from 'lucide-react';
import { GIGLogo } from '../common/GIGLogo';

interface InactivityWarningModalProps {
  isOpen: boolean;
  secondsRemaining: number;
  onStayActive: () => void;
  onLockNow: () => void;
  classifiedDurationMinutes: number;
}

export const InactivityWarningModal: React.FC<InactivityWarningModalProps> = ({
  isOpen,
  secondsRemaining,
  onStayActive,
  onLockNow,
  classifiedDurationMinutes
}) => {
  const [timeLeft, setTimeLeft] = useState(secondsRemaining);

  useEffect(() => {
    setTimeLeft(secondsRemaining);
  }, [secondsRemaining]);

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onLockNow();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, onLockNow]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-70 flex items-center justify-center bg-slate-950/85 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border-2 border-amber-400 relative text-center space-y-4">
        <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto shadow-inner animate-pulse">
          <Clock className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 font-mono">
            Getasew Investment Group · Security Policy
          </div>
          <h3 className="text-xl font-bold font-display text-slate-900">
            Session Inactivity Warning
          </h3>
          <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
            You have been inactive for your classified duration of{' '}
            <strong className="text-slate-900">{classifiedDurationMinutes} minutes</strong>. For employee information security, your session will automatically lock.
          </p>
        </div>

        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 inline-block font-mono text-2xl font-bold text-amber-950 tracking-widest">
          00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onLockNow}
            className="w-1/2 py-2.5 px-3 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Lock Now</span>
          </button>
          <button
            type="button"
            onClick={onStayActive}
            className="w-1/2 py-2.5 px-3 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm transition-colors"
          >
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Keep Active</span>
          </button>
        </div>

        <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-100 font-mono">
          Security Feature: Configurable idle session timeout (ISO 27001)
        </div>
      </div>
    </div>
  );
};
