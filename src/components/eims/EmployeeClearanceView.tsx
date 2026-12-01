import React, { useState, useMemo } from 'react';
import {
  EmployeeClearanceCase,
  ClearanceCategory,
  ClearanceDiscrepancyItem,
  UserProfile,
} from '../../types';
import {
  INITIAL_EMPLOYEE_CLEARANCES,
  REGIONAL_STAFF_DATABASE,
  INITIAL_GIG_SAVING_ACCOUNTS,
} from '../../data/mockData';
import {
  ClipboardCheck,
  ShieldCheck,
  Scale,
  Plus,
  Search,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Printer,
  X,
  Package,
  DollarSign,
  Cpu,
  Briefcase,
  MessageSquare,
  ArrowRight,
  Lock,
  Check,
  Ban,
} from 'lucide-react';

interface EmployeeClearanceViewProps {
  currentUser: UserProfile;
  isAdmin?: boolean;
  clearances?: EmployeeClearanceCase[];
  onUpdateClearances?: (updated: EmployeeClearanceCase[]) => void;
}

const CATEGORY_SUBITEMS: Record<ClearanceCategory, string[]> = {
  'Company Property Damage/Loss': [
    'Laptop / Workstation',
    'Corporate Phone / Tablet',
    'Tools & Maintenance Gear',
    'Vehicle & Fleet Tools',
    'Uniform & PPE',
    'Keys & Padlocks',
    'Access Card / Badge',
    'Office Furniture',
    'Heavy Machinery / Equipment',
  ],
  'Financial Issues': [
    'Outstanding Salary Advance',
    'Staff Emergency / Housing Loan Balance',
    'Corporate Card Balance',
    'Unpaid Expenses',
    'Unreturned Petty Cash',
    'Unaccounted Client Money',
  ],
  'IT & Security Issues': [
    'Unreturned Devices',
    'Missing Company Data / Backups',
    'Unauthorized Access / Privilege Breach',
    'Unreturned Tokens / Hardware Keys',
    'Documented Access Reset / Replacement Cost',
    'Documented Security Incident Investigation Cost',
  ],
  'Operational Handover Issues': [
    'Unreturned Client Files',
    'Unfinished Mandatory Handover',
    'Missing Stock / Inventory (Documented Loss)',
  ],
};

