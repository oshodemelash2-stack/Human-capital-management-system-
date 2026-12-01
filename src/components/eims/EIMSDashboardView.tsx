import React from 'react';
import { UserProfile, JobTask, LeaveRequest, WorkReport, NotificationAlert } from '../../types';
import { COMPANY_NOTICES } from '../../data/mockData';
import {
  FileText,
  CalendarCheck,
  ClipboardList,
  CalendarDays,
  ArrowRight,
  Bell,
  ShieldCheck,
  ClipboardCheck,
  Wallet,
  PiggyBank,
  Briefcase,
  Library,
  CreditCard,
  Clock,
  User,
  MessageSquare,
  GraduationCap,
  Gift
} from 'lucide-react';

interface EIMSDashboardViewProps {
  currentUser: UserProfile;
  onNavigateToTab: (tabId: string) => void;
  tasks: JobTask[];
  leaveRequests: LeaveRequest[];
  reports: WorkReport[];
  notifications?: NotificationAlert[];
}

export const EIMSDashboardView: React.FC<EIMSDashboardViewProps> = ({
  currentUser,
  onNavigateToTab,
  tasks,
  leaveRequests,
  reports: _reports,
  notifications = [],
}) => {
  const pendingTasks = tasks.filter((t) => t.status !== 'Completed');
  const pendingLeaves = leaveRequests.filter((l) => l.status.includes('Pending'));

  const userAlerts = notifications.filter((a) => {
    if (a.targetUserId && a.targetUserId !== currentUser.id) return false;
    if (a.targetRole && !a.targetRole.includes(currentUser.role)) return false;
    return true;
  });
  const unreadAlerts = userAlerts.filter((a) => !a.read);
  const urgentAlerts = userAlerts.filter((a) => a.urgency === 'CRITICAL' || a.urgency === 'URGENT');

  return (
    <div className="space-y-8">
      {/* Top Welcome & Quick Actions Hero */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-700/50 text-blue-200 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-300" />
              <span>Getasew Investment Group · EIMS Corporate Portal</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Welcome back, {currentUser.fullName}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm">
              {currentUser.position} · {currentUser.department} (Member since {currentUser.memberSince})
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/15">
            <div className="text-center">
              <span className="text-xs text-slate-300 block">Q3 KPI &amp; KBI Score</span>
              <span className="text-2xl font-extrabold font-display text-amber-400 tabular-nums font-mono">
                95.5%
              </span>
              <span className="text-[10px] text-emerald-300 block">Tier A Qualified</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="text-center">
              <span className="text-xs text-slate-300 block">Status</span>
              <span className="text-sm font-bold text-white block mt-1">Permanent</span>
              <span className="text-[10px] text-blue-200 font-mono">{currentUser.id}</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="pt-4 border-t border-white/15">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-2.5">
            QUICK ACTIONS
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <button
              onClick={() => onNavigateToTab('notifications')}
              className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
            >
              <Bell className="w-3.5 h-3.5 text-slate-950" />
              <span>Notification Center ({unreadAlerts.length})</span>
            </button>
            <button
              onClick={() => onNavigateToTab('financial-loans')}
              className="px-3.5 py-2 rounded-xl bg-amber-500/25 hover:bg-amber-500/35 text-amber-100 border border-amber-400/40 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Wallet className="w-3.5 h-3.5" />
              <span>Request Loan</span>
            </button>
            <button
              onClick={() => onNavigateToTab('financial-savings')}
              className="px-3.5 py-2 rounded-xl bg-emerald-500/25 hover:bg-emerald-500/35 text-emerald-100 border border-emerald-400/40 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <PiggyBank className="w-3.5 h-3.5" />
              <span>Apply for GIG Savings</span>
            </button>
            <button
              onClick={() => onNavigateToTab('clearance')}
              className="px-3.5 py-2 rounded-xl bg-amber-500/25 hover:bg-amber-500/35 text-amber-200 border border-amber-500/40 font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>Employee Clearance</span>
            </button>
            <button
              onClick={() => onNavigateToTab('recruitment')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Jobs &amp; Internships</span>
            </button>
            <button
              onClick={() => onNavigateToTab('library')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Library className="w-3.5 h-3.5" />
              <span>GIG Library</span>
            </button>
            <button
              onClick={() => onNavigateToTab('payslips')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>Payslips</span>
            </button>
            <button
              onClick={() => onNavigateToTab('attendance')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Attendance &amp; Shifts</span>
            </button>
            <button
              onClick={() => onNavigateToTab('reports')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Submit Report</span>
            </button>
            <button
              onClick={() => onNavigateToTab('leave')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Request Leave</span>
            </button>
            <button
              onClick={() => onNavigateToTab('profile')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>My Profile &amp; CV</span>
            </button>
            <button
              onClick={() => onNavigateToTab('grievance')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Comments &amp; Surveys</span>
            </button>
            <button
              onClick={() => onNavigateToTab('training')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Training &amp; Requests</span>
            </button>
            <button
              onClick={() => onNavigateToTab('benefits')}
              className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Gift className="w-3.5 h-3.5" />
              <span>Benefits</span>
            </button>
          </div>
        </div>
      </div>

      {/* Real-time Alert Digest for Current User */}
      {userAlerts.length > 0 && (
        <div className="bg-amber-50/70 border border-amber-200/90 rounded-2xl p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-800 flex items-center justify-center shrink-0">
              <Bell className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-xs sm:text-sm">
                  Active Alerts for {currentUser.fullName}
                </span>
                {unreadAlerts.length > 0 && (
                  <span className="bg-amber-500 text-slate-950 font-mono font-bold text-[10px] px-2 py-0.5 rounded-full">
                    {unreadAlerts.length} Unread
                  </span>
                )}
                {urgentAlerts.length > 0 && (
                  <span className="bg-red-100 text-red-800 font-bold text-[10px] px-2 py-0.5 rounded-full border border-red-200">
                    {urgentAlerts.length} Critical Deadlines
                  </span>
                )}
              </div>
              <p className="text-slate-600 text-xs mt-0.5">
                {userAlerts[0]?.title}: {userAlerts[0]?.message.slice(0, 95)}...
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateToTab('notifications')}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-2xs"
          >
            <span>Review in Notification Center</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 4 Overview Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          onClick={() => onNavigateToTab('tasks')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-blue-400 transition-colors cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Pending Job Tasks</span>
            <CalendarCheck className="w-4 h-4 text-blue-700" />
          </div>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono-tabular">
            {pendingTasks.length} Active
          </div>
          <span className="text-[11px] text-blue-700 font-medium flex items-center gap-1">
            <span>View Schedule</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        <div
          onClick={() => onNavigateToTab('leave')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-emerald-400 transition-colors cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Leave Applications</span>
            <CalendarDays className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono-tabular">
            {pendingLeaves.length} In Review
          </div>
          <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
            <span>Track Status</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        <div
          onClick={() => onNavigateToTab('reports')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-amber-400 transition-colors cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Report Remainder</span>
            <ClipboardList className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold font-display text-amber-600 font-mono-tabular">
            Due in 48h
          </div>
          <span className="text-[11px] text-amber-700 font-medium flex items-center gap-1">
            <span>Prepare Report</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        <div
          onClick={() => onNavigateToTab('contract')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-purple-400 transition-colors cursor-pointer space-y-1"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Contract Terms</span>
            <FileText className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono-tabular">
            Grade VII
          </div>
          <span className="text-[11px] text-purple-700 font-medium flex items-center gap-1">
            <span>Review Contract</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Main Grid: Active Tasks & Company Notices */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Priority Tasks */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-bold font-display text-base text-slate-900">
              Assigned Job Tasks & Deadlines
            </h2>
            <button
              onClick={() => onNavigateToTab('tasks')}
              className="text-xs font-semibold text-blue-700 hover:text-blue-900"
            >
              View All ({tasks.length})
            </button>
          </div>

          <div className="space-y-3">
            {tasks.slice(0, 3).map((t) => (
              <div
                key={t.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-slate-400 font-bold">{t.id}</span>
                    <span className="font-bold text-slate-900">{t.title}</span>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                      t.priority === 'High'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {t.priority}
                  </span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-1">{t.description}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>Deadline: {t.deadline}</span>
                  <span className="font-semibold text-blue-800">{t.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Company Notices & Announcements */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-bold font-display text-base text-slate-900">
              Corporate Notices & Directives
            </h2>
            <Bell className="w-4 h-4 text-blue-700" />
          </div>

          <div className="space-y-3">
            {COMPANY_NOTICES.map((n) => (
              <div
                key={n.id}
                className={`p-3.5 rounded-xl border space-y-1 text-xs ${
                  n.isUrgent
                    ? 'border-amber-300 bg-amber-50/60'
                    : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-semibold text-[10px] px-2 py-0.2 rounded uppercase tracking-wider ${
                      n.isUrgent
                        ? 'bg-amber-200 text-amber-900 font-bold'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {n.category}
                  </span>
                  <span className="text-slate-400 font-mono text-[10px]">{n.date}</span>
                </div>

                <h3 className="font-bold text-slate-900 text-xs mt-1">{n.title}</h3>
                <p className="text-slate-600 leading-relaxed text-[11px]">{n.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
