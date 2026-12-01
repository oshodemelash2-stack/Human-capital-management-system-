import React, { useState } from 'react';
import { INITIAL_LEAVE_REQUESTS } from '../../data/mockData';
import { LeaveRequest, LeaveType, UserProfile } from '../../types';
import {
  CalendarDays,
  Plus,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRight,
  ShieldCheck,
  Calendar,
  AlertCircle,
  Users,
  Send,
  FileCheck2,
  Info,
  Sparkles,
  ChevronRight,
  Bell,
  HeartHandshake
} from 'lucide-react';

interface PermissionsLeaveViewProps {
  currentUser: UserProfile;
  leaveRequests?: LeaveRequest[];
  onUpdateLeaveRequests?: (leaves: LeaveRequest[]) => void;
}

interface LeaveEntitlementDetail {
  type: LeaveType;
  title: string;
  eligibleDays: number;
  usedDays: number;
  pendingDays: number;
  remainingDays: number;
  remuneration: string;
  governingProclamation: string;
  description: string;
}

export const PermissionsLeaveView: React.FC<PermissionsLeaveViewProps> = ({
  currentUser,
  leaveRequests: propRequests,
  onUpdateLeaveRequests,
}) => {
  const [localRequests, setLocalRequests] = useState<LeaveRequest[]>(INITIAL_LEAVE_REQUESTS);
  const requests = propRequests || localRequests;

  const [activeTab, setActiveTab] = useState<'requests' | 'leave-details' | 'team-notifications'>('leave-details');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  // New Request Form State
  const [leaveType, setLeaveType] = useState<LeaveType>('Annual leave');
  const [startDate, setStartDate] = useState('2026-11-10');
  const [endDate, setEndDate] = useState('2026-11-14');
  const [durationDays, setDurationDays] = useState(5);
  const [reason, setReason] = useState('');
  const [handoverColleague, setHandoverColleague] = useState('Selamawit Tadesse (Operations)');
  const [notifyTeamImmediately, setNotifyTeamImmediately] = useState(true);

  // Team Notifications List
  const [teamNotifications, setTeamNotifications] = useState([
    {
      id: 'TN-1',
      title: 'Scheduled Leave Handover Notice: Dawit Bekele',
      department: 'Corporate Human Resources',
      dates: '2026-10-22 to 2026-10-24 (3 days)',
      delegate: 'Marta Asrat (Regional HR)',
      status: 'Active Team Notice',
      timestamp: 'Today at 09:15 AM'
    },
    {
      id: 'TN-2',
      title: 'Approved Leave Coverage: Henok Tefera',
      department: 'Logistics, Fleet & Import-Export',
      dates: '2026-10-28 to 2026-10-30 (3 days)',
      delegate: 'Eng. Solomon Desta (Maintenance Lead)',
      status: 'Upcoming Coverage',
      timestamp: 'Yesterday at 14:30 PM'
    }
  ]);

  const updateRequestsList = (newReqs: LeaveRequest[]) => {
    if (onUpdateLeaveRequests) {
      onUpdateLeaveRequests(newReqs);
    } else {
      setLocalRequests(newReqs);
    }
  };

  // Detailed Leave Entitlements
  const leaveEntitlements: LeaveEntitlementDetail[] = [
    {
      type: 'Annual leave',
      title: 'Annual Statutory Leave',
      eligibleDays: 18, // 16 working days base + 1 day per 2 years service
      usedDays: 6,
      pendingDays: requests.filter((r) => r.type === 'Annual leave' && r.status.includes('Pending')).reduce((a, c) => a + c.durationDays, 0),
      remainingDays: 12,
      remuneration: '100% Full Wages & Allowances',
      governingProclamation: 'Labour Proclamation 1156/2019, Art. 76-78',
      description: 'Base entitlement of 16 working days for the first year of service plus one additional working day for every additional two years of service.'
    },
    {
      type: 'Sick leave',
      title: 'Certified Medical Sick Leave',
      eligibleDays: 180,
      usedDays: 0,
      pendingDays: requests.filter((r) => r.type === 'Sick leave' && r.status.includes('Pending')).reduce((a, c) => a + c.durationDays, 0),
      remainingDays: 180,
      remuneration: '1st Month: 100% · 2nd-3rd: 50% · 4th-6th: Unpaid',
      governingProclamation: 'Labour Proclamation 1156/2019, Art. 85-86',
      description: 'Medical certificate issued by recognized hospital or health center required for absences exceeding one workday.'
    },
    {
      type: 'Maternity / Paternity',
      title: 'Maternity & Paternity Leave',
      eligibleDays: currentUser.extendedDetails?.gender === 'Female' ? 120 : 3,
      usedDays: 0,
      pendingDays: 0,
      remainingDays: currentUser.extendedDetails?.gender === 'Female' ? 120 : 3,
      remuneration: '100% Full Pay with Post-Natal Nursing Care',
      governingProclamation: 'Labour Proclamation 1156/2019, Art. 88',
      description: 'Maternity: 30 consecutive calendar days prenatal + 90 calendar days postnatal. Paternity: 3 consecutive working days with full pay.'
    },
    {
      type: 'Emergency leave',
      title: 'Compassionate & Bereavement Leave',
      eligibleDays: 3,
      usedDays: 0,
      pendingDays: 0,
      remainingDays: 3,
      remuneration: '100% Full Wages',
      governingProclamation: 'Labour Proclamation 1156/2019, Art. 81',
      description: 'Granted upon death of spouse, descendants, ascendants, or sibling. 3 consecutive working days with full pay.'
    },
    {
      type: 'Early departure',
      title: 'Marriage & Family Special Leave',
      eligibleDays: 3,
      usedDays: 0,
      pendingDays: 0,
      remainingDays: 3,
      remuneration: '100% Full Wages',
      governingProclamation: 'Labour Proclamation 1156/2019, Art. 81(1)',
      description: '3 consecutive working days granted with full pay when an employee concludes marriage.'
    },
    {
      type: 'Remote work request',
      title: 'Approved Remote Work / Telecommuting',
      eligibleDays: 12,
      usedDays: 2,
      pendingDays: 0,
      remainingDays: 10,
      remuneration: 'Standard Salary Grade',
      governingProclamation: 'Group Digital Operations Directive 2026',
      description: 'Authorized hybrid and regional telecommuting quota approved by Department Manager.'
    }
  ];

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) return;

    const newReq: LeaveRequest = {
      id: `LEV-2026-${Date.now().toString().slice(-4)}`,
      employeeId: currentUser.id,
      employeeName: currentUser.fullName,
      department: currentUser.department,
      type: leaveType,
      startDate,
      endDate,
      durationDays: Number(durationDays),
      reason,
      status: 'Pending Manager',
      createdAt: new Date().toLocaleString() + ' EAT',
    };

    updateRequestsList([newReq, ...requests]);

    if (notifyTeamImmediately) {
      setTeamNotifications([
        {
          id: `TN-${Date.now()}`,
          title: `Advance Leave Handover Notice: ${currentUser.fullName}`,
          department: currentUser.department,
          dates: `${startDate} to ${endDate} (${durationDays} days)`,
          delegate: handoverColleague,
          status: 'Pending Executive Sign-off',
          timestamp: 'Just now'
        },
        ...teamNotifications
      ]);
    }

    setIsModalOpen(false);
    setReason('');
    setFeedbackNotice(`Leave application for ${durationDays} days (${leaveType}) submitted! Department team notified of scheduled handover.`);
    setTimeout(() => setFeedbackNotice(null), 6000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 font-mono">
              Digital Time-Off &amp; Statutory Leaves
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold font-mono">
              Labour Proclamation 1156/2019
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            Leave Management System
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            Leave Management is the process of managing employee time-offs that include applying for leave, approval, tracking the leave, updating it in the record, and notifying the team.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Apply for Leave</span>
          </button>
        </div>
      </div>

      {feedbackNotice && (
        <div className="p-3.5 bg-emerald-50 text-emerald-900 rounded-2xl text-xs flex items-center gap-2.5 border border-emerald-200 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{feedbackNotice}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('leave-details')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'leave-details'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Info className="w-4 h-4" />
          <span>Leave Details &amp; Eligible Days</span>
        </button>

        <button
          onClick={() => setActiveTab('requests')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'requests'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <CalendarDays className="w-4 h-4" />
          <span>My Leave Applications ({requests.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('team-notifications')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'team-notifications'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Bell className="w-4 h-4" />
          <span>Team Notifications &amp; Handover ({teamNotifications.length})</span>
        </button>
      </div>

      {/* =========================================================
          TAB 1: LEAVE DETAILS (Required by prompt)
          "Leave Details:- Leave Details will show you the type of leave and the number of days eligible for taking the leave."
          ========================================================= */}
      {activeTab === 'leave-details' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Header Description Card */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-5 rounded-2xl border border-blue-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-bold text-base font-display">
                  Official Leave Details &amp; Eligibility Ledger
                </span>
                <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded-full font-mono">
                  Cycle Year 2026
                </span>
              </div>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                Leave Details shows you the <strong>type of leave</strong> and the exact <strong>number of days eligible for taking the leave</strong> under statutory Ethiopian labor law and Getasew Investment Group internal policies.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-xs px-4 py-3 rounded-xl border border-white/15 text-right shrink-0">
              <span className="text-[10px] uppercase tracking-wider text-slate-300 font-bold block font-mono">
                Total Available Annual Balance
              </span>
              <span className="text-xl font-black text-amber-300 font-mono">12 Working Days</span>
            </div>
          </div>

          {/* Cards Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {leaveEntitlements.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs hover:shadow-md transition-shadow space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <span className="font-bold text-sm text-slate-900 font-display">{item.title}</span>
                    <span className="text-[10px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
                      {item.type}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  {/* Eligible vs Used vs Remaining */}
                  <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Eligible</span>
                      <span className="text-sm font-black text-slate-800 font-mono">
                        {item.eligibleDays}d
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Used</span>
                      <span className="text-sm font-black text-slate-600 font-mono">
                        {item.usedDays}d
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block text-emerald-700">Available</span>
                      <span className="text-sm font-black text-emerald-700 font-mono">
                        {item.remainingDays}d
                      </span>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-600 space-y-0.5">
                    <div>
                      <span className="font-semibold text-slate-700">Remuneration: </span>
                      <span className="font-medium text-emerald-800">{item.remuneration}</span>
                    </div>
                    <div className="text-[9px] text-slate-400 font-mono">
                      {item.governingProclamation}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Full Table View of Leave Details */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-4">
            <h3 className="font-bold text-base font-display text-slate-900">
              Statutory Leave Details &amp; Days Eligible Summary
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 font-bold text-slate-900">Type of Leave</th>
                    <th className="py-3 px-3 font-bold text-slate-900">Eligible Days</th>
                    <th className="py-3 px-3 font-bold text-slate-900">Days Taken</th>
                    <th className="py-3 px-3 font-bold text-slate-900">Pending Review</th>
                    <th className="py-3 px-3 font-bold text-slate-900">Remaining Eligible Days</th>
                    <th className="py-3 px-4 font-bold text-slate-900">Salary Remuneration &amp; Law</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {leaveEntitlements.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/60">
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        <div>{item.title}</div>
                        <span className="text-[10px] text-slate-400 font-mono">{item.type}</span>
                      </td>
                      <td className="py-3.5 px-3 font-mono font-bold text-slate-800 text-sm">
                        {item.eligibleDays} Days
                      </td>
                      <td className="py-3.5 px-3 font-mono text-slate-600">
                        {item.usedDays} Days
                      </td>
                      <td className="py-3.5 px-3 font-mono text-amber-700">
                        {item.pendingDays} Days
                      </td>
                      <td className="py-3.5 px-3 font-mono font-black text-emerald-700 text-sm">
                        <span className="bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          {item.remainingDays} Days
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        <span className="font-semibold text-slate-800 block">{item.remuneration}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{item.governingProclamation}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          TAB 2: LEAVE APPLICATIONS & TRACKING
          "managing employee time-offs that include applying for leave, approval, tracking the leave, updating it in the record"
          ========================================================= */}
      {activeTab === 'requests' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Workflow Chain */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-xs">
            <div className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">
              Official Multi-Tier Approval Chain &amp; Team Sync:
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
              <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 font-medium text-slate-200">
                1. Employee Applies
              </span>
              <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
              <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 font-medium text-slate-200">
                2. Supervisor / Regional HR Endorsement
              </span>
              <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
              <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 font-medium text-slate-200">
                3. Corporate HR Approval
              </span>
              <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
              <span className="bg-blue-800/80 px-3 py-1.5 rounded-lg border border-blue-600 font-medium text-white">
                4. Record Updated &amp; Team Notified
              </span>
            </div>
          </div>

          {/* Requests History List */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-bold font-display text-base text-slate-900">
                Leave Tracking &amp; Application History ({requests.length})
              </h2>
              <span className="text-xs text-slate-500">Auto-deducted from balance upon approval</span>
            </div>

            <div className="divide-y divide-slate-100">
              {requests.map((req) => (
                <div
                  key={req.id}
                  className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50 p-3 rounded-2xl transition-colors"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                        {req.id}
                      </span>
                      <span className="font-bold text-slate-900">{req.type}</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-600 font-medium">{req.employeeName}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <Calendar className="w-3.5 h-3.5 text-blue-700" />
                      <span className="font-medium font-mono">
                        {req.startDate} to {req.endDate} ({req.durationDays} days)
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                      {req.reason}
                    </p>

                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span>Applied on: {req.createdAt}</span>
                      {req.managerDecision && (
                        <span className="text-emerald-700 font-medium">
                          ✓ Manager Approved ({req.managerDecision.approver})
                        </span>
                      )}
                      {req.hrDecision && (
                        <span className="text-emerald-700 font-medium">
                          ✓ HR Endorsed ({req.hrDecision.approver})
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold font-mono border ${
                        req.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : req.status === 'Rejected'
                          ? 'bg-rose-50 text-rose-800 border-rose-300'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          TAB 3: TEAM NOTIFICATIONS & HANDOVER (Required by prompt)
          "notifying the team. Leave management is an essential HR function."
          ========================================================= */}
      {activeTab === 'team-notifications' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-start gap-3">
            <Bell className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-sm text-blue-900 block font-display">
                Department Team Notification &amp; Duty Handover Desk
              </span>
              <p className="text-xs text-blue-800 leading-relaxed">
                Whenever an employee applies or has their leave approved, the Leave Management System automatically broadcasts handover notifications to their immediate department colleagues. This prevents downtime, guarantees task continuity, and delegates emergency tasks.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-4">
            <h3 className="font-bold text-base font-display text-slate-900">
              Active &amp; Scheduled Leave Coverage Notices
            </h3>

            <div className="space-y-3">
              {teamNotifications.map((notif) => (
                <div
                  key={notif.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white transition-all space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-slate-900 font-display">
                      {notif.title}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold font-mono">
                      {notif.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600">
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase font-bold block">Department</span>
                      <span className="font-medium text-slate-800">{notif.department}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase font-bold block">Leave Period</span>
                      <span className="font-medium text-slate-800 font-mono">{notif.dates}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] uppercase font-bold block">Handover Delegate</span>
                      <span className="font-medium text-indigo-700">{notif.delegate}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>Broadcast Sent: {notif.timestamp}</span>
                    <span className="text-blue-700 font-sans font-semibold">Team Synchronized ✓</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Apply for Leave */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-base font-display">
                  Apply for Leave / Time-Off
                </h3>
                <p className="text-xs text-slate-500">
                  Select type of leave, check your eligible days, and designate team handover delegate.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Type of Leave (Shows Eligible Days) *
                </label>
                <select
                  value={leaveType}
                  onChange={(e) => setLeaveType(e.target.value as LeaveType)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-bold text-slate-900"
                >
                  <option value="Annual leave">Annual leave (12 Days Remaining of 18 Eligible)</option>
                  <option value="Sick leave">Sick leave (180 Days Eligible with Certificate)</option>
                  <option value="Maternity / Paternity">Maternity / Paternity (100% Remunerated)</option>
                  <option value="Emergency leave">Compassionate / Bereavement (3 Days Eligible)</option>
                  <option value="Early departure">Marriage Leave (3 Days Eligible)</option>
                  <option value="Remote work request">Remote Work Telecommuting (10 Days Remaining)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Start Date *</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">End Date *</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Number of Days *</label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  required
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-slate-800 font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Department Handover Colleague *
                </label>
                <input
                  type="text"
                  required
                  value={handoverColleague}
                  onChange={(e) => setHandoverColleague(e.target.value)}
                  placeholder="e.g. Selamawit Tadesse (Operations)"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800 font-medium"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Reason for Leave / Purpose *
                </label>
                <textarea
                  rows={3}
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="State the reason for leave in accordance with company policy..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800"
                />
              </div>

              <div className="flex items-center gap-2 p-2.5 bg-blue-50 rounded-xl border border-blue-200">
                <input
                  type="checkbox"
                  id="notifyTeam"
                  checked={notifyTeamImmediately}
                  onChange={(e) => setNotifyTeamImmediately(e.target.checked)}
                  className="rounded text-blue-700 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="notifyTeam" className="text-[11px] font-semibold text-blue-900 cursor-pointer">
                  Notify Department Team &amp; post handover alert upon submission
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold transition-colors cursor-pointer"
                >
                  Submit Leave Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
