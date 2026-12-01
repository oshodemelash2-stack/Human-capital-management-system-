import React, { useState, useEffect } from 'react';
import { GIGLogo } from '../common/GIGLogo';
import { DEMO_USERS, HR_MANAGERS } from '../../data/mockData';
import { UserProfile } from '../../types';
import { CreateAccountModal } from './CreateAccountModal';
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
  Sparkles,
  X
} from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile, isManagerDesk: boolean) => void;
  inactivityTimeoutMinutes?: number;
  failedLoginAttempts?: number;
  onRecordFailedAttempt?: () => void;
  onResetFailedAttempts?: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  inactivityTimeoutMinutes = 15,
  failedLoginAttempts = 0,
  onRecordFailedAttempt,
  onResetFailedAttempts
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showVoluntaryReminder, setShowVoluntaryReminder] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Security & 2FA State
  const [requires2FA, setRequires2FA] = useState(false);
  const [twoFactorMethod, setTwoFactorMethod] = useState<'SMS_OTP' | 'EMAIL_OTP'>('SMS_OTP');
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [resendTimer, setResendTimer] = useState(45);

  const [selectedUserKey, setSelectedUserKey] = useState<string>('employee');
  const [errorMsg, setErrorMsg] = useState('');

  // Lockout State
  const [localFailedAttempts, setLocalFailedAttempts] = useState<number>(failedLoginAttempts);
  const [isLockedOut, setIsLockedOut] = useState<boolean>(false);
  const [lockoutSecondsLeft, setLockoutSecondsLeft] = useState<number>(0);

  // Modals
  const [createAccountOpen, setCreateAccountOpen] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);

  // Countdown timer for lockout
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

  // Resend OTP timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (requires2FA && resendTimer > 0) {
      timer = setInterval(() => {
        setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [requires2FA, resendTimer]);

  if (!isOpen) return null;

  const accountPool: Array<{ key: string; profile: UserProfile; isManagerDesk: boolean; subtitle: string }> = [
    { key: 'employee', profile: DEMO_USERS.employee, isManagerDesk: false, subtitle: 'IT Manager / SysAdmin' },
    { key: 'manager', profile: DEMO_USERS.manager, isManagerDesk: true, subtitle: 'Department Manager AA' },
    { key: 'hr', profile: HR_MANAGERS.corporate_hq, isManagerDesk: true, subtitle: 'Corporate HR' },
    { key: 'ceo', profile: DEMO_USERS.ceo, isManagerDesk: true, subtitle: 'CEO & Founder' },
  ];

  const matchedAccount =
    accountPool.find(
      (a) =>
        a.profile.username.toLowerCase() === username.trim().toLowerCase() ||
        a.profile.email.toLowerCase() === username.trim().toLowerCase()
    ) ||
    accountPool.find((a) => a.key === selectedUserKey) ||
    accountPool[0];

  const handleQuickSelect = (key: string) => {
    setSelectedUserKey(key);
    const entry = accountPool.find((a) => a.key === key);
    if (entry) {
      setUsername(entry.profile.email);
      setPassword('gig@secure2026');
      setErrorMsg('');
    }
  };

  const handleSimulateFailedAttempt = () => {
    const nextAttempts = localFailedAttempts + 1;
    setLocalFailedAttempts(nextAttempts);
    if (onRecordFailedAttempt) onRecordFailedAttempt();

    if (nextAttempts >= 3) {
      setIsLockedOut(true);
      setLockoutSecondsLeft(900);
      setErrorMsg('');
    } else {
      setErrorMsg(`Invalid credentials. Attempt ${nextAttempts} of 3. Many login attempts will lock your account.`);
    }
  };

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLockedOut) return;

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Please enter both your corporate email/username and password.');
      return;
    }

    setRequires2FA(true);
    setOtpError('');
    setResendTimer(45);
    setOtpCode('');
  };

  const handleVerify2FA = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode !== '2026' && otpCode !== '1234' && otpCode.length !== 6) {
      setOtpError('Invalid OTP code. Please enter 2026 or click Fill Demo Code.');
      return;
    }

    setLocalFailedAttempts(0);
    if (onResetFailedAttempts) onResetFailedAttempts();

    onLoginSuccess(matchedAccount.profile, matchedAccount.isManagerDesk);
  };

  const formatLockoutTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 font-bold p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title & Brand Header */}
        <div className="text-center space-y-2 mb-6">
          <GIGLogo className="justify-center" size="lg" variant="full" />
          <div className="pt-1">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-700 font-mono">
              Getasew Investment Group
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Sign In to Your Account
            </h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-0.5">
              Unified corporate sign-in for all staff, managers, and HR personnel
            </p>
          </div>
        </div>

        {/* Lockout Warning Banner */}
        {isLockedOut ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center space-y-3 my-4">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-red-900 text-base">Account Locked Out</h3>
              <p className="text-xs text-red-700 max-w-sm mx-auto leading-relaxed">
                Security Policy Enforcement: <strong>Many Login Attempts Lockout</strong> has been triggered due to 3 consecutive failed login attempts.
              </p>
            </div>
            <div className="bg-white/80 p-3 rounded-xl border border-red-200 inline-block font-mono text-sm font-bold text-red-950">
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
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold cursor-pointer transition-colors shadow-xs"
              >
                Reset Lockout (Security Test)
              </button>
            </div>
          </div>
        ) : !requires2FA ? (
          <>
            {/* Quick Voluntary Account Selector */}
            {showVoluntaryReminder ? (
              <div className="border rounded-xl p-3 mb-4 space-y-2 bg-slate-50 border-slate-200">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 pb-1 border-b border-slate-200/60">
                  <span className="font-bold text-slate-700">VOLUNTARY ACCOUNT REMINDER:</span>
                  <button
                    type="button"
                    onClick={() => setShowVoluntaryReminder(false)}
                    className="text-[10px] text-slate-500 hover:text-slate-800 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <EyeOff className="w-3 h-3 text-slate-400" />
                    <span>Hide</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {accountPool.map((acc) => (
                    <button
                      key={acc.key}
                      type="button"
                      onClick={() => handleQuickSelect(acc.key)}
                      className={`p-2.5 rounded-lg text-left transition-all border cursor-pointer ${
                        selectedUserKey === acc.key
                          ? 'bg-white border-blue-600 text-slate-900 font-bold ring-2 ring-blue-500/20'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="font-bold text-slate-900">{acc.profile.fullName}</div>
                      <div className="text-[10px] text-blue-700 font-medium">{acc.subtitle}</div>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mb-4 p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-slate-400" />
                  <span>Account privacy active</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowVoluntaryReminder(true)}
                  className="px-2.5 py-1 text-[11px] font-bold rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer flex items-center gap-1"
                >
                  <Eye className="w-3 h-3 text-blue-600" />
                  <span>Show Account Reminder (Voluntary)</span>
                </button>
              </div>
            )}

            {/* Unified Login Form */}
            <form onSubmit={handleInitialSubmit} className="space-y-4 text-xs">
              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-700 rounded-lg text-xs flex items-center gap-2 border border-red-200">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-700" />
                  <span>Email or Username</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your corporate email or username"
                    className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:outline-blue-600 pl-9 font-medium"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-blue-700" />
                  <span>Password</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-slate-800 text-xs focus:ring-2 focus:ring-blue-500/20 focus:outline-blue-600 pl-9 pr-9 font-medium"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setForgotPasswordOpen(true)}
                  className="text-blue-700 hover:text-blue-800 hover:underline font-semibold cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer mt-2 text-white bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 hover:from-blue-950 hover:to-slate-950"
              >
                <KeyRound className="w-4 h-4 text-amber-400" />
                <span>Sign In</span>
              </button>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={handleSimulateFailedAttempt}
                  className="text-[10px] text-slate-400 hover:text-red-600 flex items-center gap-1 cursor-pointer transition-colors"
                  title="Simulate failed login attempt to test lockout"
                >
                  <AlertTriangle className="w-3 h-3 text-amber-500" />
                  <span>Test Failed Attempt ({localFailedAttempts}/3)</span>
                </button>

                <span className="text-[10px] text-slate-400 font-mono">
                  Timeout: {inactivityTimeoutMinutes}m Inactivity
                </span>
              </div>
            </form>
          </>
        ) : (
          /* Step 2: Two-Factor Authentication */
          <form onSubmit={handleVerify2FA} className="space-y-4 text-xs">
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 space-y-3 text-center">
              <div className="w-12 h-12 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center mx-auto shadow-inner">
                {twoFactorMethod === 'SMS_OTP' ? (
                  <Smartphone className="w-6 h-6" />
                ) : (
                  <Mail className="w-6 h-6" />
                )}
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 text-base">Two-Factor Authentication (2FA)</h3>
                <p className="text-slate-600 text-xs leading-relaxed max-w-sm mx-auto">
                  A verification code was dispatched to the registered security channel of{' '}
                  <strong className="text-slate-900">{matchedAccount.profile.fullName}</strong>.
                </p>
              </div>

              <div className="inline-flex items-center bg-white border border-slate-200 rounded-xl p-1 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setTwoFactorMethod('SMS_OTP')}
                  className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer ${
                    twoFactorMethod === 'SMS_OTP'
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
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
                      ? 'bg-blue-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Mail className="w-3 h-3" />
                  <span>Email (OTP)</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 pt-1">
                <span className="text-[11px] text-blue-800 font-mono bg-blue-100/60 px-2 py-0.5 rounded">
                  Demo Code: <strong className="text-blue-900">2026</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setOtpCode('2026')}
                  className="text-[10px] text-blue-700 hover:underline font-bold cursor-pointer"
                >
                  [Fill Demo Code]
                </button>
              </div>
            </div>

            {otpError && (
              <div className="p-2.5 bg-red-50 text-red-700 rounded-xl text-xs flex items-center gap-2 border border-red-200">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{otpError}</span>
              </div>
            )}

            <div>
              <label className="block font-semibold text-slate-700 mb-1 text-center">
                Enter 4-Digit or 6-Digit OTP Code
              </label>
              <input
                type="text"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="2026"
                autoFocus
                className="w-full text-center tracking-widest text-xl font-bold font-mono border border-slate-300 rounded-xl py-2.5 text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:outline-blue-600"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Expires in {resendTimer}s</span>
              <button
                type="button"
                disabled={resendTimer > 0}
                onClick={() => setResendTimer(45)}
                className="text-blue-700 hover:underline disabled:text-slate-400 font-medium cursor-pointer"
              >
                Resend Code
              </button>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setRequires2FA(false)}
                className="w-1/2 py-2.5 border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 font-bold cursor-pointer transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                className="w-1/2 py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-sm transition-colors"
              >
                <span>Verify &amp; Enter</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => setCreateAccountOpen(true)}
            className="text-xs font-bold text-amber-800 hover:text-amber-900 hover:underline cursor-pointer inline-flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>New to GIG ? Create an account</span>
          </button>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-200 space-y-2">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
            <span>MANDATORY SECURITY FEATURES ACTIVE:</span>
            <span className="text-emerald-700 font-mono text-[9px] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
              ISO/IEC 27001
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Two-factor authentication (SMS / Email OTP)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>Session timeout after inactivity ({inactivityTimeoutMinutes}m)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Many login attempt lockout (3 attempts)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-600 shrink-0" />
              <span>Role-based access &amp; subordinate privacy control</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 text-center">
          <div className="text-[11px] font-bold text-slate-700">
            Developed by <span className="text-amber-800">Ethio Innovation And Research Hub</span>
          </div>
        </div>
      </div>

      {/* Create Account Modal */}
      <CreateAccountModal
        isOpen={createAccountOpen}
        onClose={() => setCreateAccountOpen(false)}
        onAccountCreated={(name) => {
          setErrorMsg(`Account application for ${name} registered. Awaiting HR authorization.`);
        }}
      />

      {/* Forgot Password Sub-Modal */}
      {forgotPasswordOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/80 p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4 text-xs">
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
