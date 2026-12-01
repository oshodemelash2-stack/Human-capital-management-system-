import React, { useState, useEffect } from 'react';
import { GIGLogo } from '../common/GIGLogo';
import { DEMO_USERS, HR_MANAGERS } from '../../data/mockData';
import { UserProfile } from '../../types';
import gigHqImage from '../../assets/images/gig_corporate_headquarters_1791299393216.jpg';
import { CreateAccountModal } from './CreateAccountModal';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
  Copy,
  Check
} from 'lucide-react';

export interface TestAccountInfo {
  id: string;
  name: string;
  roleBadge: string;
  roleType: 'EMPLOYEE' | 'MANAGER' | 'HR_ADMIN' | 'CEO' | 'IT_MANAGER';
  department: string;
  email: string;
  password: string;
  avatarUrl: string;
  profileObj: UserProfile;
}

interface AuthPopupPageProps {
  onLoginSuccess: (user: UserProfile, isManagerDesk: boolean) => void;
  inactivityTimeoutMinutes?: number;
  failedLoginAttempts?: number;
  onRecordFailedAttempt?: () => void;
  onResetFailedAttempts?: () => void;
  sessionTimedOutNotice?: boolean;
  dynamicUsers?: UserProfile[];
}

export const AuthPopupPage: React.FC<AuthPopupPageProps> = ({
  onLoginSuccess,
  failedLoginAttempts = 0,
  onRecordFailedAttempt,
  onResetFailedAttempts,
  sessionTimedOutNotice = false,
  dynamicUsers = []
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showVoluntaryReminder, setShowVoluntaryReminder] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Lockout State
  const [localFailedAttempts, setLocalFailedAttempts] = useState(failedLoginAttempts);
  const [isLockedOut, setIsLockedOut] = useState(failedLoginAttempts >= 3);
  const [lockoutSecondsLeft, setLockoutSecondsLeft] = useState(900);

  // Sub-Modals
  const [createAccountOpen, setCreateAccountOpen] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetEmailSent, setResetEmailSent] = useState(false);

  // Standard Test Users list for voluntary reminder
  const staticTestUsers: TestAccountInfo[] = [
    {
      id: 'emp-amanuel',
      name: 'Amanuel Demelash',
      roleBadge: 'IT Manager (System Administrator)',
      roleType: 'IT_MANAGER',
      department: 'Information Technology & Systems',
      email: 'amanueldem17@gmail.com',
      password: 'gig@secure2026',
      avatarUrl: DEMO_USERS.employee.avatarUrl,
      profileObj: DEMO_USERS.employee
    },
    {
      id: 'mgr-selamawit',
      name: 'Selamawit Tadesse',
      roleBadge: 'Department Manager AA (Operations)',
      roleType: 'MANAGER',
      department: 'Operations & Engineering Management',
      email: 'selamawit.t@getasewinvestment.com',
      password: 'gig@secure2026',
      avatarUrl: DEMO_USERS.manager.avatarUrl,
      profileObj: DEMO_USERS.manager
    },
    {
      id: 'hr-dawit',
      name: 'Dawit Bekele',
      roleBadge: 'Corporate HR (Under CEO)',
      roleType: 'HR_ADMIN',
      department: 'Corporate Human Resources',
      email: 'dawit.bekele@getasewinvestment.com',
      password: 'gig@secure2026',
      avatarUrl: HR_MANAGERS.corporate_hq.avatarUrl,
      profileObj: HR_MANAGERS.corporate_hq
    },
    {
      id: 'hr-marta',
      name: 'Marta Asrat',
      roleBadge: 'Regional HR Manager',
      roleType: 'HR_ADMIN',
      department: 'Hawassa Regional Hub',
      email: 'marta.asrat@getasewinvestment.com',
      password: 'gig@secure2026',
      avatarUrl: HR_MANAGERS.regional_hawassa.avatarUrl,
      profileObj: HR_MANAGERS.regional_hawassa
    },
    {
      id: 'ceo-getasew',
      name: 'Getasew Ayalew',
      roleBadge: 'CEO & Founder',
      roleType: 'CEO',
      department: 'Executive Board',
      email: 'ceo.office@getasewinvestment.com',
      password: 'gig@secure2026',
      avatarUrl: DEMO_USERS.ceo.avatarUrl,
      profileObj: DEMO_USERS.ceo
    }
  ];

  const dynamicTestUsers: TestAccountInfo[] = dynamicUsers.map((u) => ({
    id: u.id,
    name: u.fullName,
    roleBadge: `New Staff (${u.initialAccountCreatedBy || 'IT Setup'})`,
    roleType: u.role,
    department: u.department,
    email: u.email,
    password: 'gig@secure2026',
    avatarUrl: u.avatarUrl,
    profileObj: u
  }));

  const allTestUsers = [...staticTestUsers, ...dynamicTestUsers];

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

  const handleSelectTestUser = (user: TestAccountInfo, autoLogin = false) => {
    setEmail(user.email);
    setPassword(user.password);
    setErrorMsg('');
    const isManagerDesk =
      user.roleType === 'MANAGER' || user.roleType === 'HR_ADMIN' || user.roleType === 'CEO';

    if (autoLogin) {
      onLoginSuccess(user.profileObj, isManagerDesk);
    }
  };

  const handleCopyCredentials = (user: TestAccountInfo) => {
    navigator.clipboard.writeText(`Email: ${user.email}\nPassword: ${user.password}`);
    setCopiedKey(user.id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLockedOut) return;

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPass = password.trim();

    if (!trimmedEmail || !trimmedPass) {
      setErrorMsg('Please enter both your corporate email and password.');
      return;
    }

    const matched = allTestUsers.find(
      (u) =>
        u.email.toLowerCase() === trimmedEmail ||
        u.profileObj.username.toLowerCase() === trimmedEmail
    );

    if (matched) {
      if (trimmedPass.length < 3) {
        handleFailedAttempt();
        return;
      }

      setErrorMsg('');
      setLocalFailedAttempts(0);
      if (onResetFailedAttempts) onResetFailedAttempts();

      const isManagerDesk =
        matched.roleType === 'MANAGER' ||
        matched.roleType === 'HR_ADMIN' ||
        matched.roleType === 'CEO';

      onLoginSuccess(matched.profileObj, isManagerDesk);
    } else {
      if (trimmedEmail.includes('@') && trimmedPass.length >= 4) {
        const customUser: UserProfile = {
          ...DEMO_USERS.employee,
          email: trimmedEmail,
          fullName: trimmedEmail.split('@')[0].replace('.', ' ').toUpperCase(),
          username: trimmedEmail.split('@')[0],
          role: 'EMPLOYEE'
        };
        onLoginSuccess(customUser, false);
      } else {
        handleFailedAttempt();
      }
    }
  };

  const handleFailedAttempt = () => {
    const nextAttempts = localFailedAttempts + 1;
    setLocalFailedAttempts(nextAttempts);
    if (onRecordFailedAttempt) onRecordFailedAttempt();

    if (nextAttempts >= 3) {
      setIsLockedOut(true);
      setLockoutSecondsLeft(900);
      setErrorMsg('');
    } else {
      setErrorMsg(
        `Invalid email or password. Attempt ${nextAttempts} of 3. Three failed attempts will temporarily lock your account.`
      );
    }
  };

  const formatLockoutTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-4 sm:p-6 overflow-y-auto selection:bg-amber-500/20 selection:text-amber-900">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <img
          src={gigHqImage}
          alt="Getasew Investment Group Headquarters"
          className="w-full h-full object-cover filter brightness-[0.34] contrast-110 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/90 to-blue-950/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)]" />
      </div>

      {/* Floating Top Brand Identity Indicator */}
      <div className="fixed top-4 left-4 sm:left-8 z-10 flex items-center gap-3 text-white">
        <GIGLogo size="sm" showText={false} />
        <div className="flex flex-col">
          <span className="font-bold text-xs sm:text-sm tracking-wide font-mono text-amber-400">
            GETASEW INVESTMENT GROUP
          </span>
          <span className="text-[10px] text-slate-300 font-serif italic">
            “People First” · Corporate Portal
          </span>
        </div>
      </div>

      {/* Unified Sign-In Card */}
      <div className="relative z-20 w-full max-w-xl bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-6 sm:p-8 my-10 border border-slate-200 ring-4 ring-blue-950/15">
        {/* Top Accent Bar */}
        <div
          className="h-2 w-full -mt-6 sm:-mt-8 -mx-6 sm:-mx-8 rounded-t-3xl mb-6 bg-gradient-to-r from-blue-900 via-indigo-900 to-amber-500"
          style={{ width: 'calc(100% + 3rem)' }}
        />

        {/* Card Header & Brand Logo */}
        <div className="text-center space-y-2 mb-6">
          <div className="flex justify-center mb-1">
            <GIGLogo size="md" variant="full" />
          </div>

          <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900 tracking-tight">
            Sign In to Your Account
          </h1>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Enter your corporate email and password. Your workspace opens automatically based on your role.
          </p>
        </div>

        {/* Session Timeout Notice if triggered */}
        {sessionTimedOutNotice && (
          <div className="mb-4 p-3.5 bg-amber-50 border border-amber-300 rounded-2xl flex items-start gap-3 text-xs text-amber-900">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block">Session Timed Out for Inactivity</span>
              <span>Your session was locked to protect employee data. Please sign in again below.</span>
            </div>
          </div>
        )}

        {/* Lockout Screen */}
        {isLockedOut ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center space-y-4 my-2">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-red-900 text-base">Account Access Locked</h3>
              <p className="text-xs text-red-700 max-w-sm mx-auto mt-1">
                Too many failed login attempts were detected. Access is temporarily paused.
              </p>
            </div>
            <div className="bg-white p-3 rounded-xl border border-red-200 inline-block font-mono text-sm font-bold text-red-950 tabular-nums">
              Cooldown Remaining: {formatLockoutTime(lockoutSecondsLeft)}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsLockedOut(false);
                  setLocalFailedAttempts(0);
                  if (onResetFailedAttempts) onResetFailedAttempts();
                }}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors shadow-xs"
              >
                Reset Lockout
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Voluntary Account Reminder */}
            {showVoluntaryReminder ? (
              <div className="rounded-2xl p-4 mb-6 border bg-slate-50 border-slate-200 animate-in fade-in duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-2.5 mb-3 border-slate-200">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-blue-900 text-white flex items-center justify-center">
                      <KeyRound className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-900">
                        Account Reminder ({allTestUsers.length} Accounts)
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        Click Fill Inputs to load credentials or Log In directly.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowVoluntaryReminder(false)}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors w-fit"
                  >
                    <EyeOff className="w-3 h-3 text-slate-500" />
                    <span>Hide</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
                  {allTestUsers.map((testUser) => {
                    const isSelected = email.toLowerCase() === testUser.email.toLowerCase();

                    return (
                      <div
                        key={testUser.id}
                        className={`p-2.5 rounded-xl border transition-all text-left flex flex-col justify-between ${
                          isSelected
                            ? 'bg-white border-blue-600 ring-2 ring-blue-500/20'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={testUser.avatarUrl}
                              alt={testUser.name}
                              className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0">
                              <span className="font-bold text-xs text-slate-900 truncate block">
                                {testUser.name}
                              </span>
                              <span className="text-[10px] font-medium text-blue-800 block truncate">
                                {testUser.roleBadge}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopyCredentials(testUser)}
                            className="p-1 text-slate-400 hover:text-slate-700 rounded-md transition-colors cursor-pointer shrink-0"
                            title="Copy email and password"
                          >
                            {copiedKey === testUser.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>

                        <div className="bg-slate-50 rounded-lg p-1.5 border border-slate-100 text-[10px] space-y-0.5 mb-2 font-mono">
                          <div className="text-slate-600 truncate flex items-center justify-between">
                            <span className="text-slate-400">Email:</span>
                            <span className="font-bold text-slate-800 select-all truncate max-w-[150px]">
                              {testUser.email}
                            </span>
                          </div>
                          <div className="text-slate-600 truncate flex items-center justify-between">
                            <span className="text-slate-400">Password:</span>
                            <span className="text-slate-700 font-semibold">{testUser.password}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5 mt-auto">
                          <button
                            type="button"
                            onClick={() => handleSelectTestUser(testUser, false)}
                            className="py-1 px-2 text-[11px] font-bold rounded-lg border bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700 transition-colors cursor-pointer text-center"
                          >
                            Fill Inputs
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSelectTestUser(testUser, true)}
                            className="py-1 px-2 text-[11px] font-bold rounded-lg text-white bg-blue-900 hover:bg-blue-800 transition-colors cursor-pointer text-center flex items-center justify-center gap-1"
                          >
                            <span>Log In</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mb-5 p-3 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-xl bg-blue-900 flex items-center justify-center text-white shrink-0">
                    <KeyRound className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">
                      Unified Corporate Sign-In
                    </span>
                    <span className="text-[11px] text-slate-500 block">
                      Authorized personnel only · Role-based access
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowVoluntaryReminder(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border bg-white hover:bg-slate-100 text-slate-700 border-slate-300 transition-all cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-blue-700" />
                  <span>Show Account Reminder (Voluntary)</span>
                </button>
              </div>
            )}

            {/* Single Sign-In Form */}
            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs flex items-center gap-2 border border-red-200">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* User Email Field */}
              <div className="space-y-1.5">
                <label className="block font-bold text-slate-800 text-xs flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-blue-800" />
                    <span>Email or Username</span>
                  </span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your corporate email or username"
                    className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-300 focus:border-blue-800 focus:ring-2 focus:ring-blue-700/15 rounded-xl px-3.5 py-2.5 text-slate-900 text-xs outline-none transition-all pl-10 font-medium"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <label className="block font-bold text-slate-800 text-xs flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-blue-800" />
                    <span>Password</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setForgotPasswordOpen(true)}
                    className="text-[11px] hover:underline font-semibold cursor-pointer text-blue-800"
                  >
                    Forgot password?
                  </button>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter account password"
                    className="w-full bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-300 focus:border-blue-800 focus:ring-2 focus:ring-blue-700/15 rounded-xl px-3.5 py-2.5 text-slate-900 text-xs outline-none transition-all pl-10 pr-10 font-medium"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded cursor-pointer w-3.5 h-3.5 text-blue-800 focus:ring-blue-700"
                  />
                  <span className="font-medium text-slate-700">Remember credentials on this browser</span>
                </label>
              </div>

              {/* Single Unified Sign In Button */}
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 hover:from-blue-950 hover:to-slate-950 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-3"
              >
                <KeyRound className="w-4 h-4 text-amber-400" />
                <span>Sign In</span>
              </button>
            </form>

            {/* Bottom Actions */}
            <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <span>New employee?</span>
                <button
                  type="button"
                  onClick={() => setCreateAccountOpen(true)}
                  className="font-bold hover:underline cursor-pointer text-blue-800"
                >
                  Create an account
                </button>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                <span>Ethiopian Proclamation No. 1156/2019</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Forgot Password Modal */}
      {forgotPasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-base text-slate-900">Reset Corporate Password</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Enter your corporate email. A password reset link and temporary security OTP will be dispatched to your registered address.
            </p>
            {resetEmailSent ? (
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs flex items-center gap-2 border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Reset link has been dispatched to <strong>{email}</strong>!
                </span>
              </div>
            ) : (
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter corporate email"
                className="w-full border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-blue-600"
              />
            )}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setForgotPasswordOpen(false);
                  setResetEmailSent(false);
                }}
                className="px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-800 cursor-pointer"
              >
                Close
              </button>
              {!resetEmailSent && (
                <button
                  type="button"
                  onClick={() => setResetEmailSent(true)}
                  className="px-4 py-1.5 text-xs font-bold bg-blue-700 hover:bg-blue-800 text-white rounded-xl cursor-pointer shadow-xs"
                >
                  Send Reset Link
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create Account Modal */}
      {createAccountOpen && (
        <CreateAccountModal
          isOpen={createAccountOpen}
          onClose={() => setCreateAccountOpen(false)}
          onAccountCreated={(_newAccName) => {
            setCreateAccountOpen(false);
          }}
        />
      )}
    </div>
  );
};
