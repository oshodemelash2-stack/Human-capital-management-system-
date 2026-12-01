import React, { useState, useEffect } from 'react';
import { GIGLogo } from '../common/GIGLogo';
import { DEMO_USERS, HR_MANAGERS } from '../../data/mockData';
import { UserProfile, HRManagerProfile } from '../../types';
import { CreateAccountModal } from './CreateAccountModal';
import gigHqImage from '../../assets/images/gig_corporate_headquarters_1791299393216.jpg';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertTriangle,
  KeyRound,
  CheckCircle,
  Clock,
  ArrowRight,
  ShieldAlert,
  Smartphone,
  Mail,
  Building2,
  Sparkles,
  Fingerprint,
  Sun,
  Moon,
  SunMedium,
  Shield,
  MapPin,
  CheckCircle2
} from 'lucide-react';

interface LoginPageProps {
  onLoginSuccess: (user: UserProfile, isManagerDesk: boolean) => void;
  inactivityTimeoutMinutes?: number;
  failedLoginAttempts?: number;
  onRecordFailedAttempt?: () => void;
  onResetFailedAttempts?: () => void;
  sessionTimedOutNotice?: boolean;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  inactivityTimeoutMinutes = 15,
  failedLoginAttempts = 0,
  onRecordFailedAttempt,
  onResetFailedAttempts,
  sessionTimedOutNotice = false
}) => {
  // Tab state: Employees log in vs Managers log in
  const [activeTab, setActiveTab] = useState<'EMPLOYEE' | 'MANAGER'>('EMPLOYEE');

  // Form Fields
  const [username, setUsername] = useState('amanuel.demelash');
  const [password, setPassword] = useState('gig@secure2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Security & 2FA State
  const [requires2FA, setRequires2FA] = useState(false);
  const [twoFactorMethod, setTwoFactorMethod] = useState<'SMS_OTP' | 'EMAIL_OTP'>('SMS_OTP');
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [resendTimer, setResendTimer] = useState(45);

  // Lockout State
  const [localFailedAttempts, setLocalFailedAttempts] = useState(failedLoginAttempts);
  const [isLockedOut, setIsLockedOut] = useState(failedLoginAttempts >= 3);
  const [lockoutSecondsLeft, setLockoutSecondsLeft] = useState(900); // 15 mins default
  const [errorMsg, setErrorMsg] = useState('');

  // Quick Demo User Selection
  const [selectedUserKey, setSelectedUserKey] = useState<string>('employee');

  // Sub-Modals
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const [createAccountOpen, setCreateAccountOpen] = useState(false);

  // =========================================================================
  // DAY / NIGHT LIGHTING & ANTI-GLARE OUTDOOR SUNLIGHT CONTROLLER
  // Solves: "make anti-glare shield on off functional"
  // =========================================================================
  const [lightingMode, setLightingMode] = useState<'AUTO' | 'DAY' | 'NIGHT'>('AUTO');
  const [antiGlareOutdoorShield, setAntiGlareOutdoorShield] = useState<boolean>(false);
  const [currentTimeStr, setCurrentTimeStr] = useState('');
  const [currentHour, setCurrentHour] = useState(new Date().getHours());

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentHour(now.getHours());
      setCurrentTimeStr(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  // Determine active presentation mode
  const isAutoDay = currentHour >= 6 && currentHour < 18;
  const isDay = lightingMode === 'DAY' ? true : lightingMode === 'NIGHT' ? false : isAutoDay;

  // Handle countdown for lockout
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isLockedOut && lockoutSecondsLeft > 0) {
      timer = setInterval(() => {
        setLockoutSecondsLeft((prev) => {
          if (prev <= 1) {
            setIsLockedOut(false);
            setLocalFailedAttempts(0);
            if (onResetFailedAttempts) onResetFailedAttempts();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isLockedOut, lockoutSecondsLeft, onResetFailedAttempts]);

  // Handle 2FA countdown
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (requires2FA && resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [requires2FA, resendTimer]);

  const currentSelectedUser = DEMO_USERS[selectedUserKey] || DEMO_USERS.employee;

  const handleTabChange = (tab: 'EMPLOYEE' | 'MANAGER') => {
    setActiveTab(tab);
    setErrorMsg('');
    setOtpError('');
    setRequires2FA(false);
    if (tab === 'EMPLOYEE') {
      setSelectedUserKey('employee');
      setUsername('amanuel.demelash');
      setPassword('gig@secure2026');
    } else {
      setSelectedUserKey('manager');
      setUsername('selamawit.tadesse');
      setPassword('gig@secure2026');
    }
  };

  const handleQuickSelect = (key: string, isManagerRole: boolean) => {
    setSelectedUserKey(key);
    const user = DEMO_USERS[key];
    if (user) {
      setUsername(user.username);
      setPassword('gig@secure2026');
      setErrorMsg('');
      setActiveTab(isManagerRole ? 'MANAGER' : 'EMPLOYEE');
    }
  };

  const handleSimulateFailedAttempt = () => {
    const nextAttempts = localFailedAttempts + 1;
    setLocalFailedAttempts(nextAttempts);
    if (onRecordFailedAttempt) onRecordFailedAttempt();

    if (nextAttempts >= 3) {
      setIsLockedOut(true);
      setLockoutSecondsLeft(900); // 15 minutes lockout
      setErrorMsg('');
    } else {
      setErrorMsg(`Invalid credentials. Attempt ${nextAttempts} of 3. Many login attempts will trigger security lockout.`);
    }
  };

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLockedOut) return;

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Please enter both your corporate username and password.');
      return;
    }

    // Step into Two-Factor Authentication (SMS / Email OTP)
    setRequires2FA(true);
    setOtpError('');
    setResendTimer(45);
    setOtpCode('');
  };

  const handleVerify2FA = (e: React.FormEvent) => {
    e.preventDefault();
    // Accept demo OTPs 2026 or 1234, or any 6-digit code
    if (otpCode !== '2026' && otpCode !== '1234' && otpCode.length !== 6) {
      setOtpError('Invalid OTP code. Please enter 2026 or click Fill Demo Code.');
      return;
    }

    // Reset attempt counter on success
    setLocalFailedAttempts(0);
    if (onResetFailedAttempts) onResetFailedAttempts();

    const userToLogin = DEMO_USERS[selectedUserKey] || DEMO_USERS.employee;
    onLoginSuccess(userToLogin, activeTab === 'MANAGER');
  };

  const formatLockoutTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  return (
    <div
      className={`min-h-screen relative flex items-center justify-center p-3 sm:p-6 lg:p-8 overflow-x-hidden font-sans transition-all duration-300 ${
        antiGlareOutdoorShield
          ? isDay
            ? 'bg-slate-100 text-slate-900' // Smooth matte daylight anti-glare (non-disturbing)
            : 'bg-[#090d16] text-slate-100' // Matte eye-comfort dark mode
          : isDay
          ? 'bg-slate-50 text-slate-900 selection:bg-blue-500/20 selection:text-blue-900'
          : 'bg-slate-950 text-slate-100 selection:bg-blue-500/30 selection:text-blue-300'
      }`}
    >
      {/* =========================================================================
          BACKGROUND ARCHITECTURAL PHOTO & ADAPTIVE LIGHTING OVERLAY
          ========================================================================= */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Real Getasew Investment Group Corporate Headquarters Photographic Backdrop */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-700 scale-105"
          style={{
            backgroundImage: `url(${gigHqImage})`,
            filter: antiGlareOutdoorShield
              ? isDay
                ? 'grayscale(0.3) brightness(1.05) opacity(0.22)' // Soft, matte backdrop without glare or harshness
                : 'grayscale(0.4) brightness(0.25) opacity(0.30)'
              : isDay
              ? 'blur(3px) brightness(0.95)'
              : 'blur(4px) brightness(0.28) contrast(1.2)'
          }}
        />

        {/* Dynamic Day/Night Lighting Overlay */}
        <div
          className={`absolute inset-0 transition-all duration-500 ${
            antiGlareOutdoorShield
              ? isDay
                ? 'bg-slate-100/94' // Calming matte, zero reflections, zero disturbance
                : 'bg-slate-950/94'
              : isDay
              ? 'bg-gradient-to-br from-slate-50/92 via-white/88 to-slate-100/85'
              : 'bg-gradient-to-br from-slate-950/94 via-slate-900/90 to-[#070b14]/96'
          }`}
        />

        {/* Ambient Radial Lights (Active in standard Night Mode for visual warmth) */}
        {!isDay && !antiGlareOutdoorShield && (
          <>
            <div className="absolute -top-32 -left-32 w-160 h-160 bg-blue-700/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute top-1/3 -right-32 w-160 h-160 bg-amber-600/15 rounded-full blur-3xl" />
            <div className="absolute -bottom-32 left-1/3 w-160 h-160 bg-emerald-700/20 rounded-full blur-3xl" />
          </>
        )}

        {/* High-tech SVG Geometric Grid & Ethiopian Pattern Vectors */}
        <svg
          className={`absolute inset-0 w-full h-full ${
            antiGlareOutdoorShield ? 'opacity-[0.02]' : isDay ? 'opacity-[0.04]' : 'opacity-[0.07]'
          }`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="gig-lux-pattern"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke={isDay ? '#0f172a' : '#ffffff'}
                strokeWidth="0.8"
              />
              <circle cx="30" cy="30" r="1.5" fill={isDay ? '#0f172a' : '#ffffff'} />
              <path
                d="M 30 15 L 45 30 L 30 45 L 15 30 Z"
                fill="none"
                stroke={isDay ? '#0f172a' : '#ffffff'}
                strokeWidth="0.5"
                strokeDasharray="2 2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gig-lux-pattern)" />
        </svg>

        {/* Ambient Top Glow Bar with Ethiopian flag tint subtleness */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-amber-400 to-red-500 opacity-90" />
      </div>

      {/* =========================================================================
          TOP FLOATING LIGHTING & ENVIRONMENT BAR (DAY / NIGHT / ANTI-GLARE CONTROLLER)
          ========================================================================= */}
      <div className="absolute top-3 sm:top-5 right-3 sm:right-6 z-30 flex flex-wrap items-center justify-end gap-2.5">
        
        {/* Anti-Glare Outdoor Shield Functional Toggle Button with Slider Pill */}
        <button
          type="button"
          onClick={() => setAntiGlareOutdoorShield((prev) => !prev)}
          role="switch"
          aria-checked={antiGlareOutdoorShield}
          title={
            antiGlareOutdoorShield
              ? 'Anti-Glare Shield is active (Matte eye-comfort mode). Click to turn OFF'
              : 'Click to turn ON Anti-Glare Shield for reading under direct outdoor sunlight or reducing glare'
          }
          className={`px-3.5 py-2 rounded-2xl text-xs font-semibold flex items-center gap-2.5 transition-all cursor-pointer shadow-md border ${
            antiGlareOutdoorShield
              ? isDay
                ? 'bg-slate-900 text-white border-slate-950 shadow-md ring-2 ring-slate-900/10'
                : 'bg-slate-800 text-white border-blue-500/40 shadow-md ring-2 ring-blue-500/20'
              : isDay
              ? 'bg-white/95 text-slate-800 border-slate-300 hover:border-slate-400 hover:bg-slate-50'
              : 'bg-slate-900/90 text-slate-200 border-slate-700 hover:border-slate-500 hover:bg-slate-800'
          }`}
        >
          <SunMedium className={`w-4 h-4 ${antiGlareOutdoorShield ? 'text-blue-400' : 'text-slate-400'}`} />
          <span className="font-bold tracking-tight">Anti-Glare Shield:</span>

          {/* Interactive Switch Slider Track */}
          <div
            className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors duration-200 ${
              antiGlareOutdoorShield
                ? 'bg-blue-600 justify-end'
                : isDay
                ? 'bg-slate-300 justify-start'
                : 'bg-slate-700 justify-start'
            }`}
          >
            <div className="w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200" />
          </div>

          <span
            className={`font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
              antiGlareOutdoorShield
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : isDay
                ? 'bg-slate-100 text-slate-600'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            {antiGlareOutdoorShield ? 'ON' : 'OFF'}
          </span>
        </button>

        {/* Day / Night / Auto Lighting Mode Switcher */}
        <div
          className={`inline-flex items-center p-1 rounded-2xl border backdrop-blur-md shadow-sm text-xs font-semibold ${
            isDay
              ? 'bg-white/95 border-slate-300 text-slate-700'
              : 'bg-slate-900/90 border-slate-700 text-slate-300'
          }`}
        >
          <button
            type="button"
            onClick={() => setLightingMode('DAY')}
            title="Daytime Mode: High-contrast display optimized for daytime daylight"
            className={`px-2.5 py-1 rounded-xl transition-all flex items-center gap-1 cursor-pointer ${
              lightingMode === 'DAY' || (lightingMode === 'AUTO' && isDay)
                ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                : 'hover:text-amber-500'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Day</span>
          </button>

          <button
            type="button"
            onClick={() => setLightingMode('NIGHT')}
            title="Night Mode: Eye-care mode that prevents eye strain in dark environments"
            className={`px-2.5 py-1 rounded-xl transition-all flex items-center gap-1 cursor-pointer ${
              lightingMode === 'NIGHT' || (lightingMode === 'AUTO' && !isDay)
                ? 'bg-blue-600 text-white font-bold shadow-xs'
                : 'hover:text-blue-400'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Night</span>
          </button>

          <button
            type="button"
            onClick={() => setLightingMode('AUTO')}
            title="Auto Mode: Automatically follows local sunrise & sunset shift times"
            className={`px-2 py-1 rounded-xl transition-all font-mono text-[10px] cursor-pointer ${
              lightingMode === 'AUTO'
                ? 'bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-white font-bold'
                : 'hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            AUTO
          </button>
        </div>
      </div>

      {/* =========================================================================
          MAIN CONTAINER: HERO WITH HEAD OFFICE CARD + LOGIN INTERFACE
          ========================================================================= */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-4 sm:py-6">
        
        {/* =====================================================================
            LEFT COLUMN: HERO SHOWCASE & HEADQUARTERS CARD (6 cols)
            ===================================================================== */}
        <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
          
          {/* Official Brand Badge */}
          <div
            className={`inline-flex items-center gap-3 p-2 px-4 rounded-2xl shadow-sm border backdrop-blur-md transition-colors ${
              isDay
                ? 'bg-white/95 border-slate-200 text-slate-900'
                : 'bg-white/10 border-white/20 text-white'
            }`}
          >
            <GIGLogo size="sm" showText={false} />
            <div className="flex flex-col text-left">
              <span
                className={`text-xs font-mono font-bold tracking-widest uppercase ${
                  isDay ? 'text-amber-800' : 'text-amber-400'
                }`}
              >
                Getasew Investment Group
              </span>
              <span
                className={`text-[11px] font-serif italic ${
                  isDay ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                “People First”
              </span>
            </div>
            <span className={isDay ? 'text-slate-300' : 'text-white/20'}>|</span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono flex items-center gap-1 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
              Secure Gateway
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-1">
            <h1
              className={`font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight ${
                isDay ? 'text-slate-950' : 'text-white'
              }`}
            >
              Employee Information <br />
              <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-500 bg-clip-text text-transparent">
                Management System
              </span>
            </h1>
          </div>

          {/* ===================================================================
              EXACT GETASEW INVESTMENT GROUP HEAD OFFICE CARD
              =================================================================== */}
          <div
            className={`rounded-3xl border overflow-hidden shadow-xl transition-all duration-300 ${
              isDay
                ? 'bg-white/95 border-slate-200 backdrop-blur-md'
                : 'bg-slate-900/90 border-slate-700/80 backdrop-blur-md'
            }`}
          >
            {/* Image of the exact GIG Head Office Tower */}
            <div className="relative h-48 sm:h-56 overflow-hidden group">
              <img
                src={gigHqImage}
                alt="Getasew Investment Group Corporate Headquarters Head Office"
                className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

              {/* Exact Location Badge */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/75 backdrop-blur-md text-white text-[11px] px-3 py-1 rounded-full font-medium border border-white/20">
                <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                <span>Bole Sub-city, Woreda 03 · Addis Ababa</span>
              </div>

              {/* Status Badge */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/75 backdrop-blur-md text-amber-300 text-[11px] px-3 py-1 rounded-full font-mono font-semibold border border-amber-400/30">
                <Building2 className="w-3 h-3 text-amber-400 shrink-0" />
                <span>Head Office</span>
              </div>

              {/* Title on the Image */}
              <div className="absolute bottom-3 left-4 right-4 text-left">
                <span className="text-[10px] font-mono tracking-widest uppercase text-amber-400 font-bold">
                  Getasew Investment Group
                </span>
                <h3 className="text-white font-display text-base sm:text-lg font-bold leading-snug drop-shadow-sm">
                  Corporate Headquarter & Head Office Tower
                </h3>
              </div>
            </div>

            {/* Official Head Office Identity Details */}
            <div className="p-4 sm:p-5 text-left space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className={`font-display font-bold text-sm ${isDay ? 'text-slate-900' : 'text-white'}`}>
                    Getasew Investment Group Head Office
                  </h4>
                  <p className={`text-xs mt-0.5 ${isDay ? 'text-slate-600' : 'text-slate-400'}`}>
                    Bole Sub-city, Woreda 03, GIG Corporate Tower, Addis Ababa, Ethiopia
                  </p>
                </div>
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0 border ${
                    isDay
                      ? 'bg-blue-50 text-blue-900 border-blue-200'
                      : 'bg-blue-950/80 text-blue-300 border-blue-800'
                  }`}
                >
                  HQ COMMAND
                </span>
              </div>
            </div>
          </div>

          {/* Mandatory Security Architecture Grid */}
          <div
            className={`rounded-2xl p-4 shadow-sm border transition-colors ${
              isDay
                ? 'bg-white/90 border-slate-200 text-slate-800'
                : 'bg-white/5 border-white/10 text-white'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold font-mono uppercase tracking-wider mb-2.5">
              <span className={isDay ? 'text-amber-800' : 'text-amber-400'}>
                Mandatory Security Architecture
              </span>
              <span className="bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold">
                Active Protocol
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-left">
              <div
                className={`p-2 rounded-xl border flex items-center gap-2 ${
                  isDay
                    ? 'bg-slate-50 border-slate-200 text-slate-800'
                    : 'bg-slate-900/60 border-white/5 text-slate-200'
                }`}
              >
                <Fingerprint className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="text-[11px] font-medium">2FA (SMS/Email OTP)</span>
              </div>

              <div
                className={`p-2 rounded-xl border flex items-center gap-2 ${
                  isDay
                    ? 'bg-slate-50 border-slate-200 text-slate-800'
                    : 'bg-slate-900/60 border-white/5 text-slate-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span className="text-[11px] font-medium">{inactivityTimeoutMinutes}m Session Timeout</span>
              </div>

              <div
                className={`p-2 rounded-xl border flex items-center gap-2 ${
                  isDay
                    ? 'bg-slate-50 border-slate-200 text-slate-800'
                    : 'bg-slate-900/60 border-white/5 text-slate-200'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <span className="text-[11px] font-medium">3-Attempt Lockout</span>
              </div>

              <div
                className={`p-2 rounded-xl border flex items-center gap-2 ${
                  isDay
                    ? 'bg-slate-50 border-slate-200 text-slate-800'
                    : 'bg-slate-900/60 border-white/5 text-slate-200'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span className="text-[11px] font-medium">Strict Hierarchy RBAC</span>
              </div>
            </div>
          </div>

          {/* Developer Attribution Credit */}
          <div
            className={`pt-1 flex items-center justify-center lg:justify-start gap-2 text-xs ${
              isDay ? 'text-slate-600' : 'text-slate-400'
            }`}
          >
            <span>Developed by</span>
            <span
              className={`font-bold px-2.5 py-1 rounded-lg border ${
                isDay
                  ? 'text-amber-900 bg-amber-100/70 border-amber-300'
                  : 'text-amber-400 bg-amber-400/10 border-amber-400/20'
              }`}
            >
              Ethio Innovation And Research Hub
            </span>
          </div>
        </div>

        {/* =====================================================================
            RIGHT COLUMN: LOGIN CARD INTERFACE (Clean, Professional, Non-Disturbing)
            ===================================================================== */}
        <div className="lg:col-span-6 w-full max-w-md mx-auto">
          <div
            className={`rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-all duration-300 border border-t-4 ${
              activeTab === 'EMPLOYEE'
                ? isDay
                  ? 'bg-white border-blue-200/90 border-t-blue-600 text-slate-900 shadow-blue-500/10'
                  : 'bg-slate-900/95 border-blue-900/60 border-t-blue-500 text-white shadow-blue-950/40'
                : isDay
                ? 'bg-white border-emerald-200/90 border-t-emerald-600 text-slate-900 shadow-emerald-500/10'
                : 'bg-slate-900/95 border-emerald-900/60 border-t-emerald-500 text-white shadow-emerald-950/40'
            }`}
          >
            {/* Ambient subtle glow matching the portal persona */}
            <div
              className={`absolute top-0 right-0 w-64 h-48 pointer-events-none rounded-tr-3xl transition-opacity duration-300 ${
                activeTab === 'EMPLOYEE'
                  ? 'bg-gradient-to-bl from-blue-500/15 via-sky-400/5 to-transparent'
                  : 'bg-gradient-to-bl from-emerald-500/20 via-teal-400/10 to-transparent'
              }`}
            />

            {/* Session Timeout Banner if arrived from inactivity */}
            {sessionTimedOutNotice && (
              <div className="mb-4 p-3 bg-amber-500/15 border border-amber-500/30 rounded-xl text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Session timed out due to user inactivity. Please authenticate to resume.</span>
              </div>
            )}

            {/* Brand Header with Official GIG Logo from document */}
            <div className="text-center space-y-2 mb-4 relative z-10">
              <GIGLogo
                className="justify-center"
                size="lg"
                variant="full"
                theme={isDay ? 'light' : 'dark'}
              />
              <div className="pt-1">
                <div
                  className={`text-xs font-bold uppercase tracking-wider font-mono ${
                    activeTab === 'EMPLOYEE'
                      ? isDay
                        ? 'text-blue-800'
                        : 'text-blue-400'
                      : isDay
                      ? 'text-emerald-800'
                      : 'text-emerald-400'
                  }`}
                >
                  Getasew Investment Group
                </div>
                <h2
                  className={`font-display text-xl sm:text-2xl font-bold mt-1 ${
                    isDay ? 'text-slate-950' : 'text-white'
                  }`}
                >
                  Employee Information Management System (EIMS)
                </h2>
                
                {/* Distinct Dynamic Portal Status Badge */}
                <div className="flex items-center justify-center pt-2">
                  {activeTab === 'EMPLOYEE' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase bg-blue-50 text-blue-900 border border-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800 shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                      Employee Self-Service Portal
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold font-mono uppercase bg-emerald-50 text-emerald-950 border border-emerald-300 dark:bg-emerald-950/80 dark:text-emerald-200 dark:border-emerald-700 shadow-2xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Executive & Managerial Command Portal
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Lockout Warning Banner if Account is Locked */}
            {isLockedOut ? (
              <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-5 text-center space-y-3 my-4 animate-in fade-in">
                <div className="w-12 h-12 bg-red-500/20 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mx-auto">
                  <ShieldAlert className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-red-900 dark:text-red-300 text-base">Account Locked Out</h3>
                  <p className="text-xs text-red-700 dark:text-red-200 max-w-sm mx-auto leading-relaxed">
                    Security Policy Enforcement: <strong>Many Login Attempts Lockout</strong> has been triggered due to 3 consecutive failed login attempts.
                  </p>
                </div>
                <div className="bg-white/80 dark:bg-slate-950/80 p-3 rounded-xl border border-red-300 dark:border-red-900 inline-block font-mono text-sm font-bold text-red-950 dark:text-red-200">
                  Cooldown Remaining: {formatLockoutTime(lockoutSecondsLeft)}
                </div>
                <div className="flex gap-2 justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsLockedOut(false);
                      setLocalFailedAttempts(0);
                      if (onResetFailedAttempts) onResetFailedAttempts();
                    }}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-sm"
                  >
                    Reset Lockout (Security Test)
                  </button>
                </div>
              </div>
            ) : !requires2FA ? (
              <>
                {/* Dual Tabs: Employees log in vs Managers log in with DISTINCT Portal Colors */}
                <div
                  className={`flex items-center border-b mb-5 ${
                    isDay ? 'border-slate-200' : 'border-slate-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleTabChange('EMPLOYEE')}
                    className={`w-1/2 pb-3 font-bold text-sm text-center transition-all cursor-pointer border-b-2 flex items-center justify-center gap-2 ${
                      activeTab === 'EMPLOYEE'
                        ? isDay
                          ? 'border-blue-600 text-blue-900 bg-blue-50/90 rounded-t-xl font-extrabold shadow-2xs'
                          : 'border-blue-400 text-blue-200 bg-blue-950/50 rounded-t-xl font-extrabold shadow-2xs'
                        : isDay
                        ? 'border-transparent text-slate-500 hover:text-slate-900'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <User className={`w-4 h-4 ${activeTab === 'EMPLOYEE' ? 'text-blue-600 dark:text-blue-400' : ''}`} />
                    <span>Employees log in</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTabChange('MANAGER')}
                    className={`w-1/2 pb-3 font-bold text-sm text-center transition-all cursor-pointer border-b-2 flex items-center justify-center gap-2 ${
                      activeTab === 'MANAGER'
                        ? isDay
                          ? 'border-emerald-600 text-emerald-950 bg-emerald-50/90 rounded-t-xl font-extrabold shadow-2xs'
                          : 'border-emerald-400 text-emerald-200 bg-emerald-950/50 rounded-t-xl font-extrabold shadow-2xs'
                        : isDay
                        ? 'border-transparent text-slate-500 hover:text-slate-900'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <ShieldCheck className={`w-4 h-4 ${activeTab === 'MANAGER' ? 'text-emerald-600 dark:text-emerald-400' : ''}`} />
                    <span>Managers log in</span>
                  </button>
                </div>

                {/* Quick Credentials Preset Selector with Distinct Portal Colors */}
                <div
                  className={`border rounded-xl p-3 mb-4 space-y-1.5 transition-all ${
                    activeTab === 'EMPLOYEE'
                      ? isDay
                        ? 'bg-blue-50/70 border-blue-200'
                        : 'bg-blue-950/40 border-blue-900/60'
                      : isDay
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-emerald-950/40 border-emerald-900/60'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className={isDay ? 'text-slate-600' : 'text-slate-400'}>
                      DEMO PROFILES (1-CLICK TEST):
                    </span>
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        activeTab === 'EMPLOYEE'
                          ? isDay
                            ? 'text-blue-800'
                            : 'text-blue-300'
                          : isDay
                          ? 'text-emerald-800'
                          : 'text-emerald-300'
                      }`}
                    >
                      {activeTab === 'EMPLOYEE' ? 'Staff Self-Service Gateway' : 'Managerial & HR Governance'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {activeTab === 'EMPLOYEE' ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleQuickSelect('employee', false)}
                          className={`p-2.5 rounded-lg text-left transition-all border cursor-pointer ${
                            selectedUserKey === 'employee'
                              ? isDay
                                ? 'bg-blue-100/90 border-blue-600 text-blue-950 font-bold ring-2 ring-blue-500/25 shadow-xs'
                                : 'bg-blue-950/80 border-blue-400 text-blue-200 font-bold ring-2 ring-blue-500/25 shadow-xs'
                              : isDay
                              ? 'bg-white border-slate-200 text-slate-700 hover:bg-blue-50/60'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <div className={`font-bold ${isDay ? 'text-black' : 'text-white'}`}>
                            Amanuel Demelash
                          </div>
                          <div className="text-[10px] text-blue-700 dark:text-blue-300 font-medium">Senior IT Operations Lead</div>
                          <div className="text-[9px] text-slate-500 font-mono">Personal View Only</div>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleQuickSelect('employee', false)}
                          className={`p-2.5 rounded-lg text-left transition-all border cursor-pointer ${
                            isDay
                              ? 'bg-white border-slate-200 text-slate-700 hover:bg-blue-50/60'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <div className={`font-bold ${isDay ? 'text-black' : 'text-white'}`}>
                            Yonas Kebede
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium">Heavy Fleet Supervisor</div>
                          <div className="text-[9px] text-slate-500 font-mono">Subordinate Staff</div>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => handleQuickSelect('manager', true)}
                          className={`p-2.5 rounded-lg text-left transition-all border cursor-pointer ${
                            selectedUserKey === 'manager'
                              ? isDay
                                ? 'bg-emerald-100/90 border-emerald-600 text-emerald-950 font-bold ring-2 ring-emerald-500/25 shadow-xs'
                                : 'bg-emerald-950/80 border-emerald-400 text-emerald-200 font-bold ring-2 ring-emerald-500/25 shadow-xs'
                              : isDay
                              ? 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50/60'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <div className={`font-bold ${isDay ? 'text-black' : 'text-white'}`}>
                            Selamawit Tadesse
                          </div>
                          <div className="text-[10px] text-emerald-700 dark:text-emerald-300 font-medium">Operations Manager</div>
                          <div className="text-[9px] text-slate-500 font-mono">Supervises 3 Subordinates</div>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleQuickSelect('hr', true)}
                          className={`p-2.5 rounded-lg text-left transition-all border cursor-pointer ${
                            selectedUserKey === 'hr'
                              ? isDay
                                ? 'bg-emerald-100/90 border-emerald-600 text-emerald-950 font-bold ring-2 ring-emerald-500/25 shadow-xs'
                                : 'bg-emerald-950/80 border-emerald-400 text-emerald-200 font-bold ring-2 ring-emerald-500/25 shadow-xs'
                              : isDay
                              ? 'bg-white border-slate-200 text-slate-700 hover:bg-emerald-50/60'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <div className={`font-bold ${isDay ? 'text-black' : 'text-white'}`}>
                            Dawit Bekele
                          </div>
                          <div className="text-[10px] text-emerald-700 dark:text-emerald-300 font-medium">Corporate HR Officer</div>
                          <div className="text-[9px] text-slate-500 font-mono">Full Group Clearance</div>
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Login Form */}
                <form onSubmit={handleInitialSubmit} className="space-y-4 text-xs">
                  {errorMsg && (
                    <div className="p-3 bg-red-500/10 text-red-700 dark:text-red-300 rounded-lg text-xs flex items-center gap-2 border border-red-500/30">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Username Field */}
                  <div>
                    <label
                      className={`block font-semibold mb-1 flex items-center gap-1.5 ${
                        isDay ? 'text-slate-800' : 'text-slate-200'
                      }`}
                    >
                      {activeTab === 'EMPLOYEE' ? (
                        <User className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      )}
                      <span>Username</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. amanuel.demelash"
                        className={`w-full rounded-xl px-3 py-2.5 text-xs pl-9 transition-all focus:ring-4 focus:outline-none ${
                          activeTab === 'EMPLOYEE'
                            ? isDay
                              ? 'bg-white border border-slate-300 text-slate-900 font-medium focus:ring-blue-500/20 focus:border-blue-600'
                              : 'bg-slate-950 border border-slate-700 text-white font-medium focus:ring-blue-500/30 focus:border-blue-400'
                            : isDay
                            ? 'bg-white border border-slate-300 text-slate-900 font-medium focus:ring-emerald-500/20 focus:border-emerald-600'
                            : 'bg-slate-950 border border-slate-700 text-white font-medium focus:ring-emerald-500/30 focus:border-emerald-400'
                        }`}
                      />
                      <span className="absolute left-3 top-2.5 text-slate-400 select-none">
                        {activeTab === 'EMPLOYEE' ? '👤' : '🛡️'}
                      </span>
                    </div>
                  </div>

                  {/* Password Field */}
                  <div>
                    <label
                      className={`block font-semibold mb-1 flex items-center gap-1.5 ${
                        isDay ? 'text-slate-800' : 'text-slate-200'
                      }`}
                    >
                      <Lock
                        className={`w-3.5 h-3.5 ${
                          activeTab === 'EMPLOYEE'
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      />
                      <span>Password</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className={`w-full rounded-xl px-3 py-2.5 text-xs pl-9 pr-9 transition-all focus:ring-4 focus:outline-none ${
                          activeTab === 'EMPLOYEE'
                            ? isDay
                              ? 'bg-white border border-slate-300 text-slate-900 font-medium focus:ring-blue-500/20 focus:border-blue-600'
                              : 'bg-slate-950 border border-slate-700 text-white font-medium focus:ring-blue-500/30 focus:border-blue-400'
                            : isDay
                            ? 'bg-white border border-slate-300 text-slate-900 font-medium focus:ring-emerald-500/20 focus:border-emerald-600'
                            : 'bg-slate-950 border border-slate-700 text-white font-medium focus:ring-emerald-500/30 focus:border-emerald-400'
                        }`}
                      />
                      <span className="absolute left-3 top-2.5 text-slate-400 select-none">🔒</span>
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember me & Forgot Password */}
                  <div className="flex items-center justify-between text-xs pt-0.5">
                    <label
                      className={`flex items-center gap-2 cursor-pointer select-none ${
                        isDay ? 'text-slate-700 font-medium' : 'text-slate-300 font-medium'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className={`rounded cursor-pointer ${
                          activeTab === 'EMPLOYEE'
                            ? 'text-blue-600 focus:ring-blue-500'
                            : 'text-emerald-600 focus:ring-emerald-500'
                        }`}
                      />
                      <span>Remember me</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setForgotPasswordOpen(true)}
                      className={`cursor-pointer hover:underline font-semibold ${
                        activeTab === 'EMPLOYEE'
                          ? isDay
                            ? 'text-blue-700 hover:text-blue-900'
                            : 'text-blue-400'
                          : isDay
                          ? 'text-emerald-700 hover:text-emerald-900'
                          : 'text-emerald-400'
                      }`}
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* Submit Button with Distinct Portal Palette */}
                  <button
                    type="submit"
                    className={`w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer mt-2 text-white ${
                      activeTab === 'EMPLOYEE'
                        ? 'bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 shadow-blue-500/25 focus:ring-2 focus:ring-blue-400'
                        : 'bg-gradient-to-r from-emerald-600 via-teal-700 to-slate-900 hover:from-emerald-700 hover:to-slate-950 shadow-emerald-600/30 focus:ring-2 focus:ring-emerald-400'
                    }`}
                  >
                    <span>
                      {activeTab === 'EMPLOYEE'
                        ? 'Log In to Employee Portal (2FA OTP)'
                        : 'Log In to Managerial Command Desk (2FA OTP)'}
                    </span>
                  </button>

                  {/* Simulate Lockout trigger button for audit test */}
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={handleSimulateFailedAttempt}
                      className="text-[10px] text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 underline cursor-pointer"
                    >
                      [Security Test: Simulate 3-Attempt Lockout]
                    </button>
                  </div>
                </form>
              </>
            ) : (
              /* Two-Factor Authentication (OTP) Screen */
              <form onSubmit={handleVerify2FA} className="space-y-4 text-xs animate-in fade-in">
                <div className="text-center space-y-2 pb-2">
                  <div className="w-12 h-12 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto">
                    <Fingerprint className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className={`font-bold text-base ${isDay ? 'text-slate-900' : 'text-white'}`}>
                      Two-Factor Authentication
                    </h3>
                    <p className={`text-xs mt-1 ${isDay ? 'text-slate-600' : 'text-slate-300'}`}>
                      Security Protocol: Enter the one-time passcode sent to{' '}
                      <strong className={isDay ? 'text-slate-900' : 'text-white'}>
                        {currentSelectedUser.fullName}
                      </strong>.
                    </p>
                  </div>

                  {/* 2FA Method Selector */}
                  <div
                    className={`inline-flex items-center border rounded-xl p-1 text-[11px] font-semibold ${
                      isDay ? 'bg-slate-50 border-slate-200' : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setTwoFactorMethod('SMS_OTP')}
                      className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                        twoFactorMethod === 'SMS_OTP'
                          ? 'bg-blue-700 text-white shadow-xs font-bold'
                          : isDay
                          ? 'text-slate-600 hover:text-slate-900'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Smartphone className="w-3 h-3" />
                      <span>SMS (+251 91 184 7291)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTwoFactorMethod('EMAIL_OTP')}
                      className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                        twoFactorMethod === 'EMAIL_OTP'
                          ? 'bg-blue-700 text-white shadow-xs font-bold'
                          : isDay
                          ? 'text-slate-600 hover:text-slate-900'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Mail className="w-3 h-3" />
                      <span>Email (OTP)</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-2 pt-1">
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                        isDay ? 'bg-blue-100 text-blue-900' : 'bg-blue-950 text-blue-300'
                      }`}
                    >
                      Demo Code: <strong>2026</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setOtpCode('2026')}
                      className="text-[10px] text-blue-600 dark:text-blue-400 hover:underline font-bold cursor-pointer"
                    >
                      [Fill Demo Code]
                    </button>
                  </div>
                </div>

                {otpError && (
                  <div className="p-2.5 bg-red-500/10 text-red-700 dark:text-red-300 rounded-xl text-xs flex items-center gap-2 border border-red-500/30">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{otpError}</span>
                  </div>
                )}

                <div>
                  <label
                    className={`block font-semibold mb-1 text-center ${
                      isDay ? 'text-slate-800' : 'text-slate-200'
                    }`}
                  >
                    Enter 4-Digit or 6-Digit OTP Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder="2026"
                    autoFocus
                    className={`w-full text-center tracking-widest text-xl font-bold font-mono rounded-xl py-2.5 transition-all focus:ring-4 focus:outline-none ${
                      isDay
                        ? 'bg-white border border-slate-300 text-slate-900 focus:ring-blue-500/20 focus:border-blue-600'
                        : 'bg-slate-950 border border-slate-700 text-white focus:ring-blue-500/30 focus:border-blue-500'
                    }`}
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Expires in {resendTimer}s</span>
                  <button
                    type="button"
                    disabled={resendTimer > 0}
                    onClick={() => setResendTimer(45)}
                    className="text-blue-600 dark:text-blue-400 hover:underline disabled:text-slate-400 font-medium cursor-pointer"
                  >
                    Resend Code
                  </button>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setRequires2FA(false)}
                    className={`w-1/2 py-2.5 border rounded-xl font-bold cursor-pointer transition-colors ${
                      isDay
                        ? 'border-slate-300 text-slate-700 hover:bg-slate-100'
                        : 'border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className={`w-1/2 py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all text-white ${
                      activeTab === 'EMPLOYEE'
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 shadow-blue-500/25'
                        : 'bg-gradient-to-r from-emerald-600 via-teal-700 to-slate-900 hover:from-emerald-700 hover:to-slate-950 shadow-emerald-600/30'
                    }`}
                  >
                    <span>Verify & Enter</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* Links: "New to GIG ? Create an account" */}
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => setCreateAccountOpen(true)}
                className={`text-xs font-bold hover:underline cursor-pointer inline-flex items-center gap-1 ${
                  isDay
                    ? 'text-blue-800 hover:text-blue-950'
                    : 'text-blue-400 hover:text-blue-300'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                <span>New to GIG ? Create an account</span>
              </button>
            </div>

            {/* Developer Credit in Card Footer */}
            <div
              className={`mt-5 pt-3 border-t text-center ${
                isDay ? 'border-slate-100' : 'border-slate-800/80'
              }`}
            >
              <div
                className={`text-[11px] font-bold ${
                  isDay ? 'text-slate-700' : 'text-slate-400'
                }`}
              >
                Developed by{' '}
                <span className={isDay ? 'text-blue-900' : 'text-blue-400'}>
                  Ethio Innovation And Research Hub
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Account Modal */}
      <CreateAccountModal
        isOpen={createAccountOpen}
        onClose={() => setCreateAccountOpen(false)}
        onAccountCreated={(name) => {
          setErrorMsg(`Account application for ${name} registered. Awaiting HR clearance.`);
        }}
      />

      {/* Forgot Password Sub-Modal */}
      {forgotPasswordOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4 text-xs animate-in fade-in zoom-in-95 text-slate-900">
            <h3 className="font-bold text-slate-900 text-base">Reset Corporate Credentials</h3>
            {resetEmailSent ? (
              <div className="space-y-3 text-center py-3">
                <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="text-slate-700 leading-relaxed">
                  A password reset link with a one-time cryptographic token has been sent to your registered email.
                </p>
                <button
                  onClick={() => {
                    setForgotPasswordOpen(false);
                    setResetEmailSent(false);
                  }}
                  className="w-full py-2 bg-blue-900 text-white rounded-xl font-bold cursor-pointer"
                >
                  Return to Login
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-slate-600 leading-relaxed">
                  Enter your official email or Corporate ID (e.g., GIG-EMP-2089). An IT Security authorization token will be generated.
                </p>
                <input
                  type="email"
                  defaultValue="amanueldem17@gmail.com"
                  placeholder="name@getasewinvestment.com"
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-slate-800 font-medium"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => setForgotPasswordOpen(false)}
                    className="w-1/2 py-2 border border-slate-200 text-slate-600 rounded-xl font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setResetEmailSent(true)}
                    className="w-1/2 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold cursor-pointer"
                  >
                    Send Reset Link
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
