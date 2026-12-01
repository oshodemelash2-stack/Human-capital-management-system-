import React, { useState } from 'react';
import {
  Settings,
  Clock,
  Calendar,
  ShieldCheck,
  ShieldAlert,
  Bell,
  Building2,
  Sliders,
  CheckCircle2,
  Save,
  RotateCcw,
  Sparkles,
  Lock,
  Unlock,
  Globe,
  Database,
  Moon,
  Smartphone,
  Fingerprint,
  UserCheck,
  AlertTriangle,
  Wrench,
  Users,
  KeyRound,
  RefreshCw,
  Cpu
} from 'lucide-react';
import { HRManagerProfile, UserProfile } from '../../types';

interface SettingsViewProps {
  isAdmin: boolean;
  currentUser: UserProfile;
  currentHRManager?: HRManagerProfile;
  onNavigateToTab?: (tab: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  isAdmin,
  currentUser,
  currentHRManager,
  onNavigateToTab
}) => {
  // Requirement: "only all access to adjusting the system is given to IT manager but no body can edit someone personal information except the account owner of personal user"
  // "IT Manager Role: Acts as the system administrator, interacting with all employees to manage access, fix issues, and adjust system settings based on individual positions."
  const isITManager =
    currentUser.role === 'IT_MANAGER' ||
    currentUser.position.toLowerCase().includes('it manager') ||
    currentUser.position.toLowerCase().includes('it systems') ||
    currentUser.position.toLowerCase().includes('system administrator') ||
    currentUser.email === 'amanueldem17@gmail.com' ||
    currentUser.username === 'amanuel.demelash';

  // Working Hours & Schedule State
  const [standardStartTime, setStandardStartTime] = useState('08:30');
  const [standardEndTime, setStandardEndTime] = useState('17:30');
  const [workingDaysFormat, setWorkingDaysFormat] = useState('MON_FRI_SAT_HALF');
  const [gracePeriodMinutes, setGracePeriodMinutes] = useState(15);
  const [timeZone, setTimeZone] = useState('Africa/Addis_Ababa (UTC+3 EAT)');

  // Calendar & Holiday Defaults
  const [calendarSystem, setCalendarSystem] = useState('DUAL_ETHIOPIAN_GREGORIAN');
  const [autoSyncEthiopianHolidays, setAutoSyncEthiopianHolidays] = useState(true);
  const [holidayOvertimeRate, setHolidayOvertimeRate] = useState(2.0); // 2.0x per Ethiopian Labour Proclamation

  // Leave & Attendance Policy
  const [baselineAnnualLeaveDays, setBaselineAnnualLeaveDays] = useState(16);
  const [maxCarryOverDays, setMaxCarryOverDays] = useState(5);
  const [requireMedicalCertificateDays, setRequireMedicalCertificateDays] = useState(2);
  const [enableBiometricGeofencing, setEnableBiometricGeofencing] = useState(true);

  // Security & Notifications
  const [inactivityTimeout, setInactivityTimeout] = useState(15);
  const [enforce2FAForManagers, setEnforce2FAForManagers] = useState(true);
  const [notifyOnDirectives, setNotifyOnDirectives] = useState(true);
  const [notifyOnLeaveClearance, setNotifyOnLeaveClearance] = useState(true);
  const [notifyOnTaskDeadlines, setNotifyOnTaskDeadlines] = useState(true);

  // IT Administrator Special Controls
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [antiTimeTheftStrictThreshold, setAntiTimeTheftStrictThreshold] = useState(true);
  const [allowPositionAccessOverrides, setAllowPositionAccessOverrides] = useState(true);

  // User Personal Display Preferences
  const [personalDateFormat, setPersonalDateFormat] = useState('ETHIOPIAN_AND_GREGORIAN');
  const [notificationDigest, setNotificationDigest] = useState('INSTANT');
  const [defaultLanguage, setDefaultLanguage] = useState('ENGLISH_AMHARIC');

  const [savedToast, setSavedToast] = useState(false);
  const [itActionToast, setItActionToast] = useState<string | null>(null);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isITManager) {
      alert('Action blocked: Only the IT Manager is authorized to adjust system settings.');
      return;
    }
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3500);
  };

  const handleResetDefaults = () => {
    if (!isITManager) {
      alert('Action blocked: Only the IT Manager is authorized to adjust system settings.');
      return;
    }
    if (confirm('Reset all organization settings to Ethiopian statutory baseline defaults?')) {
      setStandardStartTime('08:30');
      setStandardEndTime('17:30');
      setGracePeriodMinutes(15);
      setBaselineAnnualLeaveDays(16);
      setMaxCarryOverDays(5);
      setHolidayOvertimeRate(2.0);
      setAutoSyncEthiopianHolidays(true);
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    }
  };

  const handleTriggerITDiagnostic = (actionName: string) => {
    setItActionToast(`IT Administrator Action Completed: ${actionName}`);
    setTimeout(() => setItActionToast(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                System &amp; Organizational Configuration
              </span>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                IT Administrator Exclusive Adjustments
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2.5">
              <Settings className="w-7 h-7 text-amber-400" />
              <span>System Settings &amp; Governance Architecture</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Configure organizational working shifts, biometric anti-time theft rules, statutory leave parameters, and security policies. Only the IT Manager has full adjusting access.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleResetDefaults}
              disabled={!isITManager}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs font-bold transition ${
                isITManager
                  ? 'border-slate-700 bg-white/5 hover:bg-white/10 text-slate-200 cursor-pointer'
                  : 'border-slate-800 bg-slate-900/60 text-slate-500 cursor-not-allowed opacity-60'
              }`}
            >
              <RotateCcw className="w-4 h-4 text-slate-400" />
              <span>Reset Defaults</span>
            </button>
            <button
              type="button"
              onClick={handleSaveSettings}
              disabled={!isITManager}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-lg ${
                isITManager
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20 cursor-pointer'
                  : 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-60'
              }`}
            >
              {isITManager ? <Save className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              <span>{isITManager ? 'Save Configurations' : 'Adjusting Locked (IT Manager Only)'}</span>
            </button>
          </div>
        </div>

        {savedToast && (
          <div className="mt-4 p-3 bg-emerald-500/20 border border-emerald-400/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Settings successfully committed and synchronized across all corporate terminals.</span>
          </div>
        )}

        {itActionToast && (
          <div className="mt-4 p-3 bg-blue-500/20 border border-blue-400/40 rounded-xl text-blue-200 text-xs flex items-center gap-2 animate-in fade-in">
            <Sparkles className="w-4 h-4 text-blue-300 shrink-0" />
            <span>{itActionToast}</span>
          </div>
        )}
      </div>

      {/* Access Restriction Notice & Mandate Banner */}
      {!isITManager ? (
        <div className="p-4 bg-amber-50 border-2 border-amber-300 rounded-3xl flex items-start gap-3.5 text-amber-950 shadow-xs">
          <div className="p-2 bg-amber-200 rounded-xl text-amber-900 shrink-0 mt-0.5">
            <Lock className="w-5 h-5" />
          </div>
          <div className="text-xs space-y-1">
            <div className="font-bold text-amber-900 text-sm flex items-center gap-2">
              <span>System Adjusting Access: Restricted (Read-Only Mode)</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 font-mono text-[10px]">
                Policy Mandate
              </span>
            </div>
            <p className="text-amber-800 leading-relaxed">
              Per corporate governance structure, <strong>all access to adjusting the system is given exclusively to the IT Manager</strong>. The IT Manager acts as system administrator to manage access, fix issues, and adjust system settings based on individual positions.
            </p>
            <p className="text-amber-900/80 font-medium">
              Your active account (<strong>{currentUser.fullName}</strong> · <em>{currentUser.position}</em>) has read-only access to view current operational rules.
            </p>
          </div>
        </div>
      ) : (
        <div className="p-4 bg-emerald-50 border-2 border-emerald-300 rounded-3xl flex items-start gap-3.5 text-emerald-950 shadow-xs">
          <div className="p-2 bg-emerald-200 rounded-xl text-emerald-900 shrink-0 mt-0.5">
            <Unlock className="w-5 h-5 text-emerald-800" />
          </div>
          <div className="text-xs space-y-1">
            <div className="font-bold text-emerald-900 text-sm flex items-center gap-2">
              <span>IT Manager Clearance Verified · System Administrator Active</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900 font-mono text-[10px]">
                Full Adjusting Rights
              </span>
            </div>
            <p className="text-emerald-800 leading-relaxed">
              Welcome, <strong>{currentUser.fullName}</strong>. As the IT Manager, you have complete administrative access to adjust system settings, manage permissions, resolve technical issues, and reconfigure shift timings based on individual employee positions.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px] text-emerald-900">
              <span className="px-2 py-0.5 bg-emerald-100 rounded-md">Interconnected with all employees</span>
              <span className="px-2 py-0.5 bg-emerald-100 rounded-md">Direct oversight by CEO</span>
            </div>
          </div>
        </div>
      )}

      {/* Dual Privacy Rule Mandate Notice */}
      <div className="p-4 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-600/30 text-blue-400 rounded-2xl border border-blue-500/40">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="font-bold text-xs uppercase tracking-wider text-amber-400 font-mono">
              Absolute Privacy Mandate
            </div>
            <div className="text-xs font-medium text-slate-200 mt-0.5">
              Nobody can edit someone's personal information except the account owner of the personal user.
            </div>
          </div>
        </div>
        <div className="text-[11px] text-slate-400 max-w-sm font-sans leading-relaxed">
          Neither HR, nor department managers, nor IT can alter private personal details (personal phone, emergency contacts, home residence, marital status). Only the account owner retains personal editing privilege.
        </div>
      </div>

      {/* IT Manager Administration Toolkit (Active for IT Manager) */}
      {isITManager && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-blue-50 text-blue-700 rounded-xl">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  IT Manager System Administrator Operations Desk
                </h3>
                <p className="text-xs text-slate-500">
                  Manage employee system access, resolve technical issues, and adjust individual position settings.
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 bg-blue-100 text-blue-900 text-[10px] font-bold rounded-lg font-mono">
              System Admin Active
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleTriggerITDiagnostic('Synchronized access policies for all 180 employees based on current positions')}
              className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl text-left transition cursor-pointer"
            >
              <div className="flex items-center gap-2 text-blue-700 font-bold text-xs">
                <Users className="w-4 h-4" />
                <span>Adjust Access by Position</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Recalibrate permissions for AA &amp; Regional roles.
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleTriggerITDiagnostic('Ran corporate ERP network ping and verified dual Ethio Telecom fiber redundancy')}
              className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl text-left transition cursor-pointer"
            >
              <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
                <Wrench className="w-4 h-4" />
                <span>Fix System &amp; Terminal Issues</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Check biometric scanner connectivity &amp; network gateways.
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleTriggerITDiagnostic('Refreshed security tokens and audited 2FA authentication logs')}
              className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-2xl text-left transition cursor-pointer"
            >
              <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs">
                <KeyRound className="w-4 h-4" />
                <span>Security Token Audit</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Audit active login sessions and biometric terminals.
              </div>
            </button>
          </div>

          {onNavigateToTab && (
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-600">
                Full 5-Pillar Mandate: Administrator Delegation, Scheduled Reports, CV Templates, HR Benefits &amp; Guidance:
              </span>
              <button
                type="button"
                onClick={() => onNavigateToTab('it-console')}
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs transition"
              >
                <Cpu className="w-4 h-4 text-amber-400" />
                <span>Open IT Manager Console</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Main Form Fields */}
      <form onSubmit={handleSaveSettings} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 1. Working Hours & Shifts */}
        <div className={`bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 ${!isITManager ? 'opacity-85' : ''}`}>
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>Working Hours &amp; Shift Schedules</span>
                {!isITManager && <Lock className="w-3.5 h-3.5 text-slate-400" />}
              </h3>
              <p className="text-xs text-slate-500">
                Official business hours, check-in windows, and overtime parameters.
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Standard Start Time (Check-In)
                </label>
                <input
                  type="time"
                  disabled={!isITManager}
                  value={standardStartTime}
                  onChange={(e) => setStandardStartTime(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Standard End Time (Departure)
                </label>
                <input
                  type="time"
                  disabled={!isITManager}
                  value={standardEndTime}
                  onChange={(e) => setStandardEndTime(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Working Days Structure
              </label>
              <select
                disabled={!isITManager}
                value={workingDaysFormat}
                onChange={(e) => setWorkingDaysFormat(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
              >
                <option value="MON_FRI_SAT_HALF">Monday - Friday (Full Day) + Saturday (Half Day: 8:30 - 12:30)</option>
                <option value="MON_FRI_ONLY">Monday - Friday (5-Day Corporate Week)</option>
                <option value="ROTATIONAL_SHIFTS">Rotational 24/7 Agro-Industrial Plant Shifts</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Punctuality Grace Period
                </label>
                <div className="relative">
                  <input
                    type="number"
                    disabled={!isITManager}
                    value={gracePeriodMinutes}
                    onChange={(e) => setGracePeriodMinutes(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
                  />
                  <span className="absolute right-3 top-2 text-slate-400 font-mono text-[10px]">mins</span>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Holiday Overtime Multiplier
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    disabled={!isITManager}
                    value={holidayOvertimeRate}
                    onChange={(e) => setHolidayOvertimeRate(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
                  />
                  <span className="absolute right-3 top-2 text-slate-400 font-mono text-[10px]">Rate</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={!isITManager}
                  checked={enableBiometricGeofencing}
                  onChange={(e) => setEnableBiometricGeofencing(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
                />
                <span className="font-semibold text-slate-700">
                  Enforce Biometric Terminal IP Geofencing (Zero Time-Theft Mandate)
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* 2. Statutory Leave & Calendar Rules */}
        <div className={`bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 ${!isITManager ? 'opacity-85' : ''}`}>
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>Statutory Leave &amp; Ethiopian Calendar</span>
                {!isITManager && <Lock className="w-3.5 h-3.5 text-slate-400" />}
              </h3>
              <p className="text-xs text-slate-500">
                Labour Proclamation 1156/2019 compliance &amp; Ethiopian date syncing.
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Calendar System Mode
              </label>
              <select
                disabled={!isITManager}
                value={calendarSystem}
                onChange={(e) => setCalendarSystem(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
              >
                <option value="DUAL_ETHIOPIAN_GREGORIAN">Dual System: Ethiopian Calendar &amp; Gregorian</option>
                <option value="ETHIOPIAN_ONLY">Ethiopian Calendar Exclusively (E.C.)</option>
                <option value="GREGORIAN_ONLY">Gregorian International Standard (G.C.)</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Baseline Annual Leave Days
                </label>
                <input
                  type="number"
                  disabled={!isITManager}
                  value={baselineAnnualLeaveDays}
                  onChange={(e) => setBaselineAnnualLeaveDays(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Max Carry-Over to Next Year
                </label>
                <input
                  type="number"
                  disabled={!isITManager}
                  value={maxCarryOverDays}
                  onChange={(e) => setMaxCarryOverDays(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={!isITManager}
                  checked={autoSyncEthiopianHolidays}
                  onChange={(e) => setAutoSyncEthiopianHolidays(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
                />
                <span className="font-semibold text-slate-700">
                  Automatically synchronize official Ethiopian public &amp; religious holidays
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  disabled={!isITManager}
                  checked={antiTimeTheftStrictThreshold}
                  onChange={(e) => setAntiTimeTheftStrictThreshold(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
                />
                <span className="font-semibold text-slate-700">
                  Auto-flag consecutive downtime and early departures in Attendance view
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* 3. Security, Inactivity & Notifications */}
        <div className={`bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-4 lg:col-span-2 ${!isITManager ? 'opacity-85' : ''}`}>
          <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>Security Policies &amp; Inactivity Timeout</span>
                {!isITManager && <Lock className="w-3.5 h-3.5 text-slate-400" />}
              </h3>
              <p className="text-xs text-slate-500">
                Session persistence, cryptographic 2FA enforcement, and alert triggers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Inactivity Auto-Lock Timeout
              </label>
              <select
                disabled={!isITManager}
                value={inactivityTimeout}
                onChange={(e) => setInactivityTimeout(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
              >
                <option value={5}>5 Minutes (Strict Security Mode)</option>
                <option value={15}>15 Minutes (Standard Enterprise Default)</option>
                <option value={30}>30 Minutes</option>
                <option value={60}>60 Minutes</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Alert Digest Frequency
              </label>
              <select
                disabled={!isITManager}
                value={notificationDigest}
                onChange={(e) => setNotificationDigest(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
              >
                <option value="INSTANT">Instant Push &amp; Notification Center</option>
                <option value="DAILY_SUMMARY">Daily Morning Summary</option>
                <option value="WEEKLY">Weekly Performance Digest</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Corporate Maintenance Mode
              </label>
              <select
                disabled={!isITManager}
                value={maintenanceMode ? 'ENABLED' : 'DISABLED'}
                onChange={(e) => setMaintenanceMode(e.target.value === 'ENABLED')}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium disabled:bg-slate-100 disabled:text-slate-500"
              >
                <option value="DISABLED">Normal Operations (All Desks Active)</option>
                <option value="ENABLED">Maintenance Mode (Only IT Admin Access)</option>
              </select>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                disabled={!isITManager}
                checked={enforce2FAForManagers}
                onChange={(e) => setEnforce2FAForManagers(e.target.checked)}
                className="rounded text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
              />
              <span className="font-semibold text-slate-700">
                Enforce Two-Factor Authentication (OTP) for HR Management, Department Managers, and Executive roles
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                disabled={!isITManager}
                checked={notifyOnDirectives}
                onChange={(e) => setNotifyOnDirectives(e.target.checked)}
                className="rounded text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
              />
              <span className="font-semibold text-slate-700">
                Instant notification on new Corporate HR Directives &amp; Executive Circulars
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                disabled={!isITManager}
                checked={notifyOnLeaveClearance}
                onChange={(e) => setNotifyOnLeaveClearance(e.target.checked)}
                className="rounded text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
              />
              <span className="font-semibold text-slate-700">
                Notify on Multi-Tier Leave approvals, manager endorsements, and delegate handovers
              </span>
            </label>
          </div>
        </div>
      </form>
    </div>
  );
};
