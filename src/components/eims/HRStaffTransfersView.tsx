import React, { useState } from 'react';
import { StaffTransferRecord, RegionalStaffRecord, HRManagerProfile } from '../../types';
import {
  ArrowRightLeft,
  MapPin,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  DollarSign,
  User,
  ShieldCheck,
  CheckCheck,
  X,
  Sparkles,
  AlertCircle
} from 'lucide-react';

interface HRStaffTransfersViewProps {
  currentHRManager: HRManagerProfile;
  transfers: StaffTransferRecord[];
  onUpdateTransfers: (transfers: StaffTransferRecord[]) => void;
  staffDatabase: RegionalStaffRecord[];
  selectedRegionFilter: string;
}

export const HRStaffTransfersView: React.FC<HRStaffTransfersViewProps> = ({
  currentHRManager,
  transfers,
  onUpdateTransfers,
  staffDatabase,
  selectedRegionFilter,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTransfer, setSelectedTransfer] = useState<StaffTransferRecord | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // New transfer form state
  const [selectedStaffId, setSelectedStaffId] = useState('');
  const [targetBranch, setTargetBranch] = useState('Bahir Dar 40,000 M² Complex');
  const [targetRegion, setTargetRegion] = useState('Amhara');
  const [effectiveDate, setEffectiveDate] = useState('2026-11-01');
  const [relocationAllowance, setRelocationAllowance] = useState(15000);
  const [reason, setReason] = useState('');

  const branchesList = [
    { branch: 'Corporate HQ Tower, Addis Ababa', region: 'Addis Ababa' },
    { branch: 'Bahir Dar 40,000 M² Complex', region: 'Amhara' },
    { branch: 'Hawassa Main Staging Yard', region: 'Sidama' },
    { branch: 'Kality Edible Oil Refinery', region: 'Addis Ababa / Oromia' },
    { branch: 'Modjo Cargo Depot / Galafi Corridor', region: 'Oromia' },
    { branch: 'North Shewa Tulefa Depot', region: 'Amhara' },
  ];

  const handleBranchSelect = (branchName: string) => {
    setTargetBranch(branchName);
    const found = branchesList.find((b) => b.branch === branchName);
    if (found) setTargetRegion(found.region);
  };

  const handleCreateTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const staff = staffDatabase.find((s) => s.id === selectedStaffId);
    if (!staff || !reason.trim()) return;

    const newTransfer: StaffTransferRecord = {
      id: `TRF-2026-${Math.floor(100 + Math.random() * 900)}`,
      employeeId: staff.id,
      employeeName: staff.fullName,
      currentPosition: staff.position,
      currentBranch: staff.branchLocation,
      currentRegion: staff.region,
      targetBranch,
      targetRegion,
      effectiveDate,
      reason,
      relocationAllowanceETB: Number(relocationAllowance),
      status: 'Pending Regional Endorsement',
      regionalNotes: `Requisition initiated by ${currentHRManager.fullName} (${currentHRManager.position}).`,
    };

    onUpdateTransfers([newTransfer, ...transfers]);
    setIsModalOpen(false);
    setSelectedStaffId('');
    setReason('');
    showNotice(`Inter-regional transfer requisition created for ${staff.fullName}!`);
  };

  const handleRegionalEndorse = (transferId: string) => {
    const updated = transfers.map((t) => {
      if (t.id === transferId) {
        return {
          ...t,
          status: 'Pending Corporate Approval' as const,
          regionalHREndorser: `${currentHRManager.fullName} (${currentHRManager.position})`,
          regionalNotes: 'Regional HR verified staffing quota and approved local release.',
        };
      }
      return t;
    });

    onUpdateTransfers(updated);
    showNotice(`Transfer ${transferId} endorsed by Regional HR and forwarded to Corporate HQ!`);
  };

  const handleCorporateApprove = (transferId: string) => {
    const updated = transfers.map((t) => {
      if (t.id === transferId) {
        return {
          ...t,
          status: 'Approved & Dispatched' as const,
          corporateHRApprover: `${currentHRManager.fullName} (Corporate HR HQ)`,
          corporateNotes: 'Corporate executive relocation order signed. Hardship allowance recalibrated.',
        };
      }
      return t;
    });

    onUpdateTransfers(updated);
    showNotice(`Transfer ${transferId} granted final Corporate HR sign-off!`);
  };

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 4000);
  };

  return (
    <div className="space-y-6">
      {notice && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-emerald-500/50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold">{notice}</span>
        </div>
      )}

      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-lg border border-purple-200">
              Cross-Branch Talent Mobility
            </span>
            <span className="text-xs font-mono text-slate-500">
              HQ & Regional Interchange
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-1">
            Inter-Regional Staff Transfers & Deployments
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Coordinate strategic relocations, technical field missions, and branch staffing transfers across Getasew Investment Group hubs.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Transfer Requisition</span>
        </button>
      </div>

      {/* Overview Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-slate-500 font-medium">Active Requisitions</span>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono-tabular">
            {transfers.length}
          </div>
          <span className="text-[11px] text-purple-700 font-medium">Cross-regional deployments</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-slate-500 font-medium">Awaiting Endorsements</span>
          <div className="text-2xl font-bold font-display text-amber-600 font-mono-tabular">
            {transfers.filter((t) => t.status !== 'Approved & Dispatched').length}
          </div>
          <span className="text-[11px] text-amber-700 font-medium">Regional & Corporate reviews</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-slate-500 font-medium">Relocations Dispatched</span>
          <div className="text-2xl font-bold font-display text-emerald-600 font-mono-tabular">
            {transfers.filter((t) => t.status === 'Approved & Dispatched').length}
          </div>
          <span className="text-[11px] text-emerald-700 font-medium">Operational in target branch</span>
        </div>
      </div>

      {/* Transfers Cards Feed */}
      <div className="space-y-4">
        {transfers.map((t) => (
          <div
            key={t.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4 hover:border-slate-300 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-slate-900">{t.id}</span>
                  <span className="font-bold text-sm text-slate-900">· {t.employeeName}</span>
                  <span className="text-xs text-slate-500">({t.currentPosition})</span>
                  <span className="text-[10px] font-mono text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                    ID: {t.employeeId}
                  </span>
                </div>

                {/* Transfer Corridor Visualization */}
                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                  <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-xl font-medium text-slate-700">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>Origin: <strong className="text-slate-900">{t.currentBranch}</strong> ({t.currentRegion})</span>
                  </div>

                  <ArrowRightLeft className="w-4 h-4 text-purple-600 shrink-0" />

                  <div className="flex items-center gap-1.5 bg-purple-50 text-purple-900 px-3 py-1.5 rounded-xl font-medium border border-purple-200">
                    <MapPin className="w-3.5 h-3.5 text-purple-700" />
                    <span>Destination: <strong>{t.targetBranch}</strong> ({t.targetRegion})</span>
                  </div>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed pt-1">
                  <strong>Relocation Justification:</strong> "{t.reason}"
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                  <span>📅 Effective Date: <strong className="text-slate-800 font-mono">{t.effectiveDate}</strong></span>
                  <span>💰 Relocation Package: <strong className="text-emerald-700 font-mono">{t.relocationAllowanceETB.toLocaleString()} ETB</strong></span>
                </div>
              </div>

              {/* Status */}
              <div className="shrink-0 flex flex-col items-end gap-2">
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                    t.status === 'Pending Regional Endorsement'
                      ? 'bg-amber-100 text-amber-800'
                      : t.status === 'Pending Corporate Approval'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                  {t.status}
                </span>

                {/* Approvals */}
                {t.status === 'Pending Regional Endorsement' && (
                  <button
                    onClick={() => handleRegionalEndorse(t.id)}
                    className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl font-bold text-xs flex items-center gap-1 cursor-pointer shadow-2xs"
                  >
                    <span>Regional Endorse</span>
                  </button>
                )}

                {t.status === 'Pending Corporate Approval' && (
                  <button
                    onClick={() => handleCorporateApprove(t.id)}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs flex items-center gap-1 cursor-pointer shadow-2xs"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>Grant Corporate Approval</span>
                  </button>
                )}
              </div>
            </div>

            {/* Endorsement Audit Trail */}
            {(t.regionalHREndorser || t.corporateHRApprover) && (
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
                {t.regionalHREndorser && (
                  <div>
                    <strong>Regional HR Clearance:</strong> {t.regionalHREndorser} · {t.regionalNotes}
                  </div>
                )}
                {t.corporateHRApprover && (
                  <div>
                    <strong>Corporate Executive Order:</strong> {t.corporateHRApprover} · {t.corporateNotes}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* New Requisition Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">
                Initiate Inter-Regional Staff Relocation
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTransfer} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select Employee to Transfer</label>
                <select
                  required
                  value={selectedStaffId}
                  onChange={(e) => setSelectedStaffId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
                >
                  <option value="">-- Choose employee from staff roster --</option>
                  {staffDatabase.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.fullName} ({s.position}) - Current: {s.branchLocation}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Target Branch / Facility</label>
                <select
                  value={targetBranch}
                  onChange={(e) => handleBranchSelect(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
                >
                  {branchesList.map((b) => (
                    <option key={b.branch} value={b.branch}>
                      {b.branch} ({b.region})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Effective Deployment Date</label>
                  <input
                    type="date"
                    value={effectiveDate}
                    onChange={(e) => setEffectiveDate(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Relocation Allowance (ETB)</label>
                  <input
                    type="number"
                    value={relocationAllowance}
                    onChange={(e) => setRelocationAllowance(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Operational Justification</label>
                <textarea
                  required
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Detail reasons for inter-regional redeployment, technical needs, or regional staffing quota requirements..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm"
                >
                  Submit Transfer Requisition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