export const EmployeeClearanceView: React.FC<EmployeeClearanceViewProps> = ({
  currentUser,
  isAdmin = false,
  clearances: externalClearances,
  onUpdateClearances,
}) => {
  const [localClearances, setLocalClearances] = useState<EmployeeClearanceCase[]>(
    externalClearances || INITIAL_EMPLOYEE_CLEARANCES
  );

  const clearances = externalClearances || localClearances;
  const setClearances = (next: EmployeeClearanceCase[]) => {
    setLocalClearances(next);
    if (onUpdateClearances) onUpdateClearances(next);
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(clearances[0]?.id || '');
  const [toast, setToast] = useState<string | null>(null);

  // Initiate New Clearance Modal
  const [isInitiateModalOpen, setIsInitiateModalOpen] = useState(false);
  const [initEmpId, setInitEmpId] = useState(REGIONAL_STAFF_DATABASE[0]?.id || 'GIG-EMP-2089');
  const [initExitType, setInitExitType] =
    useState<EmployeeClearanceCase['exitType']>('Resignation');
  const [initLastDay, setInitLastDay] = useState('2026-11-15');
  const [initUnusedLeaveDays, setInitUnusedLeaveDays] = useState(8);
  const [initBonusOwed, setInitBonusOwed] = useState(0);

  // Add Discrepancy Item Modal
  const [isDiscrepancyModalOpen, setIsDiscrepancyModalOpen] = useState(false);
  const [discCategory, setDiscCategory] = useState<ClearanceCategory>(
    'Company Property Damage/Loss'
  );
  const [discSubItem, setDiscSubItem] = useState<string>(
    CATEGORY_SUBITEMS['Company Property Damage/Loss'][0]
  );
  const [discDescription, setDiscDescription] = useState('');
  const [discEvidenceRef, setDiscEvidenceRef] = useState('');
  const [discEvidenceNotes, setDiscEvidenceNotes] = useState('');
  const [discHasDocLoss, setDiscHasDocLoss] = useState(true);
  const [discAmountETB, setDiscAmountETB] = useState<number>(0);

  // Employee Dispute Modal
  const [disputeTargetItem, setDisputeTargetItem] = useState<ClearanceDiscrepancyItem | null>(null);
  const [disputeRebuttalNote, setDisputeRebuttalNote] = useState('');
  const [disputeEvidenceRef, setDisputeEvidenceRef] = useState('');

  // HR Resolution Modal for disputed/pending item
  const [resolveTargetItem, setResolveTargetItem] = useState<ClearanceDiscrepancyItem | null>(null);
  const [resolveFinalAmount, setResolveFinalAmount] = useState<number>(0);
  const [resolveNote, setResolveNote] = useState('');
  const [resolveWaive, setResolveWaive] = useState(false);

  // Printable Clearance Certificate Modal
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [counterSignStatement, setCounterSignStatement] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  // Visibility filter: Admins see all or filtered; employees see their own + any case where they are assessor or viewing own exit clearance
  const visibleCases = useMemo(() => {
    return clearances.filter((c) => {
      if (!isAdmin && c.employeeId !== currentUser.id) {
        // Still allow employee to inspect sample reconciliation case if they have none of their own,
        // OR restrict strictly to own if employee has one. Let's check:
        const hasOwn = clearances.some((own) => own.employeeId === currentUser.id);
        if (hasOwn) return false;
      }
      if (statusFilter !== 'ALL' && c.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          c.employeeName.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q) ||
          c.department.toLowerCase().includes(q) ||
          c.branchLocation.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [clearances, isAdmin, currentUser.id, statusFilter, searchQuery]);

  const activeCase =
    visibleCases.find((c) => c.id === selectedCaseId) || visibleCases[0] || null;

  // Financial Settlement Calculations (Fair Reconciliation)
  const settlementSummary = useMemo(() => {
    if (!activeCase) {
      return {
        totalCredits: 0,
        agreedDeductions: 0,
        disputedHeldAmount: 0,
        pendingReviewAmount: 0,
        netFinalSettlement: 0,
        unresolvedCount: 0,
      };
    }

    const totalCredits = activeCase.creditItems.reduce((sum, item) => sum + item.amountETB, 0);

    const agreedDeductions = activeCase.discrepancyItems
      .filter(
        (d) =>
          d.isMonetaryChargeable &&
          (d.employeeResponseStatus === 'Agreed & Confirmed' ||
            (d.employeeResponseStatus === 'Resolved / Waived' && d.assessedAmountETB > 0))
      )
      .reduce((sum, d) => sum + d.assessedAmountETB, 0);

    const disputedHeldAmount = activeCase.discrepancyItems
      .filter((d) => d.employeeResponseStatus === 'Disputed (Under Fair Review)')
      .reduce((sum, d) => sum + d.assessedAmountETB, 0);

    const pendingReviewAmount = activeCase.discrepancyItems
      .filter((d) => d.employeeResponseStatus === 'Pending Employee Review')
      .reduce((sum, d) => sum + d.assessedAmountETB, 0);

    const unresolvedCount = activeCase.discrepancyItems.filter(
      (d) =>
        d.employeeResponseStatus === 'Pending Employee Review' ||
        d.employeeResponseStatus === 'Disputed (Under Fair Review)'
    ).length;

    return {
      totalCredits,
      agreedDeductions,
      disputedHeldAmount,
      pendingReviewAmount,
      netFinalSettlement: totalCredits - agreedDeductions,
      unresolvedCount,
    };
  }, [activeCase]);

  const handleCategoryChange = (cat: ClearanceCategory) => {
    setDiscCategory(cat);
    setDiscSubItem(CATEGORY_SUBITEMS[cat][0]);
    if (cat === 'Operational Handover Issues') {
      setDiscHasDocLoss(false);
      setDiscAmountETB(0);
    } else {
      setDiscHasDocLoss(true);
    }
  };

  // Initiate New Clearance Case
  const handleInitiateCase = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = REGIONAL_STAFF_DATABASE.find((s) => s.id === initEmpId);
    if (!emp) return;

    const dailyRate = Math.round((emp.baseSalaryETB + emp.regionalHardshipAllowanceETB) / 26);
    const leavePayout = Math.max(0, initUnusedLeaveDays) * dailyRate;
    const savingAcct = INITIAL_GIG_SAVING_ACCOUNTS.find((a) => a.employeeId === emp.id);

    const creditItems: EmployeeClearanceCase['creditItems'] = [
      {
        id: `CRD-${Date.now()}-1`,
        creditType: 'Final Pay',
        description: `Pro-rata monthly salary & hardship allowance for ${emp.fullName}`,
        amountETB: emp.baseSalaryETB + emp.regionalHardshipAllowanceETB,
        verifiedBy: 'Alemayehu Kebede (Corporate Finance)',
      },
      {
        id: `CRD-${Date.now()}-2`,
        creditType: 'Accrued Leave Payout',
        description: `${initUnusedLeaveDays} unused statutory annual leave days encashed (Proc. 1156/2019)`,
        amountETB: leavePayout,
        verifiedBy: 'Corporate HR Payroll Desk',
      },
    ];

    if (savingAcct) {
      creditItems.push({
        id: `CRD-${Date.now()}-3`,
        creditType: 'GIG Saving Balance',
        description: 'GIG Cooperative savings principal + corporate match + accrued yield',
        amountETB: savingAcct.totalBalanceETB,
        verifiedBy: 'GIG Staff Savings Cooperative',
      });
    }

    if (initBonusOwed > 0) {
      creditItems.push({
        id: `CRD-${Date.now()}-4`,
        creditType: 'Bonus / Commission Owed',
        description: 'Verified quarterly KPI / operational bonus owed prior to separation',
        amountETB: initBonusOwed,
        verifiedBy: 'Department Manager & Corporate HR',
      });
    }

    const newCase: EmployeeClearanceCase = {
      id: `CLR-2026-${Math.floor(100 + Math.random() * 899)}`,
      employeeId: emp.id,
      employeeName: emp.fullName,
      department: emp.department,
      position: emp.position,
      branchLocation: emp.branchLocation,
      exitType: initExitType,
      lastWorkingDay: initLastDay,
      initiatedDate: new Date().toISOString().slice(0, 10),
      initiatedBy: currentUser.fullName,
      status: 'Department Reviews',
      creditItems,
      discrepancyItems: [],
      departmentSignOffs: [
        { department: 'Property & Assets', officerName: 'Asset Custody Desk', status: 'Pending' },
        { department: 'Finance & Payroll', officerName: 'Alemayehu Kebede', status: 'Pending' },
        { department: 'IT & Security', officerName: 'Amanuel Demelash', status: 'Pending' },
        { department: 'Operations & Handover', officerName: 'Department Head', status: 'Pending' },
        { department: 'Corporate HR', officerName: 'Dawit Bekele', status: 'Pending' },
      ],
      employeeCounterSigned: false,
    };

    setClearances([newCase, ...clearances]);
    setSelectedCaseId(newCase.id);
    setIsInitiateModalOpen(false);
    showToast(`Exit clearance case ${newCase.id} initiated for ${emp.fullName}.`);
  };

  // Add Discrepancy Item (Enforcing documented evidence & no arbitrary handover charges)
  const handleAddDiscrepancy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCase || !discDescription.trim()) return;

    const effectiveLossFlag =
      discCategory === 'Operational Handover Issues' || discCategory === 'IT & Security Issues'
        ? discHasDocLoss
        : true;

    const enforcedAmount = effectiveLossFlag ? Math.max(0, Number(discAmountETB) || 0) : 0;

    if (enforcedAmount > 0 && !discEvidenceRef.trim()) {
      showToast('Documented Evidence Reference (invoice, inspection report, or log) is mandatory for any monetary assessment.');
      return;
    }

    const newItem: ClearanceDiscrepancyItem = {
      id: `DISC-${Date.now().toString().slice(-5)}`,
      category: discCategory,
      subItem: discSubItem,
      description: discDescription.trim(),
      documentedEvidenceRef: discEvidenceRef.trim() || 'NON-MONETARY-LOG',
      evidenceNotes:
        discEvidenceNotes.trim() ||
        (enforcedAmount === 0
          ? 'Recorded for handover tracking without monetary deduction.'
          : 'Documented supporting evidence attached for employee review.'),
      hasClearDocumentedLoss: effectiveLossFlag,
      assessedAmountETB: enforcedAmount,
      isMonetaryChargeable: enforcedAmount > 0 && effectiveLossFlag,
      departmentAssessorName: currentUser.fullName,
      departmentAssessorRole: currentUser.position,
      assessedAt: new Date().toISOString().slice(0, 16).replace('T', ' ') + ' EAT',
      employeeResponseStatus: enforcedAmount === 0 ? 'Resolved / Waived' : 'Pending Employee Review',
    };

    const updated = clearances.map((c) => {
      if (c.id !== activeCase.id) return c;
      return {
        ...c,
        status: 'Employee Reconciliation & Dispute Window' as const,
        discrepancyItems: [newItem, ...c.discrepancyItems],
      };
    });

    setClearances(updated);
    setIsDiscrepancyModalOpen(false);
    setDiscDescription('');
    setDiscEvidenceRef('');
    setDiscEvidenceNotes('');
    setDiscAmountETB(0);
    showToast(
      enforcedAmount > 0
        ? `Documented clearance item (${newItem.subItem}) logged for employee reconciliation.`
        : `Non-monetary handover record logged (ETB 0 deduction per Fair Clearance Policy).`
    );
  };

  // Employee Agrees to Item
  const handleEmployeeAgree = (itemId: string) => {
    if (!activeCase) return;
    const updated = clearances.map((c) => {
      if (c.id !== activeCase.id) return c;
      return {
        ...c,
        discrepancyItems: c.discrepancyItems.map((d) =>
          d.id === itemId
            ? {
                ...d,
                employeeResponseStatus: 'Agreed & Confirmed' as const,
                employeeRebuttalNote: 'Reviewed evidence and confirmed reconciliation amount.',
              }
            : d
        ),
      };
    });
    setClearances(updated);
    showToast('Item confirmed and included in final settlement ledger.');
  };

  // Employee Submits Dispute
  const handleSubmitDispute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCase || !disputeTargetItem || !disputeRebuttalNote.trim()) return;

    const updated = clearances.map((c) => {
      if (c.id !== activeCase.id) return c;
      return {
        ...c,
        status: 'Joint Fair Resolution' as const,
        discrepancyItems: c.discrepancyItems.map((d) =>
          d.id === disputeTargetItem.id
            ? {
                ...d,
                employeeResponseStatus: 'Disputed (Under Fair Review)' as const,
                employeeRebuttalNote: disputeRebuttalNote.trim(),
                employeeEvidenceRef: disputeEvidenceRef.trim() || undefined,
              }
            : d
        ),
      };
    });

    setClearances(updated);
    setDisputeTargetItem(null);
    setDisputeRebuttalNote('');
    setDisputeEvidenceRef('');
    showToast('Dispute recorded. Automatic deduction is paused pending Joint Fair Resolution.');
  };

  // HR / Joint Committee Resolves Disputed Item
  const handleSubmitResolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCase || !resolveTargetItem) return;

    const finalAmt = resolveWaive ? 0 : Math.max(0, Number(resolveFinalAmount) || 0);
    const updated = clearances.map((c) => {
      if (c.id !== activeCase.id) return c;
      return {
        ...c,
        discrepancyItems: c.discrepancyItems.map((d) =>
          d.id === resolveTargetItem.id
            ? {
                ...d,
                assessedAmountETB: finalAmt,
                isMonetaryChargeable: finalAmt > 0,
                employeeResponseStatus: 'Resolved / Waived' as const,
                resolutionDecisionNote:
                  resolveNote.trim() ||
                  (resolveWaive
                    ? 'Claim waived after joint evidence verification.'
                    : `Fair reconciled settlement finalized at ETB ${finalAmt.toLocaleString()}.`),
                resolvedBy: currentUser.fullName,
                resolvedAt: new Date().toISOString().slice(0, 10),
              }
            : d
        ),
      };
    });

    setClearances(updated);
    setResolveTargetItem(null);
    setResolveNote('');
    setResolveWaive(false);
    showToast('Joint Fair Resolution recorded on discrepancy item.');
  };

  // Toggle Department Sign-Off
  const handleToggleDeptSignOff = (
    dept: EmployeeClearanceCase['departmentSignOffs'][number]['department'],
    newStatus: 'Cleared' | 'Hold - Documented Issue'
  ) => {
    if (!activeCase) return;
    const updated = clearances.map((c) => {
      if (c.id !== activeCase.id) return c;
      return {
        ...c,
        departmentSignOffs: c.departmentSignOffs.map((s) =>
          s.department === dept
            ? {
                ...s,
                status: newStatus,
                officerName: currentUser.fullName,
                signedAt: new Date().toISOString().slice(0, 10),
              }
            : s
        ),
      };
    });
    setClearances(updated);
    showToast(`${dept} sign-off updated to ${newStatus}.`);
  };

  // Employee Counter-Sign Final Settlement
  const handleEmployeeCounterSign = () => {
    if (!activeCase) return;
    const updated = clearances.map((c) => {
      if (c.id !== activeCase.id) return c;
      return {
        ...c,
        employeeCounterSigned: true,
        employeeCounterSignedAt: new Date().toISOString().slice(0, 16).replace('T', ' ') + ' EAT',
        employeeFinalStatement:
          counterSignStatement.trim() ||
          'I have reviewed the documented clearance items and net settlement statement.',
      };
    });
    setClearances(updated);
    setCounterSignStatement('');
    showToast('Employee counter-signature recorded on exit reconciliation.');
  };

  // HR Finalize Clearance Case
  const handleHRFinalApprove = () => {
    if (!activeCase) return;
    if (settlementSummary.unresolvedCount > 0) {
      showToast(
        'Cannot finalize clearance while disputed or pending items remain unresolved.'
      );
      return;
    }

    const updated = clearances.map((c) => {
      if (c.id !== activeCase.id) return c;
      return {
        ...c,
        status: 'Cleared & Settled' as const,
        hrFinalApprovedBy: currentUser.fullName,
        hrFinalApprovedAt: new Date().toISOString().slice(0, 16).replace('T', ' ') + ' EAT',
        departmentSignOffs: c.departmentSignOffs.map((s) =>
          s.department === 'Corporate HR'
            ? {
                ...s,
                status: 'Cleared' as const,
                officerName: currentUser.fullName,
                signedAt: new Date().toISOString().slice(0, 10),
                notes: 'Final exit reconciliation settled and clearance certificate issued.',
              }
            : s
        ),
      };
    });
    setClearances(updated);
    showToast(`Clearance ${activeCase.id} finalized and official certificate ready.`);
  };

  const getCategoryIcon = (cat: ClearanceCategory) => {
    switch (cat) {
      case 'Company Property Damage/Loss':
        return <Package className="w-4 h-4 text-amber-700" />;
      case 'Financial Issues':
        return <DollarSign className="w-4 h-4 text-emerald-700" />;
      case 'IT & Security Issues':
        return <Cpu className="w-4 h-4 text-blue-700" />;
      case 'Operational Handover Issues':
        return <Briefcase className="w-4 h-4 text-purple-700" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-amber-300 uppercase tracking-wider">
              <Scale className="w-4 h-4" />
              <span>Employee Clearance &amp; Fair Exit Reconciliation</span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-300">Proc. No. 1156/2019 &amp; Audit Policy</span>
            </div>
            <h1 className="text-2xl font-bold font-display text-white">
              Employee Exit Clearance &amp; Two-Sided Settlement Desk
            </h1>
            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              Structured, fair, documented reconciliation before employee separation across company property,
              financial advances/owed pay, IT/security tokens, and operational handover. Arbitrary deductions are
              prohibited—every charge requires documented proof and employee review/dispute rights.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {isAdmin && (
              <button
                type="button"
                onClick={() => setIsInitiateModalOpen(true)}
                className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Initiate Clearance</span>
              </button>
            )}
            {activeCase && (
              <button
                type="button"
                onClick={() => setIsCertificateOpen(true)}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-amber-300" />
                <span>Clearance Certificate</span>
              </button>
            )}
          </div>
        </div>

        {/* Fair Reconciliation Rules Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs">
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="font-bold text-amber-300 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              <span>1. Evidence Required for Charges</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1">
              Damage, missing stock, or IT security costs require inspection reports, invoices, or audit logs.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="font-bold text-emerald-300 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>2. Right to Review &amp; Dispute</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1">
              Disputed items are held out of automatic deduction until resolved jointly by HR, assessor, and employee.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="font-bold text-sky-300 flex items-center gap-1.5">
              <Ban className="w-3.5 h-3.5" />
              <span>3. Handover Rule Enforced</span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1">
              Only charge money if there is a clear, documented loss — never for subjective &ldquo;poor handover.&rdquo;
            </p>
          </div>
        </div>
      </div>

      {toast && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Case Selector + Filter Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List of Clearance Cases */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold font-display text-sm text-slate-900">
              Clearance Dockets ({visibleCases.length})
            </h2>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-[11px] border border-slate-200 rounded-lg px-2 py-1 bg-slate-50 font-medium text-slate-700"
            >
              <option value="ALL">All Statuses</option>
              <option value="Department Reviews">Department Reviews</option>
              <option value="Employee Reconciliation & Dispute Window">Employee Review</option>
              <option value="Joint Fair Resolution">Joint Fair Resolution</option>
              <option value="Cleared & Settled">Cleared &amp; Settled</option>
            </select>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search employee, branch, or case ID..."
              className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-blue-600"
            />
          </div>

          <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
            {visibleCases.map((c) => {
              const isSelected = activeCase?.id === c.id;
              const disputedCount = c.discrepancyItems.filter(
                (d) => d.employeeResponseStatus === 'Disputed (Under Fair Review)'
              ).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCaseId(c.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                    isSelected
                      ? 'bg-blue-50/70 border-blue-400'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono font-bold text-blue-700">{c.id}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        c.status === 'Cleared & Settled'
                          ? 'bg-emerald-100 text-emerald-800'
                          : c.status === 'Joint Fair Resolution'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {c.status === 'Employee Reconciliation & Dispute Window'
                        ? 'Reconciliation'
                        : c.status}
                    </span>
                  </div>
                  <div className="font-bold text-slate-900 text-sm">{c.employeeName}</div>
                  <div className="text-[11px] text-slate-500">
                    {c.position} · {c.exitType}
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1">
                    <span>Last Day: {c.lastWorkingDay}</span>
                    {disputedCount > 0 && (
                      <span className="text-amber-700 font-bold">
                        {disputedCount} Disputed Item
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Workspace */}
        {activeCase ? (
          <div className="lg:col-span-8 space-y-5">
            {/* Case Header & Two-Sided Net Settlement Summary */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                    <span className="font-bold text-blue-700">{activeCase.id}</span>
                    <span>·</span>
                    <span>{activeCase.employeeId}</span>
                    <span>·</span>
                    <span>{activeCase.exitType}</span>
                  </div>
                  <h2 className="text-xl font-bold font-display text-slate-900 mt-0.5">
                    {activeCase.employeeName}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {activeCase.position} · {activeCase.department} · {activeCase.branchLocation}
                  </p>
                </div>

                <div className="text-left sm:text-right text-xs space-y-1">
                  <span
                    className={`inline-block px-3 py-1 rounded-full font-bold text-[11px] border ${
                      activeCase.status === 'Cleared & Settled'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-amber-50 text-amber-900 border-amber-200'
                    }`}
                  >
                    {activeCase.status}
                  </span>
                  <div className="text-[11px] font-mono text-slate-500">
                    Last Working Day: <strong className="text-slate-800">{activeCase.lastWorkingDay}</strong>
                  </div>
                </div>
              </div>

              {/* Financial Reconciliation Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="text-[11px] text-slate-500 font-medium">Credits Owed to Staff</div>
                  <div className="text-lg font-bold font-mono tabular-nums text-emerald-700 mt-0.5">
                    +ETB {settlementSummary.totalCredits.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-500">Pay, leave, savings, bonus</div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
                  <div className="text-[11px] text-slate-500 font-medium">Confirmed Deductions</div>
                  <div className="text-lg font-bold font-mono tabular-nums text-rose-700 mt-0.5">
                    -ETB {settlementSummary.agreedDeductions.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-500">Agreed or jointly resolved</div>
                </div>

                <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50">
                  <div className="text-[11px] text-amber-800 font-medium">Held / Disputed</div>
                  <div className="text-lg font-bold font-mono tabular-nums text-amber-800 mt-0.5">
                    ETB {(settlementSummary.disputedHeldAmount + settlementSummary.pendingReviewAmount).toLocaleString()}
                  </div>
                  <div className="text-[10px] text-amber-700">Paused pending fair review</div>
                </div>

                <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/60">
                  <div className="text-[11px] text-blue-900 font-semibold">Net Final Settlement</div>
                  <div className="text-lg font-bold font-mono tabular-nums text-blue-950 mt-0.5">
                    ETB {settlementSummary.netFinalSettlement.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-blue-700">Payable upon clearance</div>
                </div>
              </div>
            </div>

            {/* Two-Sided Credits Owed Section */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="font-bold font-display text-sm text-slate-900">
                  Employee Credits &amp; Entitlements Owed ({activeCase.creditItems.length})
                </h3>
                <span className="text-xs font-mono font-bold text-emerald-700 tabular-nums">
                  Total: ETB {settlementSummary.totalCredits.toLocaleString()}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {activeCase.creditItems.map((cr) => (
                  <div
                    key={cr.id}
                    className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="space-y-0.5">
                      <span className="font-bold text-slate-900 block">{cr.creditType}</span>
                      <p className="text-[11px] text-slate-600">{cr.description}</p>
                      <span className="text-[10px] text-slate-400 font-mono block">
                        Verified: {cr.verifiedBy}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-emerald-700 tabular-nums shrink-0">
                      +ETB {cr.amountETB.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Category Documented Discrepancies & Fair Reconciliation Ledger */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold font-display text-sm text-slate-900">
                    4-Category Exit Inspection &amp; Fair Reconciliation Ledger
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Property damage/loss · Financial issues · IT/security · Operational handover
                  </p>
                </div>

                {isAdmin && activeCase.status !== 'Cleared & Settled' && (
                  <button
                    type="button"
                    onClick={() => setIsDiscrepancyModalOpen(true)}
                    className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Log Documented Issue</span>
                  </button>
                )}
              </div>

              {activeCase.discrepancyItems.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto mb-1.5" />
                  <span>No property, financial, IT, or handover discrepancies logged on this clearance case.</span>
                </div>
              ) : (
                <div className="space-y-3">
                  {activeCase.discrepancyItems.map((item) => {
                    const isDisputed = item.employeeResponseStatus === 'Disputed (Under Fair Review)';
                    const isPending = item.employeeResponseStatus === 'Pending Employee Review';
                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-xl border space-y-3 text-xs ${
                          isDisputed
                            ? 'border-amber-300 bg-amber-50/40'
                            : 'border-slate-200 bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1.5 font-bold text-slate-900">
                                {getCategoryIcon(item.category)}
                                <span>{item.category}</span>
                              </span>
                              <span className="text-slate-400">·</span>
                              <span className="font-semibold text-blue-800">{item.subItem}</span>
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  item.employeeResponseStatus === 'Agreed & Confirmed'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : item.employeeResponseStatus === 'Disputed (Under Fair Review)'
                                    ? 'bg-amber-100 text-amber-900'
                                    : item.employeeResponseStatus === 'Resolved / Waived'
                                    ? 'bg-slate-100 text-slate-700'
                                    : 'bg-blue-100 text-blue-800'
                                }`}
                              >
                                {item.employeeResponseStatus}
                              </span>
                            </div>
                            <p className="text-slate-700 leading-relaxed">{item.description}</p>
                          </div>

                          <div className="text-left sm:text-right shrink-0">
                            <div
                              className={`text-sm font-mono font-bold tabular-nums ${
                                item.isMonetaryChargeable ? 'text-rose-700' : 'text-slate-500'
                              }`}
                            >
                              {item.isMonetaryChargeable
                                ? `ETB ${item.assessedAmountETB.toLocaleString()}`
                                : 'ETB 0 (Non-Monetary)'}
                            </div>
                            <div className="text-[10px] text-slate-400 font-mono">
                              {item.assessedAt}
                            </div>
                          </div>
                        </div>

                        {/* Evidence Box */}
                        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 text-[11px] space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono font-semibold text-slate-800">
                              Evidence Ref: {item.documentedEvidenceRef}
                            </span>
                            <span className="text-slate-500">
                              Assessor: {item.departmentAssessorName} ({item.departmentAssessorRole})
                            </span>
                          </div>
                          <p className="text-slate-600">{item.evidenceNotes}</p>
                        </div>

                        {/* Employee Rebuttal / Resolution History */}
                        {item.employeeRebuttalNote && (
                          <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-lg text-[11px] text-blue-950 space-y-1">
                            <div className="font-bold flex items-center justify-between">
                              <span>Employee Review / Rebuttal Statement</span>
                              {item.employeeEvidenceRef && (
                                <span className="font-mono text-blue-700">
                                  Counter Ref: {item.employeeEvidenceRef}
                                </span>
                              )}
                            </div>
                            <p>{item.employeeRebuttalNote}</p>
                          </div>
                        )}

                        {item.resolutionDecisionNote && (
                          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-[11px] text-emerald-950">
                            <span className="font-bold block">Joint Fair Resolution Outcome:</span>
                            <p className="mt-0.5">{item.resolutionDecisionNote}</p>
                          </div>
                        )}

                        {/* Interactive Employee & HR Resolution Controls */}
                        {activeCase.status !== 'Cleared & Settled' && (
                          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                            {(isPending || isDisputed) && (
                              <button
                                type="button"
                                onClick={() => handleEmployeeAgree(item.id)}
                                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Employee: Agree &amp; Confirm</span>
                              </button>
                            )}
                            {isPending && (
                              <button
                                type="button"
                                onClick={() => {
                                  setDisputeTargetItem(item);
                                  setDisputeRebuttalNote('');
                                  setDisputeEvidenceRef('');
                                }}
                                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>Employee: Dispute Assessment</span>
                              </button>
                            )}
                            {isAdmin && (isDisputed || isPending) && (
                              <button
                                type="button"
                                onClick={() => {
                                  setResolveTargetItem(item);
                                  setResolveFinalAmount(item.assessedAmountETB);
                                  setResolveNote('');
                                  setResolveWaive(false);
                                }}
                                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                              >
                                <Scale className="w-3.5 h-3.5 text-amber-400" />
                                <span>Joint Fair Resolution</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Multi-Department Sign-Off Matrix & Final Counter-Sign */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h3 className="font-bold font-display text-sm text-slate-900">
                  Inter-Departmental Sign-Off Matrix
                </h3>
                <span className="text-[11px] font-mono text-slate-500">
                  {activeCase.departmentSignOffs.filter((s) => s.status === 'Cleared').length}/
                  {activeCase.departmentSignOffs.length} Cleared
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3 font-bold">Department</th>
                      <th className="py-2.5 px-3 font-bold">Responsible Officer</th>
                      <th className="py-2.5 px-3 font-bold">Status</th>
                      <th className="py-2.5 px-3 font-bold">Notes</th>
                      {isAdmin && activeCase.status !== 'Cleared & Settled' && (
                        <th className="py-2.5 px-3 font-bold text-right">Action</th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeCase.departmentSignOffs.map((sig) => (
                      <tr key={sig.department}>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">
                          {sig.department}
                        </td>
                        <td className="py-2.5 px-3 text-slate-700">{sig.officerName}</td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              sig.status === 'Cleared'
                                ? 'bg-emerald-100 text-emerald-800'
                                : sig.status === 'Hold - Documented Issue'
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {sig.status}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-[11px] text-slate-600">
                          {sig.notes || 'Pending review'}
                        </td>
                        {isAdmin && activeCase.status !== 'Cleared & Settled' && (
                          <td className="py-2.5 px-3 text-right">
                            {sig.status !== 'Cleared' ? (
                              <button
                                type="button"
                                onClick={() => handleToggleDeptSignOff(sig.department, 'Cleared')}
                                className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold cursor-pointer"
                              >
                                Mark Cleared
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  handleToggleDeptSignOff(
                                    sig.department,
                                    'Hold - Documented Issue'
                                  )
                                }
                                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[10px] font-semibold cursor-pointer"
                              >
                                Reopen Hold
                              </button>
                            )}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Counter-Sign & Final Approval Bar */}
              <div className="pt-3 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="text-xs space-y-1">
                  {activeCase.employeeCounterSigned ? (
                    <div className="text-emerald-800 font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>
                        Employee Counter-Signed ({activeCase.employeeCounterSignedAt})
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <input
                        type="text"
                        value={counterSignStatement}
                        onChange={(e) => setCounterSignStatement(e.target.value)}
                        placeholder="Optional employee final reconciliation note..."
                        className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white w-64"
                      />
                      <button
                        type="button"
                        onClick={handleEmployeeCounterSign}
                        className="px-3.5 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-bold text-xs cursor-pointer"
                      >
                        Employee Counter-Sign Settlement
                      </button>
                    </div>
                  )}
                  {activeCase.hrFinalApprovedBy && (
                    <div className="text-[11px] font-mono text-slate-500">
                      HR Final Approval: {activeCase.hrFinalApprovedBy} ({activeCase.hrFinalApprovedAt})
                    </div>
                  )}
                </div>

                {isAdmin && activeCase.status !== 'Cleared & Settled' && (
                  <button
                    type="button"
                    onClick={handleHRFinalApprove}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Finalize Clearance &amp; Release Settlement</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-10 text-center text-xs text-slate-500">
            No clearance case matches the selected filter.
          </div>
        )}
      </div>

      {/* MODAL 1: INITIATE NEW CLEARANCE */}
      {isInitiateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base font-display">
                Initiate Fair Employee Exit Clearance
              </h3>
              <button
                type="button"
                onClick={() => setIsInitiateModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleInitiateCase} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Employee *</label>
                <select
                  value={initEmpId}
                  onChange={(e) => setInitEmpId(e.target.value)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-medium"
                >
                  {REGIONAL_STAFF_DATABASE.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.fullName} ({s.id}) · {s.department}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Exit / Transfer Type</label>
                  <select
                    value={initExitType}
                    onChange={(e) => setInitExitType(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                  >
                    <option value="Resignation">Resignation</option>
                    <option value="Contract End">Contract End</option>
                    <option value="Inter-Company Transfer">Inter-Company Transfer</option>
                    <option value="Retirement">Retirement</option>
                    <option value="Termination">Termination</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Last Working Day</label>
                  <input
                    type="date"
                    required
                    value={initLastDay}
                    onChange={(e) => setInitLastDay(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Accrued Leave Days Owed</label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={initUnusedLeaveDays}
                    onChange={(e) => setInitUnusedLeaveDays(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Bonuses / Commissions Owed (ETB)</label>
                  <input
                    type="number"
                    min={0}
                    value={initBonusOwed}
                    onChange={(e) => setInitBonusOwed(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsInitiateModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl cursor-pointer"
                >
                  Create Clearance Docket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: LOG DOCUMENTED CLEARANCE ISSUE */}
      {isDiscrepancyModalOpen && activeCase && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 border border-slate-200 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-base font-display">
                  Log Clearance Issue — {activeCase.employeeName}
                </h3>
                <p className="text-[11px] text-slate-500">
                  Documented evidence is mandatory for any monetary settlement claim.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsDiscrepancyModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddDiscrepancy} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Issue Category *</label>
                  <select
                    value={discCategory}
                    onChange={(e) => handleCategoryChange(e.target.value as ClearanceCategory)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-medium"
                  >
                    <option value="Company Property Damage/Loss">Company Property Damage/Loss</option>
                    <option value="Financial Issues">Financial Issues</option>
                    <option value="IT & Security Issues">IT &amp; Security Issues</option>
                    <option value="Operational Handover Issues">Operational Handover Issues</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Specific Item *</label>
                  <select
                    value={discSubItem}
                    onChange={(e) => setDiscSubItem(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-medium"
                  >
                    {CATEGORY_SUBITEMS[discCategory].map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {(discCategory === 'Operational Handover Issues' ||
                discCategory === 'IT & Security Issues') && (
                <label className="flex items-start gap-2.5 p-3 rounded-xl border border-amber-200 bg-amber-50/70 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={discHasDocLoss}
                    onChange={(e) => {
                      setDiscHasDocLoss(e.target.checked);
                      if (!e.target.checked) setDiscAmountETB(0);
                    }}
                    className="mt-0.5 accent-amber-600"
                  />
                  <span className="text-[11px] text-amber-950">
                    <strong>Clear, Documented Financial/Inventory Loss Exists</strong> — Check only if
                    backed by verified missing stock, invoice, or documented access reset cost.
                    Unchecked items remain non-monetary (ETB 0).
                  </span>
                </label>
              )}

              <div>
                <label className="block font-bold text-slate-700 mb-1">Factual Description *</label>
                <textarea
                  rows={2}
                  required
                  value={discDescription}
                  onChange={(e) => setDiscDescription(e.target.value)}
                  placeholder="Describe exact item, asset tag, voucher, or handover finding..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Documented Evidence Reference {discAmountETB > 0 ? '*' : '(Optional)'}
                  </label>
                  <input
                    type="text"
                    value={discEvidenceRef}
                    onChange={(e) => setDiscEvidenceRef(e.target.value)}
                    placeholder="e.g. INSP-2026-884 / FIN-PCV-419"
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Assessed Settlement Amount (ETB)
                  </label>
                  <input
                    type="number"
                    min={0}
                    disabled={
                      (discCategory === 'Operational Handover Issues' ||
                        discCategory === 'IT & Security Issues') &&
                      !discHasDocLoss
                    }
                    value={discAmountETB}
                    onChange={(e) => setDiscAmountETB(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono disabled:opacity-50"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Evidence &amp; Valuation Notes</label>
                <input
                  type="text"
                  value={discEvidenceNotes}
                  onChange={(e) => setDiscEvidenceNotes(e.target.value)}
                  placeholder="Quote breakdown, voucher balance, or inspection proof..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsDiscrepancyModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl cursor-pointer"
                >
                  Submit to Reconciliation Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: EMPLOYEE DISPUTE & REBUTTAL */}
      {disputeTargetItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base font-display">
                Dispute Clearance Claim — {disputeTargetItem.subItem}
              </h3>
              <button
                type="button"
                onClick={() => setDisputeTargetItem(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitDispute} className="space-y-3.5 text-xs">
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-950">
                Claimed Amount:{' '}
                <strong className="font-mono">
                  ETB {disputeTargetItem.assessedAmountETB.toLocaleString()}
                </strong>
                . Filing a dispute pauses deduction until Joint Fair Resolution is completed.
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Your Factual Rebuttal / Explanation *
                </label>
                <textarea
                  rows={3}
                  required
                  value={disputeRebuttalNote}
                  onChange={(e) => setDisputeRebuttalNote(e.target.value)}
                  placeholder="Explain return handover date, recipient name, receipt reference, or why amount is inaccurate..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Counter-Evidence Reference (Receipt / Gate Log / Email)
                </label>
                <input
                  type="text"
                  value={disputeEvidenceRef}
                  onChange={(e) => setDisputeEvidenceRef(e.target.value)}
                  placeholder="e.g. GATE-LOG-MDJ-1016 or RECEIPT-884"
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setDisputeTargetItem(null)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl cursor-pointer"
                >
                  Submit Dispute &amp; Pause Deduction
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: JOINT FAIR RESOLUTION */}
      {resolveTargetItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base font-display">
                Joint Fair Resolution — {resolveTargetItem.subItem}
              </h3>
              <button
                type="button"
                onClick={() => setResolveTargetItem(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitResolution} className="space-y-3.5 text-xs">
              <label className="flex items-center gap-2 p-3 rounded-xl border border-emerald-200 bg-emerald-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={resolveWaive}
                  onChange={(e) => setResolveWaive(e.target.checked)}
                  className="accent-emerald-600"
                />
                <span className="font-bold text-emerald-950">
                  Waive Charge Completely (ETB 0) — Item returned or claim unsubstantiated
                </span>
              </label>

              {!resolveWaive && (
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Reconciled Final Settlement Amount (ETB)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={resolveFinalAmount}
                    onChange={(e) => setResolveFinalAmount(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Joint Committee Resolution Note *
                </label>
                <textarea
                  rows={3}
                  required
                  value={resolveNote}
                  onChange={(e) => setResolveNote(e.target.value)}
                  placeholder="Document verification findings and agreed resolution basis..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setResolveTargetItem(null)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl cursor-pointer"
                >
                  Finalize Fair Decision
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: PRINTABLE OFFICIAL CLEARANCE CERTIFICATE */}
      {isCertificateOpen && activeCase && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 border border-slate-300 shadow-2xl space-y-5 my-8 text-xs">
            <div className="flex items-start justify-between border-b border-slate-200 pb-4">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-800">
                  GETASEW INVESTMENT GROUP · OFFICIAL CLEARANCE CERTIFICATE
                </span>
                <h3 className="text-xl font-bold font-display text-slate-900 mt-1">
                  Exit Clearance &amp; Final Financial Reconciliation
                </h3>
                <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                  Certificate Ref: {activeCase.id} · Status: {activeCase.status}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCertificateOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <span className="text-slate-500 block">Employee Name</span>
                <strong className="text-slate-900">{activeCase.employeeName}</strong>
              </div>
              <div>
                <span className="text-slate-500 block">Employee ID &amp; Branch</span>
                <strong className="text-slate-900">
                  {activeCase.employeeId} · {activeCase.branchLocation}
                </strong>
              </div>
              <div>
                <span className="text-slate-500 block">Department &amp; Role</span>
                <strong className="text-slate-900">
                  {activeCase.department} ({activeCase.position})
                </strong>
              </div>
              <div>
                <span className="text-slate-500 block">Separation Type &amp; Last Day</span>
                <strong className="text-slate-900">
                  {activeCase.exitType} · {activeCase.lastWorkingDay}
                </strong>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-600">Total Credits Owed (Final Pay, Leave, Saving, Bonus):</span>
                <span className="font-mono font-bold text-emerald-700 tabular-nums">
                  +ETB {settlementSummary.totalCredits.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Confirmed Documented Deductions:</span>
                <span className="font-mono font-bold text-rose-700 tabular-nums">
                  -ETB {settlementSummary.agreedDeductions.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 text-sm">
                <strong className="text-slate-900">Net Final Settlement Payable:</strong>
                <strong className="font-mono text-blue-950 tabular-nums">
                  ETB {settlementSummary.netFinalSettlement.toLocaleString()}
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-[11px]">
              {activeCase.departmentSignOffs.map((s) => (
                <div key={s.department} className="p-2.5 border border-slate-200 rounded-lg">
                  <div className="font-bold text-slate-900">{s.department}</div>
                  <div className="text-slate-600">
                    {s.officerName} · <strong>{s.status}</strong>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Certificate</span>
              </button>
              <button
                type="button"
                onClick={() => setIsCertificateOpen(false)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-slate-700 font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
