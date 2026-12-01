import React, { useState } from 'react';
import { UserProfile, LeaveRequest, WorkReport } from '../../types';
import { INITIAL_LEAVE_REQUESTS, INITIAL_REPORTS } from '../../data/mockData';
import {
  Users2,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
  Award,
  GraduationCap,
  Sparkles,
  BarChart3,
  Calendar
} from 'lucide-react';

interface ManagerDashboardViewProps {
  currentUser: UserProfile;
  onNavigateToTab: (tabId: string) => void;
}

export const ManagerDashboardView: React.FC<ManagerDashboardViewProps> = ({ currentUser, onNavigateToTab }) => {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(INITIAL_LEAVE_REQUESTS);
  const [reports, setReports] = useState<WorkReport[]>(INITIAL_REPORTS);
  const [approvalFeedback, setApprovalFeedback] = useState<string | null>(null);

  // Handle Manager Approvals
  const handleApproveLeave = (id: string) => {
    setLeaveRequests(
      leaveRequests.map((r) =>
        r.id === id
          ? {
              ...r,
              status: 'Pending HR',
              managerDecision: {
                approved: true,
                date: new Date().toISOString().split('T')[0],
                approver: currentUser.fullName,
                comment: 'Approved by Department Manager. Forwarded to HR.',
              },
            }
          : r
      )
    );
    setApprovalFeedback(`Leave request ${id} endorsed and forwarded to HR Admin.`);
    setTimeout(() => setApprovalFeedback(null), 4000);
  };

  const handleRejectLeave = (id: string) => {
    setLeaveRequests(
      leaveRequests.map((r) =>
        r.id === id
          ? {
              ...r,
              status: 'Rejected',
              managerDecision: {
                approved: false,
                date: new Date().toISOString().split('T')[0],
                approver: currentUser.fullName,
                comment: 'Operational coverage constraint; request rejected.',
              },
            }
          : r
      )
    );
    setApprovalFeedback(`Leave request ${id} rejected.`);
    setTimeout(() => setApprovalFeedback(null), 4000);
  };

  // Team KPI Heatmap Data (Page 7: Team KPI heatmap)
  const teamHeatmapData = [
    { name: 'Amanuel Demelash', role: 'Senior IT Systems Lead', q1: 94, q2: 96, q3: 98, status: 'Top Performer' },
    { name: 'Eng. Solomon Desta', role: 'Engineering Head', q1: 91, q2: 92, q3: 94, status: 'Exceeds Standard' },
    { name: 'Henok Tefera', role: 'Head of Logistics', q1: 88, q2: 89, q3: 91, status: 'Exceeds Standard' },
    { name: 'Tsegaye Hailu', role: 'Factory Manager', q1: 86, q2: 88, q3: 90, status: 'Meets Standard' },
    { name: 'Marta Asrat', role: 'Regional HR Hawassa', q1: 89, q2: 91, q3: 92, status: 'Exceeds Standard' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">Department Governance</span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            Manager Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Supervisory oversight for department managers and executive committee (Page 7 of GIG specification)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200">
            Manager: {currentUser.fullName}
          </span>
        </div>
      </div>

      {approvalFeedback && (
        <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs flex items-center gap-2 border border-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{approvalFeedback}</span>
        </div>
      )}

      {/* 4 Metric Cards from Page 7:
          • Team KPI heatmap
          • Pending approvals (leave, reports, permissions)
          • Top performers this quarter
          • Team training completion %
      */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 block">Pending Approvals</span>
          <div className="text-2xl font-bold font-display text-amber-600 font-mono-tabular mt-1">
            {leaveRequests.filter((r) => r.status === 'Pending Manager').length} Requests
          </div>
          <span className="text-[10px] text-slate-400">Requires your signature</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 block">Top Performers (&gt;95%)</span>
          <div className="text-2xl font-bold font-display text-blue-900 font-mono-tabular mt-1">
            2 Officers
          </div>
          <span className="text-[10px] text-slate-400">Eligible for KPI bonus</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 block">Team Training Completion</span>
          <div className="text-2xl font-bold font-display text-emerald-700 font-mono-tabular mt-1">
            87.4%
          </div>
          <span className="text-[10px] text-slate-400">Above 80% target</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 block">Department Headcount</span>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono-tabular mt-1">
            38 Staff
          </div>
          <span className="text-[10px] text-slate-400">Operations & Technical</span>
        </div>
      </div>

      {/* Pending Approvals Queue (Page 7) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-bold font-display text-base text-slate-900">
            Pending Approvals Queue (Leave, Reports, Permissions)
          </h2>
          <span className="text-xs text-slate-500 font-mono-tabular">
            {leaveRequests.filter((r) => r.status === 'Pending Manager').length} Awaiting Action
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {leaveRequests
            .filter((r) => r.status === 'Pending Manager')
            .map((req) => (
              <div
                key={req.id}
                className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-bold text-blue-700">{req.id}</span>
                    <span className="font-bold text-slate-900">{req.employeeName}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-600">{req.department}</span>
                  </div>

                  <div className="text-xs text-slate-700 font-medium">
                    Type: <span className="font-bold text-blue-900">{req.type}</span> ({req.startDate} to {req.endDate} - {req.durationDays} days)
                  </div>

                  <p className="text-xs text-slate-600 italic">"{req.reason}"</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleRejectLeave(req.id)}
                    className="px-3 py-1.5 border border-red-200 text-red-700 hover:bg-red-50 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleApproveLeave(req.id)}
                    className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve & Forward to HR</span>
                  </button>
                </div>
              </div>
            ))}

          {leaveRequests.filter((r) => r.status === 'Pending Manager').length === 0 && (
            <div className="py-6 text-center text-xs text-slate-400">
              No leave requests currently pending manager endorsement.
            </div>
          )}
        </div>
      </div>

      {/* Team KPI Heatmap (Page 7) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-700" />
            <h2 className="font-bold font-display text-base text-slate-900">
              Team KPI Heatmap
            </h2>
          </div>
          <span className="text-xs text-slate-500">Quarterly Score Distribution</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4 font-semibold">Team Member / Role</th>
                <th className="py-2.5 px-3 font-semibold text-center">Q1 Score</th>
                <th className="py-2.5 px-3 font-semibold text-center">Q2 Score</th>
                <th className="py-2.5 px-3 font-semibold text-center">Q3 Score</th>
                <th className="py-2.5 px-4 font-semibold text-right">Performance Band</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {teamHeatmapData.map((m) => (
                <tr key={m.name} className="hover:bg-slate-50/50">
                  <td className="py-3 px-4">
                    <span className="font-bold text-slate-900 block">{m.name}</span>
                    <span className="text-slate-500 text-[11px]">{m.role}</span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="inline-block px-2.5 py-1 rounded font-mono-tabular font-bold bg-emerald-100 text-emerald-800">
                      {m.q1}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="inline-block px-2.5 py-1 rounded font-mono-tabular font-bold bg-emerald-100 text-emerald-800">
                      {m.q2}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="inline-block px-2.5 py-1 rounded font-mono-tabular font-bold bg-emerald-200 text-emerald-900">
                      {m.q3}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="text-[11px] font-semibold text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
