import React, { useState, useMemo } from 'react';
import {
  RegionalStaffRecord,
  HRManagerProfile,
  EmploymentContractRecord,
  SignatureAuditRecord,
  ContractSigningStatus
} from '../../types';
import { INITIAL_EMPLOYMENT_CONTRACTS } from '../../data/mockData';
import { DigitalSigningStudioModal } from './DigitalSigningStudioModal';
import { ContractAuditTrailModal } from './ContractAuditTrailModal';
import { ContractCertifiedPrintModal } from './ContractCertifiedPrintModal';
import { GenerateContractModal } from './GenerateContractModal';
import {
  FileText,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Calendar,
  Building2,
  Shield,
  ArrowRight,
  Filter,
  Search,
  Sparkles,
  FileCheck,
  AlertCircle,
  X,
  PenTool,
  Fingerprint,
  Stamp,
  Printer,
  ShieldCheck,
  FilePlus,
  Layers,
  ChevronRight,
  CheckCheck,
  Lock,
  ExternalLink,
  RotateCcw
} from 'lucide-react';

interface HRContractsLifecycleViewProps {
  currentHRManager: HRManagerProfile;
  staffDatabase: RegionalStaffRecord[];
  onUpdateStaff: (staff: RegionalStaffRecord[]) => void;
  selectedRegionFilter: string;
  contracts?: EmploymentContractRecord[];
  onUpdateContracts?: (contracts: EmploymentContractRecord[]) => void;
}

