import React, { useState, useMemo } from 'react';
import { LeaveRequest, HRManagerProfile } from '../../types';
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  XCircle,
  ShieldCheck,
  AlertCircle,
  Search,
  Filter,
  CheckCheck,
  Building2,
  MapPin,
  User,
  ArrowRight,
  FileCheck,
  Sparkles,
  X
} from 'lucide-react';

interface HRMultiTierLeaveViewProps {
  currentHRManager: HRManagerProfile;
  leaveRequests: LeaveRequest[];
  onUpdateLeaveRequests: (requests: LeaveRequest[]) => void;
  selectedRegionFilter: string;
}

export const HRMultiTierLeaveView: React.FC<HRMultiTierLeaveViewProps> = ({
  currentHRManager,
  leaveRequests,
  onUpdateLeaveRequests,
  selectedRegionFilter,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusTab, setStatusTab] = useState<'ALL' | 'PENDING_REGIONAL' | 'PENDING_CORPORATE' | 'APPROVED'>('ALL');
  const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
  const [actionNote, setActionNote] = useState('');
  const [actionSuccessNotice, setActionSuccessNotice] = useState<string | null>(null);

  // Filter requests
  const filteredRequests = useMemo(() => {
    return leaveRequests.filter((r) => {
      // Filter by status tab
      if (statusTab === 'PENDING_REGIONAL' && r.status !== 'Pending Manager') return false;
      if (statusTab === 'PENDING_CORPORATE' && r.status !== 'Pending HR') return false;
      if (statusTab === 'APPROVED' && r.status !== 'Approved') return false;

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = r.employeeName.toLowerCase().includes(q);
        const matchId = r.id.toLowerCase().includes(q);
        const matchDept = r.department.toLowerCase().includes(q);
        const matchType = r.type.toLowerCase().includes(q);
        return matchName || matchId || matchDept || matchType;
      }

      return true;
    });
  }, [leaveRequests, statusTab, searchQuery]);

  const pendingRegionalCount = leaveRequests.filter((r) => r.status === 'Pending Manager').length;
  const pendingCorporateCount = leaveRequests.filter((r) => r.status === 'Pending HR').length;
  const approvedCount = leaveRequests.filter((r) => r.status === 'Approved').length;

  // Regional HR initial endorsement
  const handleRegionalEndorse = (request: LeaveRequest) => {
    const updated = leaveRequests.map((r) => {
      if (r.id === request.id) {
        return {
          ...r,
          status: 'Pending HR' as const,
          managerDecision: {
            approved: true,
            date: new Date().toISOString().split('T')[0],
            approver: `${currentHRManager.fullName} (${currentHRManager.position})`,
            comment: actionNote || 'Regional shift coverage verified and endorsed by Regional HR.',
          },
        };
      }
      return r;
    });

    onUpdateLeaveRequests(updated);
    setSelectedRequest(null);
    setActionNote('');
    showNotice(`Leave request ${request.id} endorsed and forwarded to Corporate HR HQ!`);
  };

  // Corporate HR final executive sign-off
  const handleCorporateApprove = (request: LeaveRequest) => {
    const updated = leaveRequests.map((r) => {
      if (r.id === request.id) {
        return {
          ...r,
          status: 'Approved' as const,
          hrDecision: {
            approved: true,
            date: new Date().toISOString().split('T')[0],
            approver: `${currentHRManager.fullName} (Corporate HR HQ)`,
            comment: actionNote || 'Group executive approval granted; statutory records & payroll logged.',
          },
        };
      }
      return r;
    });

    onUpdateLeaveRequests(updated);
    setSelectedRequest(null);
    setActionNote('');
    showNotice(`Leave request ${request.id} given final corporate executive approval!`);
  };

  // Reject
  const handleReject = (request: LeaveRequest) => {
    const updated = leaveRequests.map((r) => {
      if (r.id === request.id) {
        return {
          ...r,
          status: 'Rejected' as const,
          hrDecision: {
            approved: false,
            date: new Date().toISOString().split('T')[0],
            approver: currentHRManager.fullName,
            comment: actionNote || 'Request declined due to critical operational requirements.',
          },
        };
      }
      return r;
    });

    onUpdateLeaveRequests(updated);
    setSelectedRequest(null);
    setActionNote('');
    showNotice(`Leave request ${request.id} marked as rejected.`);
  };

  const showNotice = (msg: string) => {
    setActionSuccessNotice(msg);
    setTimeout(() => setActionSuccessNotice(null), 4000);
  };

  return (
    <div className="space-y-6">
      {actionSuccessNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-emerald-500/50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold">{actionSuccessNotice}</span>
        </div>
      )}

      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              Two-Tier Statutory Workflow
            </span>
            <span className="text-xs font-mono text-slate-500">
              Labour Proclamation No. 1156/2019
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-1">
            Multi-Tier Leave Clearance Desk
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Synchronized approval bridge between Regional HRs (shift verification) and Corporate HR (group executive sign-off).
          </p>
        </div>

        <div className="bg-slate-100 px-3.5 py-2 rounded-xl text-xs text-slate-700 border border-slate-200 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Active Approver: <strong className="text-slate-900">{currentHRManager.fullName}</strong> ({currentHRManager.deskScope})</span>
        </div>
      </div>

      {/* Workflow Explainer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div
          onClick={() => setStatusTab('PENDING_REGIONAL')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
            statusTab === 'PENDING_REGIONAL'
              ? 'bg-amber-50/80 border-amber-400 shadow-sm ring-2 ring-amber-400/20'
              : 'bg-white border-slate-200 hover:border-amber-400 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-700">Tier 1: Regional Verification</span>
            <span className="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full text-[10px] font-mono">
              {pendingRegionalCount} Awaiting
            </span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Regional HRs verify local department coverage, medical certificates, and shift rosters.
          </p>
        </div>

        <div
          onClick={() => setStatusTab('PENDING_CORPORATE')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
            statusTab === 'PENDING_CORPORATE'
              ? 'bg-blue-50/80 border-blue-400 shadow-sm ring-2 ring-blue-400/20'
              : 'bg-white border-slate-200 hover:border-blue-400 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-700">Tier 2: Corporate Final Sign-Off</span>
            <span className="bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full text-[10px] font-mono">
              {pendingCorporateCount} Pending HQ
            </span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Corporate HR (Dawit Bekele) validates group leave entitlement and updates centralized payroll.
          </p>
        </div>

        <div
          onClick={() => setStatusTab('APPROVED')}
          className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
            statusTab === 'APPROVED'
              ? 'bg-emerald-50/80 border-emerald-400 shadow-sm ring-2 ring-emerald-400/20'
              : 'bg-white border-slate-200 hover:border-emerald-400 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-700">Fully Endorsed & Active</span>
            <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[10px] font-mono">
              {approvedCount} Cleared
            </span>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Final statutory clearance issued. Official leave certificate archived in staff dossier.
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            onClick={() => setStatusTab('ALL')}
            className={`px-3 py-1.5 rounded-xl font-medium cursor-pointer transition-colors ${
              statusTab === 'ALL' ? 'bg-slate-900 text-white font-semibold' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            All Requests ({leaveRequests.length})
          </button>
          <button
            onClick={() => setStatusTab('PENDING_REGIONAL')}
            className={`px-3 py-1.5 rounded-xl font-medium cursor-pointer transition-colors ${
              statusTab === 'PENDING_REGIONAL' ? 'bg-amber-600 text-white font-semibold' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Regional Verification ({pendingRegionalCount})
          </button>
          <button
            onClick={() => setStatusTab('PENDING_CORPORATE')}
            className={`px-3 py-1.5 rounded-xl font-medium cursor-pointer transition-colors ${
              statusTab === 'PENDING_CORPORATE' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Corporate HQ Clearance ({pendingCorporateCount})
          </button>
          <button
            onClick={() => setStatusTab('APPROVED')}
            className={`px-3 py-1.5 rounded-xl font-medium cursor-pointer transition-colors ${
              statusTab === 'APPROVED' ? 'bg-emerald-600 text-white font-semibold' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Approved ({approvedCount})
          </button>
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search employee, leave type, ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-blue-600 text-slate-900"
          />
        </div>
      </div>

      {/* Leave Cards Feed */}
      <div className="space-y-3.5">
        {filteredRequests.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center text-slate-400">
            <CalendarDays className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="font-semibold text-slate-600">No leave requests match this category.</p>
          </div>
        ) : (
          filteredRequests.map((req) => (
            <div
              key={req.id}
              className={`p-5 rounded-2xl border transition-all bg-white shadow-2xs space-y-3 ${
                req.status === 'Pending Manager'
                  ? 'border-amber-300 ring-1 ring-amber-400/20'
                  : req.status === 'Pending HR'
                  ? 'border-blue-300 ring-1 ring-blue-400/20'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900">{req.id}</span>
                    <span className="font-bold text-sm text-slate-900">· {req.employeeName}</span>
                    <span className="text-xs text-slate-500">({req.department})</span>
                    <span className="bg-slate-100 text-slate-700 text-[10px] font-mono px-2 py-0.5 rounded">
                      ID: {req.employeeId}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                      {req.type}
                    </span>
                    <span className="text-slate-600 font-mono">
                      📅 {req.startDate} to {req.endDate} ({req.durationDays} Days)
                    </span>
                    <span className="text-slate-400 font-mono text-[10px]">
                      Submitted: {req.createdAt}
                    </span>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed pt-1">
                    "{req.reason}"
                  </p>
                </div>

                {/* Status Badges */}
                <div className="shrink-0 flex sm:flex-col items-end gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                      req.status === 'Pending Manager'
                        ? 'bg-amber-100 text-amber-800'
                        : req.status === 'Pending HR'
                        ? 'bg-blue-100 text-blue-800'
                        : req.status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {req.status === 'Pending Manager'
                      ? 'Tier 1: Regional Review'
                      : req.status === 'Pending HR'
                      ? 'Tier 2: HQ Executive Review'
                      : req.status}
                  </span>
                </div>
              </div>

              {/* Audit Trail & Action Decisions */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  {req.managerDecision && (
                    <div className="text-[11px] text-slate-600 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>
                        <strong>Regional HR Endorsement:</strong> {req.managerDecision.approver} ({req.managerDecision.date}) - "{req.managerDecision.comment || 'Verified'}"
                      </span>
                    </div>
                  )}
                  {req.hrDecision && (
                    <div className="text-[11px] text-slate-600 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                      <span>
                        <strong>Corporate HR Decision:</strong> {req.hrDecision.approver} ({req.hrDecision.date}) - "{req.hrDecision.comment || 'Approved'}"
                      </span>
                    </div>
                  )}
                  {!req.managerDecision && !req.hrDecision && (
                    <span className="text-[11px] text-slate-500 italic">
                      Awaiting initial regional verification and coverage certification.
                    </span>
                  )}
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-2">
                  {req.status === 'Pending Manager' && (
                    <button
                      onClick={() => setSelectedRequest(req)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-1 cursor-pointer shadow-2xs"
                    >
                      <span>Regional Review & Endorse</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {req.status === 'Pending HR' && (
                    <button
                      onClick={() => setSelectedRequest(req)}
                      className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1 cursor-pointer shadow-2xs"
                    >
                      <span>Grant Corporate HQ Approval</span>
                      <CheckCheck className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {req.status !== 'Approved' && req.status !== 'Rejected' && (
                    <button
                      onClick={() => handleReject(req)}
                      className="px-2.5 py-1.5 rounded-xl text-red-700 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                    >
                      Decline
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Decision Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-5 animate-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono text-blue-700 font-bold uppercase tracking-wider">
                  {selectedRequest.status === 'Pending Manager' ? 'Regional HR Endorsement' : 'Corporate HR Final Approval'}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  Process Leave: {selectedRequest.employeeName}
                </h3>
                <p className="text-xs text-slate-500">
                  {selectedRequest.type} · {selectedRequest.durationDays} Days ({selectedRequest.startDate} - {selectedRequest.endDate})
                </p>
              </div>

              <button
                onClick={() => setSelectedRequest(null)}
                className="p-1 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl text-xs space-y-1 border border-slate-200">
              <span className="font-semibold text-slate-700 block">Employee Justification:</span>
              <p className="text-slate-600 italic">"{selectedRequest.reason}"</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {selectedRequest.status === 'Pending Manager'
                  ? 'Regional HR Coverage Notes & Endorsement Remarks:'
                  : 'Corporate HR Executive Clearance & Payroll Memo:'}
              </label>
              <textarea
                rows={3}
                value={actionNote}
                onChange={(e) => setActionNote(e.target.value)}
                placeholder={
                  selectedRequest.status === 'Pending Manager'
                    ? 'e.g. Department staffing roster verified. Temporary shift handover completed.'
                    : 'e.g. Annual leave balance deducted. Group executive pass approved.'
                }
                className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-blue-600 text-slate-900"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setSelectedRequest(null)}
                className="px-4 py-2 text-slate-600 hover:text-slate-800 text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>

              {selectedRequest.status === 'Pending Manager' ? (
                <button
                  onClick={() => handleRegionalEndorse(selectedRequest)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-xl cursor-pointer shadow-sm"
                >
                  Confirm Regional Endorsement
                </button>
              ) : (
                <button
                  onClick={() => handleCorporateApprove(selectedRequest)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl cursor-pointer shadow-sm"
                >
                  Issue Corporate Final Approval
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
