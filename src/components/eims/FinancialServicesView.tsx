import React, { useState, useMemo, useEffect } from 'react';
import {
  LoanApplicationRecord,
  GIGSavingAccount,
  GIGSavingApplication,
  UserProfile,
} from '../../types';
import {
  INITIAL_LOAN_APPLICATIONS,
  INITIAL_GIG_SAVING_ACCOUNTS,
  INITIAL_GIG_SAVING_APPLICATIONS,
} from '../../data/mockData';
import {
  Landmark,
  PiggyBank,
  CreditCard,
  Plus,
  CheckCircle2,
  X,
  ArrowRight,
  Wallet,
  Calendar,
} from 'lucide-react';

interface FinancialServicesViewProps {
  currentUser: UserProfile;
  isAdmin?: boolean;
  initialTab?: 'loans' | 'saving';
  loans?: LoanApplicationRecord[];
  onUpdateLoans?: (loans: LoanApplicationRecord[]) => void;
  savingApplications?: GIGSavingApplication[];
  onUpdateSavingApplications?: (apps: GIGSavingApplication[]) => void;
  onNavigateToTab?: (tabId: string) => void;
}

export const FinancialServicesView: React.FC<FinancialServicesViewProps> = ({
  currentUser,
  isAdmin = false,
  initialTab = 'loans',
  loans: externalLoans,
  onUpdateLoans,
  savingApplications: externalSavingApps,
  onUpdateSavingApplications,
  onNavigateToTab,
}) => {
  const [activeTab, setActiveTab] = useState<'loans' | 'saving'>(initialTab);
  const [internalLoans, setInternalLoans] = useState<LoanApplicationRecord[]>(INITIAL_LOAN_APPLICATIONS);
  const [internalSavingApps, setInternalSavingApps] = useState<GIGSavingApplication[]>(
    INITIAL_GIG_SAVING_APPLICATIONS
  );
  const [savingAccounts, setSavingAccounts] = useState<GIGSavingAccount[]>(
    INITIAL_GIG_SAVING_ACCOUNTS
  );
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const loans = externalLoans ?? internalLoans;
  const updateLoans = (
    updater: LoanApplicationRecord[] | ((prev: LoanApplicationRecord[]) => LoanApplicationRecord[])
  ) => {
    const next = typeof updater === 'function' ? updater(loans) : updater;
    setInternalLoans(next);
    if (onUpdateLoans) onUpdateLoans(next);
  };

  const savingApplications = externalSavingApps ?? internalSavingApps;
  const updateSavingApplications = (
    updater: GIGSavingApplication[] | ((prev: GIGSavingApplication[]) => GIGSavingApplication[])
  ) => {
    const next = typeof updater === 'function' ? updater(savingApplications) : updater;
    setInternalSavingApps(next);
    if (onUpdateSavingApplications) onUpdateSavingApplications(next);
  };

  // Request Loan Modal State
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);
  const [loanType, setLoanType] =
    useState<LoanApplicationRecord['loanType']>('Salary Advance');
  const [loanAmount, setLoanAmount] = useState(15000);
  const [loanTenure, setLoanTenure] = useState(6);
  const [loanPurpose, setLoanPurpose] = useState('');
  const [loanGuarantor, setLoanGuarantor] = useState('Selamawit Tadesse (Operations Manager)');

  // Apply for GIG Savings Modal State
  const [isSavingAppModalOpen, setIsSavingAppModalOpen] = useState(false);
  const [savingPlan, setSavingPlan] = useState<GIGSavingApplication['planName']>(
    'Standard Savings Plan (5%-10%)'
  );
  const [savingPercent, setSavingPercent] = useState(10);
  const [savingGoalETB, setSavingGoalETB] = useState(200000);
  const [savingBeneficiary, setSavingBeneficiary] = useState('Bethlehem Demelash');
  const [savingStartMonth, setSavingStartMonth] = useState('2026-11');
  const [savingNotes, setSavingNotes] = useState('');

  // Emergency Saving Withdrawal Modal State
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState(10000);
  const [withdrawNotes, setWithdrawNotes] = useState('');

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4500);
  };

  const visibleLoans = useMemo(() => {
    if (isAdmin) return loans;
    const own = loans.filter((l) => l.employeeId === currentUser.id);
    return own.length > 0 ? own : loans;
  }, [loans, isAdmin, currentUser.id]);

  const visibleSavingApps = useMemo(() => {
    if (isAdmin) return savingApplications;
    const own = savingApplications.filter((a) => a.employeeId === currentUser.id);
    return own.length > 0 ? own : savingApplications;
  }, [savingApplications, isAdmin, currentUser.id]);

  const activeSavingAccount = useMemo(() => {
    return (
      savingAccounts.find((a) => a.employeeId === currentUser.id) ||
      savingAccounts[0]
    );
  }, [savingAccounts, currentUser.id]);

  const estimatedSalary = activeSavingAccount?.monthlySalaryETB || 45000;

  // Submit New Loan Request
  const handleSubmitLoan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loanPurpose.trim() || loanAmount <= 0) return;

    const tenure = Math.max(1, Number(loanTenure) || 6);
    const monthlyDeduction = Math.round(loanAmount / tenure);
    const today = new Date();
    const redeposit = new Date(today);
    redeposit.setMonth(redeposit.getMonth() + tenure);

    const newLoan: LoanApplicationRecord = {
      id: `LOAN-2026-${Math.floor(100 + Math.random() * 899)}`,
      employeeId: currentUser.id,
      employeeName: currentUser.fullName,
      department: currentUser.department,
      loanType,
      amountETB: Number(loanAmount),
      requestDate: today.toISOString().slice(0, 10),
      redepositDatePlan: redeposit.toISOString().slice(0, 10),
      monthlyDeductionETB: monthlyDeduction,
      repaymentTenureMonths: tenure,
      purpose: loanPurpose.trim(),
      guarantorName: loanGuarantor.trim() || undefined,
      status: 'Pending Manager',
      repaidAmountETB: 0,
      remainingBalanceETB: Number(loanAmount),
    };

    updateLoans([newLoan, ...loans]);
    setIsLoanModalOpen(false);
    setActiveTab('loans');
    setLoanPurpose('');
    showToast(`Loan request ${newLoan.id} submitted to HR and Finance for review.`);
  };

  // HR / Manager Approve or Decline Loan
  const handleLoanAction = (
    loanId: string,
    nextStatus: 'Active Disbursed' | 'Declined'
  ) => {
    updateLoans((prev) =>
      prev.map((l) =>
        l.id === loanId
          ? {
              ...l,
              status: nextStatus,
              reviewedBy: currentUser.fullName,
              reviewedDate: new Date().toISOString().slice(0, 10),
              reviewComment:
                nextStatus === 'Active Disbursed'
                  ? 'Approved under GIG Staff Welfare Policy & scheduled for payroll deduction.'
                  : 'Declined after debt-to-salary ratio review.',
            }
          : l
      )
    );
    showToast(`Loan request ${loanId} marked as ${nextStatus}.`);
  };

  // Submit Apply for GIG Savings Form
  const handleSubmitSavingApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!savingBeneficiary.trim()) return;

    const pct = Math.min(20, Math.max(5, Number(savingPercent) || 10));
    const monthlyEst = Math.round((estimatedSalary * pct) / 100);

    const newApp: GIGSavingApplication = {
      id: `SAV-APP-2026-${Math.floor(10 + Math.random() * 89)}`,
      employeeId: currentUser.id,
      employeeName: currentUser.fullName,
      department: currentUser.department,
      planName: savingPlan,
      contributionPercent: pct,
      estimatedMonthlyAmountETB: monthlyEst,
      targetGoalETB: Number(savingGoalETB) || 150000,
      beneficiaryName: savingBeneficiary.trim(),
      startMonth: savingStartMonth,
      submittedDate: new Date().toISOString().slice(0, 10),
      notes: savingNotes.trim() || 'Standard monthly payroll saving enrollment.',
      status: 'Pending HR Approval',
    };

    updateSavingApplications([newApp, ...savingApplications]);
    setIsSavingAppModalOpen(false);
    setActiveTab('saving');
    setSavingNotes('');
    showToast(`GIG Savings application ${newApp.id} submitted to HR for enrollment.`);
  };

  // HR Approve or Decline GIG Savings Application
  const handleSavingAppAction = (
    app: GIGSavingApplication,
    nextStatus: 'Approved & Active' | 'Declined'
  ) => {
    updateSavingApplications((prev) =>
      prev.map((a) =>
        a.id === app.id
          ? {
              ...a,
              status: nextStatus,
              reviewedBy: currentUser.fullName,
              reviewedDate: new Date().toISOString().slice(0, 10),
            }
          : a
      )
    );

    if (nextStatus === 'Approved & Active' && activeSavingAccount && app.employeeId === activeSavingAccount.employeeId) {
      const newMonthly = Math.round((activeSavingAccount.monthlySalaryETB * app.contributionPercent) / 100);
      setSavingAccounts((prev) =>
        prev.map((acc) =>
          acc.id === activeSavingAccount.id
            ? { ...acc, contributionPercent: app.contributionPercent, monthlyContributionETB: newMonthly }
            : acc
        )
      );
    }
    showToast(`GIG Savings application ${app.id} updated to ${nextStatus}.`);
  };

  // Update GIG Saving Contribution %
  const handleChangeContributionPercent = (newPercent: number) => {
    if (!activeSavingAccount) return;
    const clamped = Math.min(20, Math.max(5, newPercent));
    const newMonthly = Math.round((activeSavingAccount.monthlySalaryETB * clamped) / 100);
    setSavingAccounts((prev) =>
      prev.map((acc) =>
        acc.id === activeSavingAccount.id
          ? {
              ...acc,
              contributionPercent: clamped,
              monthlyContributionETB: newMonthly,
            }
          : acc
      )
    );
    showToast(
      `Monthly GIG Savings contribution updated to ${clamped}% (ETB ${newMonthly.toLocaleString()}/month).`
    );
  };

  // Submit Emergency Saving Withdrawal
  const handleWithdrawSavings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSavingAccount || withdrawAmount <= 0) return;
    if (withdrawAmount > activeSavingAccount.totalBalanceETB * 0.5) {
      showToast('Policy cap: Emergency withdrawals cannot exceed 50% of current savings balance.');
      return;
    }

    const txId = `SAV-TX-${Date.now().toString().slice(-4)}`;
    setSavingAccounts((prev) =>
      prev.map((acc) =>
        acc.id === activeSavingAccount.id
          ? {
              ...acc,
              totalBalanceETB: acc.totalBalanceETB - withdrawAmount,
              transactions: [
                {
                  id: txId,
                  date: new Date().toISOString().slice(0, 10),
                  type: 'Emergency Savings Withdrawal',
                  amountETB: -withdrawAmount,
                  reference: txId,
                  notes: withdrawNotes.trim() || 'Emergency personal withdrawal approved',
                },
                ...acc.transactions,
              ],
            }
          : acc
      )
    );
    setIsWithdrawModalOpen(false);
    setWithdrawNotes('');
    showToast(`Emergency withdrawal of ETB ${withdrawAmount.toLocaleString()} processed.`);
  };

  const totalActiveLoanBalance = visibleLoans
    .filter((l) => l.status === 'Active Disbursed')
    .reduce((sum, l) => sum + l.remainingBalanceETB, 0);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] font-mono text-amber-300 uppercase tracking-wider">
              <Landmark className="w-4 h-4" />
              <span>Employee Financial Services</span>
            </div>
            <h1 className="text-2xl font-bold font-display text-white">
              {activeTab === 'loans'
                ? 'Request a Staff Loan or Salary Advance'
                : 'Apply for GIG Savings Cooperative'}
            </h1>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              {activeTab === 'loans'
                ? 'Submit staff loan or salary advance requests with transparent monthly payroll repayment plans.'
                : 'Apply to join or update your GIG Savings Cooperative plan with a +3% company match and 9.5% annual yield.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onNavigateToTab && (
              <button
                type="button"
                onClick={() => onNavigateToTab('payslips')}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <CreditCard className="w-4 h-4 text-amber-300" />
                <span>View My Payslips</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setActiveTab('loans');
                setIsLoanModalOpen(true);
              }}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Wallet className="w-4 h-4" />
              <span>Request Loan</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('saving');
                setIsSavingAppModalOpen(true);
              }}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <PiggyBank className="w-4 h-4" />
              <span>Apply for GIG Savings</span>
            </button>
          </div>
        </div>

        {/* Top Financial Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-xs">
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="text-[10px] text-slate-400 uppercase font-mono">Active Loan Balance</div>
            <div className="text-lg font-bold font-mono tabular-nums text-white mt-0.5">
              ETB {totalActiveLoanBalance.toLocaleString()}
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="text-[10px] text-emerald-300 uppercase font-mono">GIG Saving Balance</div>
            <div className="text-lg font-bold font-mono tabular-nums text-emerald-300 mt-0.5">
              ETB {(activeSavingAccount?.totalBalanceETB || 0).toLocaleString()}
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="text-[10px] text-amber-300 uppercase font-mono">Savings Annual Yield</div>
            <div className="text-lg font-bold font-mono tabular-nums text-amber-300 mt-0.5">
              {activeSavingAccount?.annualInterestRate || 9.5}% p.a.
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <div className="text-[10px] text-sky-300 uppercase font-mono">Company Match</div>
            <div className="text-lg font-bold font-mono tabular-nums text-sky-300 mt-0.5">
              +{activeSavingAccount?.employerMatchPercent || 3}% Salary Match
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Segmented Module Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('loans')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              activeTab === 'loans'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" />
            <span>Request Loan ({visibleLoans.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('saving')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              activeTab === 'saving'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <PiggyBank className="w-3.5 h-3.5" />
            <span>Apply for GIG Savings ({visibleSavingApps.length})</span>
          </button>
        </div>

        {activeTab === 'loans' ? (
          <button
            type="button"
            onClick={() => setIsLoanModalOpen(true)}
            className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Loan Request</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsSavingAppModalOpen(true)}
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New GIG Savings Application</span>
          </button>
        )}
      </div>

      {/* TAB 1: REQUEST LOAN */}
      {activeTab === 'loans' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleLoans.map((loan) => {
              const progressPct =
                loan.amountETB > 0
                  ? Math.round((loan.repaidAmountETB / loan.amountETB) * 100)
                  : 0;
              return (
                <div
                  key={loan.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-blue-700">
                        {loan.id} · {loan.loanType}
                      </span>
                      <h3 className="font-bold text-base text-slate-900 mt-0.5">
                        {loan.employeeName}
                      </h3>
                      <span className="text-xs text-slate-500">{loan.department}</span>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                        loan.status === 'Active Disbursed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : loan.status === 'Pending Manager'
                          ? 'bg-amber-100 text-amber-900'
                          : loan.status === 'Declined'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {loan.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                    {loan.purpose}
                  </p>

                  <div className="grid grid-cols-3 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <div>
                      <span className="text-[10px] text-slate-500 block">Requested</span>
                      <strong className="font-mono tabular-nums text-slate-900">
                        ETB {loan.amountETB.toLocaleString()}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Monthly Plan</span>
                      <strong className="font-mono tabular-nums text-blue-800">
                        ETB {loan.monthlyDeductionETB.toLocaleString()}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">Remaining</span>
                      <strong className="font-mono tabular-nums text-rose-700">
                        ETB {loan.remainingBalanceETB.toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-slate-600">
                      <span>Repayment Progress ({loan.repaymentTenureMonths} months)</span>
                      <span className="font-mono font-bold tabular-nums">{progressPct}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-600 h-2 rounded-full"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                    <span className="font-mono tabular-nums">
                      Requested: {loan.requestDate} · End Date: {loan.redepositDatePlan}
                    </span>
                    {isAdmin && loan.status === 'Pending Manager' && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleLoanAction(loan.id, 'Declined')}
                          className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 rounded-lg font-bold cursor-pointer"
                        >
                          Decline
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLoanAction(loan.id, 'Active Disbursed')}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold cursor-pointer"
                        >
                          Approve &amp; Disburse
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: APPLY FOR GIG SAVINGS & ACCOUNT */}
      {activeTab === 'saving' && (
        <div className="space-y-6">
          {/* GIG Savings Applications Section */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h2 className="font-bold font-display text-base text-slate-900">
                  GIG Savings Applications
                </h2>
                <p className="text-xs text-slate-500">
                  Submit a new savings enrollment or update your monthly payroll savings plan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSavingAppModalOpen(true)}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap w-fit"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Apply for GIG Savings</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleSavingApps.map((app) => (
                <div
                  key={app.id}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-emerald-700">
                        {app.id}
                      </span>
                      <h3 className="font-bold text-slate-900 text-sm mt-0.5">
                        {app.employeeName}
                      </h3>
                      <span className="text-[11px] text-slate-500">{app.department}</span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        app.status === 'Approved & Active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : app.status === 'Declined'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>

                  <div className="font-semibold text-slate-800">{app.planName}</div>

                  <div className="grid grid-cols-2 gap-2 bg-white p-2.5 rounded-lg border border-slate-200 text-[11px]">
                    <div>
                      <span className="text-slate-400 block">Monthly Saving</span>
                      <strong className="font-mono tabular-nums text-slate-900">
                        {app.contributionPercent}% (ETB {app.estimatedMonthlyAmountETB.toLocaleString()})
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Target Goal</span>
                      <strong className="font-mono tabular-nums text-emerald-700">
                        ETB {app.targetGoalETB.toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-600 line-clamp-2">{app.notes}</p>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200/70">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Calendar className="w-3 h-3" />
                      Starts {app.startMonth}
                    </span>
                    <span>Beneficiary: {app.beneficiaryName}</span>
                  </div>

                  {isAdmin && app.status === 'Pending HR Approval' && (
                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleSavingAppAction(app, 'Declined')}
                        className="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 rounded-lg font-bold cursor-pointer"
                      >
                        Decline
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSavingAppAction(app, 'Approved & Active')}
                        className="px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold cursor-pointer"
                      >
                        Approve &amp; Activate
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Active Cooperative Account & Ledger */}
          {activeSavingAccount && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Account Summary & Contribution Controls */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
                <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-emerald-700">
                      {activeSavingAccount.id} · Enrolled {activeSavingAccount.enrolledSince}
                    </span>
                    <h2 className="text-lg font-bold font-display text-slate-900 mt-0.5">
                      {activeSavingAccount.employeeName}
                    </h2>
                    <p className="text-xs text-slate-500">{activeSavingAccount.department}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    {activeSavingAccount.status}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                  <div className="text-[11px] text-emerald-900 font-semibold">
                    Total GIG Savings Balance
                  </div>
                  <div className="text-2xl font-bold font-mono tabular-nums text-emerald-950">
                    ETB {activeSavingAccount.totalBalanceETB.toLocaleString()}
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 text-[10px] text-emerald-900 font-mono">
                    <div>
                      <span className="block text-emerald-700">Employee</span>
                      <strong>ETB {activeSavingAccount.totalEmployeeContributedETB.toLocaleString()}</strong>
                    </div>
                    <div>
                      <span className="block text-emerald-700">GIG Match</span>
                      <strong>ETB {activeSavingAccount.totalCorporateMatchETB.toLocaleString()}</strong>
                    </div>
                    <div>
                      <span className="block text-emerald-700">9.5% Yield</span>
                      <strong>ETB {activeSavingAccount.totalInterestEarnedETB.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between font-semibold text-slate-800">
                    <span>Monthly Payroll Savings Rate</span>
                    <span className="font-mono text-blue-800 tabular-nums">
                      {activeSavingAccount.contributionPercent}% (ETB{' '}
                      {activeSavingAccount.monthlyContributionETB.toLocaleString()}/mo)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={20}
                    step={1}
                    value={activeSavingAccount.contributionPercent}
                    onChange={(e) => handleChangeContributionPercent(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>Min 5%</span>
                    <span>Company Match +{activeSavingAccount.employerMatchPercent}%</span>
                    <span>Max 20%</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsWithdrawModalOpen(true)}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs cursor-pointer"
                >
                  Request Emergency Saving Withdrawal
                </button>
              </div>

              {/* Right: Ledger Transactions */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h3 className="font-bold font-display text-base text-slate-900">
                    Savings &amp; Yield Ledger
                  </h3>
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {activeSavingAccount.transactions.length} Entries
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3 font-bold">Date</th>
                        <th className="py-2.5 px-3 font-bold">Transaction Type</th>
                        <th className="py-2.5 px-3 font-bold">Reference</th>
                        <th className="py-2.5 px-3 font-bold text-right">Amount (ETB)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {activeSavingAccount.transactions.map((tx) => (
                        <tr key={tx.id}>
                          <td className="py-3 px-3 font-mono text-slate-600 tabular-nums">{tx.date}</td>
                          <td className="py-3 px-3">
                            <div className="font-semibold text-slate-900">{tx.type}</div>
                            {tx.notes && (
                              <div className="text-[11px] text-slate-500">{tx.notes}</div>
                            )}
                          </td>
                          <td className="py-3 px-3 font-mono text-slate-500">{tx.reference}</td>
                          <td
                            className={`py-3 px-3 text-right font-mono font-bold tabular-nums ${
                              tx.amountETB >= 0 ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            {tx.amountETB >= 0 ? '+' : ''}
                            {tx.amountETB.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODAL 1: REQUEST LOAN */}
      {isLoanModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">
                  Staff Loan Application
                </span>
                <h3 className="font-bold text-slate-900 text-base font-display">
                  Request Loan / Salary Advance
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsLoanModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitLoan} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Loan Type</label>
                  <select
                    value={loanType}
                    onChange={(e) => setLoanType(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                  >
                    <option value="Salary Advance">Salary Advance (0% Interest)</option>
                    <option value="Emergency Staff Loan">Emergency Staff Loan</option>
                    <option value="Housing Assistance">Housing Assistance</option>
                    <option value="Education Support">Education Support</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Amount Requested (ETB)</label>
                  <input
                    type="number"
                    min={1000}
                    max={250000}
                    required
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Repayment Months</label>
                  <input
                    type="number"
                    min={1}
                    max={24}
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Internal Guarantor</label>
                  <input
                    type="text"
                    value={loanGuarantor}
                    onChange={(e) => setLoanGuarantor(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-slate-700">
                Estimated Monthly Payroll Deduction:{' '}
                <strong className="font-mono text-slate-900">
                  ETB {Math.round((loanAmount || 0) / Math.max(1, loanTenure || 1)).toLocaleString()} / month
                </strong>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Reason for Loan Request *</label>
                <textarea
                  rows={3}
                  required
                  value={loanPurpose}
                  onChange={(e) => setLoanPurpose(e.target.value)}
                  placeholder="Explain why you are requesting this loan..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsLoanModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl cursor-pointer"
                >
                  Submit Loan Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: APPLY FOR GIG SAVINGS */}
      {isSavingAppModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">
                  GIG Savings Cooperative
                </span>
                <h3 className="font-bold text-slate-900 text-base font-display">
                  Apply for GIG Savings
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSavingAppModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitSavingApplication} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Select Savings Plan *</label>
                <select
                  value={savingPlan}
                  onChange={(e) => setSavingPlan(e.target.value as any)}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                >
                  <option value="Standard Savings Plan (5%-10%)">
                    Standard Savings Plan (5%–10% + 3% Company Match)
                  </option>
                  <option value="Growth Savings Plan (11%-15%)">
                    Growth Savings Plan (11%–15% + 3% Company Match)
                  </option>
                  <option value="Future & Housing Goal Plan (16%-20%)">
                    Future &amp; Housing Goal Plan (16%–20% + 3% Company Match)
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Monthly Salary Saving % (5%–20%)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={20}
                    required
                    value={savingPercent}
                    onChange={(e) => setSavingPercent(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Target Goal (ETB)</label>
                  <input
                    type="number"
                    min={10000}
                    required
                    value={savingGoalETB}
                    onChange={(e) => setSavingGoalETB(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
              </div>

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-900">
                Estimated Monthly Deposit:{' '}
                <strong className="font-mono">
                  ETB {Math.round((estimatedSalary * Math.min(20, Math.max(5, savingPercent || 10))) / 100).toLocaleString()}
                </strong>{' '}
                + 3% company match + 9.5% annual yield
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Beneficiary Name *</label>
                  <input
                    type="text"
                    required
                    value={savingBeneficiary}
                    onChange={(e) => setSavingBeneficiary(e.target.value)}
                    placeholder="Next of kin / beneficiary"
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Start Month *</label>
                  <input
                    type="month"
                    required
                    value={savingStartMonth}
                    onChange={(e) => setSavingStartMonth(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Notes for HR &amp; Payroll</label>
                <textarea
                  rows={2}
                  value={savingNotes}
                  onChange={(e) => setSavingNotes(e.target.value)}
                  placeholder="Optional instructions for your savings enrollment..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsSavingAppModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl cursor-pointer"
                >
                  Submit Savings Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: WITHDRAW SAVINGS */}
      {isWithdrawModalOpen && activeSavingAccount && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base font-display">
                Emergency GIG Saving Withdrawal
              </h3>
              <button
                type="button"
                onClick={() => setIsWithdrawModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleWithdrawSavings} className="space-y-3.5 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-700">
                Available Balance:{' '}
                <strong className="font-mono">
                  ETB {activeSavingAccount.totalBalanceETB.toLocaleString()}
                </strong>{' '}
                (Max 50% per emergency withdrawal)
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Withdrawal Amount (ETB) *</label>
                <input
                  type="number"
                  min={500}
                  required
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Reason *</label>
                <input
                  type="text"
                  required
                  value={withdrawNotes}
                  onChange={(e) => setWithdrawNotes(e.target.value)}
                  placeholder="Medical, family housing, or education urgency..."
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsWithdrawModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl cursor-pointer"
                >
                  Confirm Withdrawal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