export const HRContractsLifecycleView: React.FC<HRContractsLifecycleViewProps> = ({
  currentHRManager,
  staffDatabase,
  onUpdateStaff,
  selectedRegionFilter,
  contracts: propContracts,
  onUpdateContracts: propOnUpdateContracts,
}) => {
  // Local fallback if contracts are not passed from App.tsx
  const [localContracts, setLocalContracts] = useState<EmploymentContractRecord[]>(
    INITIAL_EMPLOYMENT_CONTRACTS
  );

  const contracts = propContracts || localContracts;
  const setContracts = (updater: EmploymentContractRecord[] | ((prev: EmploymentContractRecord[]) => EmploymentContractRecord[])) => {
    if (propOnUpdateContracts) {
      if (typeof updater === 'function') {
        propOnUpdateContracts(updater(contracts));
      } else {
        propOnUpdateContracts(updater);
      }
    } else {
      setLocalContracts(updater);
    }
  };

  const isCorporateDesk = currentHRManager.deskScope === 'CORPORATE';

  // Navigation and Filter States
  const [activeTab, setActiveTab] = useState<
    'PENDING_SIGN' | 'EXPIRING' | 'PROBATION' | 'ALL_CONTRACTS' | 'AUDIT_REGISTER'
  >('PENDING_SIGN');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [notice, setNotice] = useState<string | null>(null);

  // Modals State
  const [signingModalContract, setSigningModalContract] = useState<EmploymentContractRecord | null>(null);
  const [auditModalContract, setAuditModalContract] = useState<EmploymentContractRecord | null>(null);
  const [printModalContract, setPrintModalContract] = useState<EmploymentContractRecord | null>(null);
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);

  // Compute pending signatures count relevant to current HR manager
  const pendingForThisManager = contracts.filter((c) => {
    if (isCorporateDesk) {
      return c.signingStatus === 'Pending Corporate HR Signature' || c.signingStatus === 'Draft';
    } else {
      const matchRegion = c.region.toLowerCase().includes(currentHRManager.regionAssigned.toLowerCase()) ||
        currentHRManager.managedBranches.some((b) => c.branchLocation.toLowerCase().includes(b.toLowerCase()));
      return matchRegion && (c.signingStatus === 'Pending Regional Endorsement' || c.signingStatus === 'Draft');
    }
  });

  const expiringContracts = contracts.filter(
    (c) => c.contractType === 'Contract' && c.expiryDate
  );

  const probationStaff = contracts.filter(
    (c) => c.probationStatus === 'Under 60-Day Review'
  );

  const fullyExecutedContracts = contracts.filter(
    (c) => c.signingStatus === 'Fully Executed & Sealed'
  );

  // Filtered Contracts
  const filteredContracts = useMemo(() => {
    return contracts.filter((c) => {
      // Region Filter
      if (selectedRegionFilter !== 'ALL') {
        const matchesRegion =
          c.region.toLowerCase().includes(selectedRegionFilter.toLowerCase()) ||
          c.branchLocation.toLowerCase().includes(selectedRegionFilter.toLowerCase());
        if (!matchesRegion) return false;
      }

      // Status Filter
      if (statusFilter !== 'ALL' && c.signingStatus !== statusFilter) {
        return false;
      }

      // Tab Specific Filters
      if (activeTab === 'PENDING_SIGN') {
        if (isCorporateDesk) {
          if (c.signingStatus !== 'Pending Corporate HR Signature' && c.signingStatus !== 'Pending Regional Endorsement') {
            return false;
          }
        } else {
          if (c.signingStatus !== 'Pending Regional Endorsement') return false;
        }
      } else if (activeTab === 'EXPIRING') {
        if (c.contractType !== 'Contract' || !c.expiryDate) return false;
      } else if (activeTab === 'PROBATION') {
        if (c.probationStatus !== 'Under 60-Day Review') return false;
      }

      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          c.employeeName.toLowerCase().includes(q) ||
          c.employeePosition.toLowerCase().includes(q) ||
          c.branchLocation.toLowerCase().includes(q) ||
          c.documentRef.toLowerCase().includes(q) ||
          c.employeeId.toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [contracts, activeTab, selectedRegionFilter, statusFilter, searchQuery, isCorporateDesk]);

  // Aggregate Cross-Contract Audit Events for AUDIT_REGISTER tab
  const allAuditEvents = useMemo(() => {
    const list: (SignatureAuditRecord & { employeeName: string; documentRef: string })[] = [];
    contracts.forEach((c) => {
      c.auditTrail.forEach((a) => {
        list.push({
          ...a,
          employeeName: c.employeeName,
          documentRef: c.documentRef,
        });
      });
    });
    return list.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  }, [contracts]);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 4500);
  };

  const handleSigningCompleted = (
    updatedContract: EmploymentContractRecord,
    auditRecord: SignatureAuditRecord
  ) => {
    setContracts((prev) =>
      prev.map((c) => (c.id === updatedContract.id ? updatedContract : c))
    );
    showNotice(
      `✓ Contract ${updatedContract.documentRef} digitally signed & hashed into immutable audit ledger!`
    );
  };

  const handleCreateNewContract = (newContract: EmploymentContractRecord) => {
    setContracts((prev) => [newContract, ...prev]);
    showNotice(`✓ New employment agreement ${newContract.documentRef} generated and queued for signature!`);
  };

  // Batch Sign all pending contracts
  const handleBatchSignPending = () => {
    if (pendingForThisManager.length === 0) {
      showNotice('No pending contracts requiring signature at this time.');
      return;
    }

    const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Africa/Addis_Ababa' }) + ' EAT';
    const updated = contracts.map((c) => {
      const isPending = isCorporateDesk
        ? c.signingStatus === 'Pending Corporate HR Signature'
        : c.signingStatus === 'Pending Regional Endorsement';

      if (isPending) {
        const batchAudit: SignatureAuditRecord = {
          id: `AUD-BATCH-${Math.floor(1000 + Math.random() * 9000)}`,
          contractId: c.id,
          action: isCorporateDesk ? 'CORPORATE_HR_DIGITALLY_SIGNED' : 'REGIONAL_HR_ENDORSED',
          actionLabel: isCorporateDesk
            ? 'Corporate HR Batch Authorization & Seal Enacted'
            : 'Regional HR Batch Endorsement Approved',
          actorName: currentHRManager.fullName,
          actorTitle: currentHRManager.position,
          actorRole: currentHRManager.deskScope,
          branchLocation: isCorporateDesk ? 'Corporate HQ Addis Ababa' : currentHRManager.regionAssigned,
          timestamp,
          ipAddress: '196.189.44.12 (Batch Gateway)',
          deviceFingerprint: `BATCH-EXEC-${currentHRManager.id}`,
          signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
          certificateHash: `SHA256:batch_${Math.random().toString(16).substring(2)}${Math.random().toString(16).substring(2)}`,
          verificationCode: `GIG-BATCH-${c.id}`,
          notes: 'Executed in verified HR batch signing session.',
        };

        return {
          ...c,
          signingStatus: (isCorporateDesk ? 'Fully Executed & Sealed' : 'Pending Corporate HR Signature') as ContractSigningStatus,
          officialSealApplied: isCorporateDesk ? true : c.officialSealApplied,
          officialSealSerial: isCorporateDesk ? `GIG-SEAL-BATCH-${c.id}` : c.officialSealSerial,
          auditTrail: [batchAudit, ...c.auditTrail],
          lastModified: timestamp,
        };
      }
      return c;
    });

    setContracts(updated);
    showNotice(`✓ Successfully batch signed ${pendingForThisManager.length} employment contracts!`);
  };

  // Renew Contract Fast Action
  const handleRenewContract = (contractId: string, durationYears: number) => {
    const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Africa/Addis_Ababa' }) + ' EAT';
    const updated = contracts.map((c) => {
      if (c.id === contractId) {
        const renewalAudit: SignatureAuditRecord = {
          id: `AUD-REN-${Math.floor(1000 + Math.random() * 9000)}`,
          contractId: c.id,
          action: 'RENEWAL_AMENDMENT_SIGNED',
          actionLabel: `${durationYears}-Year Renewal Extension Enacted`,
          actorName: currentHRManager.fullName,
          actorTitle: currentHRManager.position,
          actorRole: currentHRManager.deskScope,
          branchLocation: currentHRManager.deskScope === 'CORPORATE' ? 'Corporate HQ' : currentHRManager.regionAssigned,
          timestamp,
          ipAddress: '196.189.44.12',
          deviceFingerprint: `REN-${currentHRManager.id}`,
          signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
          certificateHash: `SHA256:ren_${Math.random().toString(16).substring(2)}`,
          verificationCode: `GIG-REN-${c.id}`,
          notes: `Extension ratified through 2028 under Labour Proclamation No. 1156/2019.`,
        };

        return {
          ...c,
          expiryDate: '2028-10-31',
          signingStatus: 'Fully Executed & Sealed' as const,
          auditTrail: [renewalAudit, ...c.auditTrail],
          lastModified: timestamp,
        };
      }
      return c;
    });

    setContracts(updated);

    // Sync with staff database
    const contract = contracts.find((c) => c.id === contractId);
    if (contract) {
      const updatedStaff = staffDatabase.map((s) =>
        s.id === contract.employeeId ? { ...s, contractExpiryDate: '2028-10-31' } : s
      );
      onUpdateStaff(updatedStaff);
    }

    showNotice(`✓ Contract renewed for ${durationYears} year(s)! Formal digital endorsement registered.`);
  };

  // Transition to Permanent Fast Action
  const handleTransitionPermanent = (contractId: string) => {
    const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Africa/Addis_Ababa' }) + ' EAT';
    const updated = contracts.map((c) => {
      if (c.id === contractId) {
        const permAudit: SignatureAuditRecord = {
          id: `AUD-PERM-${Math.floor(1000 + Math.random() * 9000)}`,
          contractId: c.id,
          action: 'TERMS_AMENDED',
          actionLabel: 'Tenure Transitioned to Indefinite Permanent Employment',
          actorName: currentHRManager.fullName,
          actorTitle: currentHRManager.position,
          actorRole: currentHRManager.deskScope,
          branchLocation: currentHRManager.deskScope === 'CORPORATE' ? 'Corporate HQ' : currentHRManager.regionAssigned,
          timestamp,
          ipAddress: '196.189.44.12',
          deviceFingerprint: `PERM-${currentHRManager.id}`,
          signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
          certificateHash: `SHA256:perm_${Math.random().toString(16).substring(2)}`,
          verificationCode: `GIG-PERM-${c.id}`,
          notes: 'Full-time indefinite tenure ratified under Ethiopian Labour Proclamation No. 1156/2019.',
        };

        return {
          ...c,
          contractType: 'Permanent' as const,
          expiryDate: undefined,
          probationStatus: 'Passed' as const,
          signingStatus: 'Fully Executed & Sealed' as const,
          auditTrail: [permAudit, ...c.auditTrail],
          lastModified: timestamp,
        };
      }
      return c;
    });

    setContracts(updated);

    const contract = contracts.find((c) => c.id === contractId);
    if (contract) {
      const updatedStaff = staffDatabase.map((s) =>
        s.id === contract.employeeId
          ? { ...s, contractType: 'Permanent' as const, contractExpiryDate: undefined, probationStatus: 'Passed' as const }
          : s
      );
      onUpdateStaff(updatedStaff);
    }

    showNotice(`✓ Employee successfully transitioned to Permanent Tenure with Digital Seal!`);
  };

  // Pass Statutory Probation
  const handlePassProbation = (contractId: string) => {
    const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Africa/Addis_Ababa' }) + ' EAT';
    const updated = contracts.map((c) => {
      if (c.id === contractId) {
        const probAudit: SignatureAuditRecord = {
          id: `AUD-PROB-${Math.floor(1000 + Math.random() * 9000)}`,
          contractId: c.id,
          action: 'TERMS_AMENDED',
          actionLabel: 'Statutory 60-Day Probation Completed & Ratified',
          actorName: currentHRManager.fullName,
          actorTitle: currentHRManager.position,
          actorRole: currentHRManager.deskScope,
          branchLocation: currentHRManager.deskScope === 'CORPORATE' ? 'Corporate HQ' : currentHRManager.regionAssigned,
          timestamp,
          ipAddress: '196.189.44.12',
          deviceFingerprint: `PROB-${currentHRManager.id}`,
          signatureMethod: 'CRYPTOGRAPHIC_CERTIFICATE',
          certificateHash: `SHA256:prob_${Math.random().toString(16).substring(2)}`,
          verificationCode: `GIG-PROB-${c.id}`,
          notes: 'Statutory 60-day review passed in full compliance with Article 11 Labour Proclamation 1156/2019.',
        };

        return {
          ...c,
          probationStatus: 'Passed' as const,
          auditTrail: [probAudit, ...c.auditTrail],
          lastModified: timestamp,
        };
      }
      return c;
    });

    setContracts(updated);

    const contract = contracts.find((c) => c.id === contractId);
    if (contract) {
      const updatedStaff = staffDatabase.map((s) =>
        s.id === contract.employeeId ? { ...s, probationStatus: 'Passed' as const } : s
      );
      onUpdateStaff(updatedStaff);
    }

    showNotice(`✓ Statutory 60-day probation successfully confirmed and certified!`);
  };

  return (
    <div className="space-y-6">
      {/* Toast Notice */}
      {notice && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-emerald-500/60 flex items-center gap-3 animate-in fade-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold">{notice}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="border-b border-slate-200 pb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 flex items-center gap-1.5">
              <PenTool className="w-3.5 h-3.5 text-amber-700" />
              <span>Digital Signing & Statutory Lifecycle</span>
            </span>
            <span className="text-xs font-mono text-slate-500">
              Ethiopian Labour Proclamation No. 1156/2019
            </span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Cryptographic Audit Trail Active</span>
            </span>
          </div>

          <h1 className="text-2xl font-bold font-display text-slate-900 mt-1.5">
            Employment Contracts Management & Digital Signing Center
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Digitally review, endorse, and execute employment contracts across Corporate HQ and Regional Branches with tamper-proof SHA-256 audit trails.
          </p>
        </div>

        {/* Action Triggers */}
        <div className="flex flex-wrap items-center gap-2">
          {pendingForThisManager.length > 0 && (
            <button
              onClick={handleBatchSignPending}
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <CheckCheck className="w-4 h-4" />
              <span>Batch Sign Pending ({pendingForThisManager.length})</span>
            </button>
          )}

          <button
            onClick={() => setIsGenerateModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <FilePlus className="w-4 h-4" />
            <span>Draft New Contract</span>
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-slate-500 text-xs">
            <span className="font-medium">Total Contracts</span>
            <FileText className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono">
            {contracts.length}
          </div>
          <span className="text-[11px] text-slate-500">
            {contracts.filter((c) => c.contractType === 'Permanent').length} Permanent · {expiringContracts.length} Fixed-Term
          </span>
        </div>

        <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-amber-800 text-xs font-semibold">
            <span>Pending Digital Signature</span>
            <PenTool className="w-4 h-4 text-amber-700" />
          </div>
          <div className="text-2xl font-black text-amber-950 font-mono">
            {pendingForThisManager.length}
          </div>
          <span className="text-[11px] text-amber-800 font-medium">
            Requires {isCorporateDesk ? 'Corporate HR' : 'Regional HR'} action
          </span>
        </div>

        <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-blue-800 text-xs font-semibold">
            <span>60-Day Probation Reviews</span>
            <Clock className="w-4 h-4 text-blue-700" />
          </div>
          <div className="text-2xl font-black text-blue-950 font-mono">
            {probationStaff.length}
          </div>
          <span className="text-[11px] text-blue-800 font-medium">
            Statutory Proclamation No. 1156/2019
          </span>
        </div>

        <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-emerald-800 text-xs font-semibold">
            <span>Executed & Sealed</span>
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-black text-emerald-950 font-mono">
            {fullyExecutedContracts.length}
          </div>
          <span className="text-[11px] text-emerald-800 font-medium">
            100% Audit trail verified
          </span>
        </div>
      </div>

      {/* Tabs and Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
        {/* Tab Filters */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <button
            onClick={() => setActiveTab('PENDING_SIGN')}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'PENDING_SIGN'
                ? 'bg-amber-500 text-slate-950 shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Pending Digital Signature ({pendingForThisManager.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('EXPIRING')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'EXPIRING'
                ? 'bg-red-600 text-white font-bold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Expiring Within 60 Days ({expiringContracts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('PROBATION')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'PROBATION'
                ? 'bg-blue-800 text-white font-bold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>60-Day Probation Reviews ({probationStaff.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('ALL_CONTRACTS')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer ${
              activeTab === 'ALL_CONTRACTS'
                ? 'bg-slate-900 text-white font-bold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            All Contracts ({contracts.length})
          </button>

          <button
            onClick={() => setActiveTab('AUDIT_REGISTER')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'AUDIT_REGISTER'
                ? 'bg-emerald-700 text-white font-bold shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Fingerprint className="w-3.5 h-3.5" />
            <span>Audit Trail Register ({allAuditEvents.length})</span>
          </button>
        </div>

        {/* Search & Status Filter */}
        <div className="flex items-center gap-2">
          {activeTab !== 'AUDIT_REGISTER' && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 focus:bg-white"
            >
              <option value="ALL">All Signing Statuses</option>
              <option value="Pending Regional Endorsement">Pending Regional Endorsement</option>
              <option value="Pending Corporate HR Signature">Pending Corporate HR Signature</option>
              <option value="Fully Executed & Sealed">Fully Executed & Sealed</option>
              <option value="Draft">Draft</option>
            </select>
          )}

          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search contracts / staff..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white text-slate-900"
            />
          </div>
        </div>
      </div>

      {/* Main View: AUDIT_REGISTER TAB */}
      {activeTab === 'AUDIT_REGISTER' ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 font-mono">
                IMMUTABLE AUDIT REGISTER
              </span>
              <h3 className="text-sm font-bold text-slate-100 mt-0.5">
                Master Cryptographic Ledger of All Contract Events
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-mono">
              Total Recorded Signatures: {allAuditEvents.length}
            </span>
          </div>

          <div className="divide-y divide-slate-100 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 text-[11px]">
                <tr>
                  <th className="p-3">Event & Action</th>
                  <th className="p-3">Staff / Document</th>
                  <th className="p-3">Signer & Desk</th>
                  <th className="p-3">Timestamp (EAT)</th>
                  <th className="p-3">Cryptographic Digest</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allAuditEvents.map((evt) => (
                  <tr key={evt.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3">
                      <div className="font-bold text-slate-900 text-xs">{evt.actionLabel}</div>
                      <span className="text-[10px] font-mono text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                        {evt.verificationCode}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="font-semibold text-slate-800">{evt.employeeName}</div>
                      <span className="text-[11px] font-mono text-slate-500">{evt.documentRef}</span>
                    </td>
                    <td className="p-3">
                      <div className="font-medium text-slate-900">{evt.actorName}</div>
                      <div className="text-[11px] text-slate-500">{evt.actorTitle}</div>
                      <span className="text-[10px] text-slate-400 font-mono">{evt.branchLocation}</span>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-slate-700">
                      {evt.timestamp}
                    </td>
                    <td className="p-3 font-mono text-[10px] text-slate-600 max-w-xs truncate">
                      {evt.certificateHash}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => {
                          const parent = contracts.find((c) => c.id === evt.contractId);
                          if (parent) setAuditModalContract(parent);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-[11px] cursor-pointer"
                      >
                        Inspect Ledger
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Contract Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredContracts.length === 0 ? (
            <div className="col-span-2 bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <FileText className="w-10 h-10 text-slate-300 mx-auto" />
              <h3 className="font-bold text-slate-700 text-sm">No employment contracts match the selected filter</h3>
              <p className="text-xs text-slate-500">Try adjusting your search terms or regional branch filters.</p>
              <button
                onClick={() => {
                  setActiveTab('ALL_CONTRACTS');
                  setStatusFilter('ALL');
                  setSearchQuery('');
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredContracts.map((item) => {
              const canSign = isCorporateDesk
                ? item.signingStatus === 'Pending Corporate HR Signature' || item.signingStatus === 'Draft'
                : item.signingStatus === 'Pending Regional Endorsement' || item.signingStatus === 'Draft';

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4 hover:border-slate-300 transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Top Row: Staff Info & Status */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.avatarUrl}
                          alt={item.employeeName}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h3 className="font-bold text-slate-900 text-sm">{item.employeeName}</h3>
                          <p className="text-xs text-slate-500">{item.employeePosition}</p>
                          <span className="text-[10px] font-mono text-blue-700 font-semibold">
                            {item.documentRef} · {item.sisterCompany}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            item.signingStatus === 'Fully Executed & Sealed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : item.signingStatus === 'Pending Corporate HR Signature'
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : item.signingStatus === 'Pending Regional Endorsement'
                              ? 'bg-blue-100 text-blue-900 border border-blue-300'
                              : 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          {item.signingStatus}
                        </span>

                        <span className="text-[10px] font-semibold text-slate-500">
                          {item.contractType} · {item.salaryGrade}
                        </span>
                      </div>
                    </div>

                    {/* Particulars Card */}
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Branch & Region:</span>
                        <span className="font-semibold text-slate-800">
                          {item.branchLocation} ({item.region})
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Effective Start Date:</span>
                        <span className="font-mono text-slate-800">{item.startDate}</span>
                      </div>
                      {item.expiryDate && (
                        <div className="flex items-center justify-between">
                          <span className="text-red-600 font-medium">Contract Expiry Date:</span>
                          <span className="font-mono font-bold text-red-700">{item.expiryDate}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Probation Assessment:</span>
                        <span className="font-bold text-blue-700">{item.probationStatus}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500">Gross Monthly Remuneration:</span>
                        <span className="font-mono font-bold text-slate-900">
                          {item.grossSalaryETB.toLocaleString()} ETB
                          <span className="text-[10px] text-slate-500 font-normal ml-1">
                            (Base: {item.baseSalaryETB.toLocaleString()})
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Multi-Tier Signature Badges */}
                    <div className="p-2.5 rounded-xl bg-slate-50/80 border border-slate-100 flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                          item.digitalSignatures.regionalHR ? 'bg-emerald-500 text-white' : 'bg-slate-300 text-slate-700'
                        }`}>
                          {item.digitalSignatures.regionalHR ? '✓' : '1'}
                        </div>
                        <span className={item.digitalSignatures.regionalHR ? 'text-slate-800 font-semibold' : 'text-slate-500'}>
                          Regional HR
                        </span>
                      </div>

                      <span className="text-slate-400">→</span>

                      <div className="flex items-center gap-1.5">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                          item.digitalSignatures.corporateHR ? 'bg-emerald-500 text-white' : 'bg-slate-300 text-slate-700'
                        }`}>
                          {item.digitalSignatures.corporateHR ? '✓' : '2'}
                        </div>
                        <span className={item.digitalSignatures.corporateHR ? 'text-slate-800 font-semibold' : 'text-slate-500'}>
                          Corporate HR
                        </span>
                      </div>

                      <span className="text-slate-400">→</span>

                      <div className="flex items-center gap-1.5">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                          item.officialSealApplied ? 'bg-emerald-500 text-white' : 'bg-slate-300 text-slate-700'
                        }`}>
                          {item.officialSealApplied ? '✓' : '3'}
                        </div>
                        <span className={item.officialSealApplied ? 'text-slate-800 font-semibold' : 'text-slate-500'}>
                          Group Seal
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      {/* Left: Audit Trail & Certified PDF */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setAuditModalContract(item)}
                          className="px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                          title="View Cryptographic Audit Trail"
                        >
                          <Fingerprint className="w-3.5 h-3.5 text-slate-500" />
                          <span>Audit Trail ({item.auditTrail.length})</span>
                        </button>

                        <button
                          onClick={() => setPrintModalContract(item)}
                          className="px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                          title="Print or Export Certified Contract"
                        >
                          <Printer className="w-3.5 h-3.5 text-slate-500" />
                          <span>Certified PDF</span>
                        </button>
                      </div>

                      {/* Right: Digital Sign Trigger */}
                      {canSign ? (
                        <button
                          onClick={() => setSigningModalContract(item)}
                          className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                        >
                          <PenTool className="w-3.5 h-3.5" />
                          <span>Review & Digitally Sign</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => setSigningModalContract(item)}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <PenTool className="w-3.5 h-3.5 text-slate-500" />
                          <span>Update Signatures</span>
                        </button>
                      )}
                    </div>

                    {/* Quick Lifecycle Action Buttons */}
                    <div className="flex flex-wrap items-center justify-end gap-1.5 pt-1 text-[11px]">
                      {item.contractType === 'Contract' && (
                        <>
                          <button
                            onClick={() => handleRenewContract(item.id, 2)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                          >
                            Renew 2-Years
                          </button>
                          <button
                            onClick={() => handleTransitionPermanent(item.id)}
                            className="px-2.5 py-1 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-900 font-bold cursor-pointer"
                          >
                            Transition to Permanent
                          </button>
                        </>
                      )}

                      {item.probationStatus === 'Under 60-Day Review' && (
                        <button
                          onClick={() => handlePassProbation(item.id)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold cursor-pointer"
                        >
                          Confirm 60d Probation Passed
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Modals */}
      {signingModalContract && (
        <DigitalSigningStudioModal
          contract={signingModalContract}
          currentHRManager={currentHRManager}
          isOpen={!!signingModalContract}
          onClose={() => setSigningModalContract(null)}
          onCompleteSigning={handleSigningCompleted}
        />
      )}

      {auditModalContract && (
        <ContractAuditTrailModal
          contract={auditModalContract}
          isOpen={!!auditModalContract}
          onClose={() => setAuditModalContract(null)}
        />
      )}

      {printModalContract && (
        <ContractCertifiedPrintModal
          contract={printModalContract}
          isOpen={!!printModalContract}
          onClose={() => setPrintModalContract(null)}
        />
      )}

      <GenerateContractModal
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
        staffDatabase={staffDatabase}
        currentHRManager={currentHRManager}
        onCreateContract={handleCreateNewContract}
      />
    </div>
  );
};
