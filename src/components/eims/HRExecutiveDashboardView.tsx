import React, { useMemo, useState } from 'react';
import {
  HRManagerProfile,
  RegionalStaffRecord,
  StaffTransferRecord,
  LeaveRequest,
  DisciplinaryCaseRecord,
  RegionalRecruitmentVacancy,
  EmployeeClearanceCase,
  WorkReport,
  LoanApplicationRecord,
  GIGSavingApplication,
  TrainingRequestRecord,
  FeedbackGrievance
} from '../../types';
import { REGIONS_HR_OVERVIEW } from '../../data/mockData';
import {
  Users,
  MapPin,
  CalendarDays,
  ArrowRightLeft,
  Briefcase,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  FileCheck,
  FileSpreadsheet,
  ClipboardCheck,
  Inbox,
  Search,
  Wallet,
  PiggyBank,
  GraduationCap,
  MessageSquare,
  Newspaper
} from 'lucide-react';

interface HRExecutiveDashboardViewProps {
  currentHRManager: HRManagerProfile;
  onNavigateToTab: (tabId: string) => void;
  staffDatabase: RegionalStaffRecord[];
  leaveRequests: LeaveRequest[];
  transfers: StaffTransferRecord[];
  cases: DisciplinaryCaseRecord[];
  vacancies: RegionalRecruitmentVacancy[];
  onSelectRegionScope: (regionName: string) => void;
  selectedRegionFilter: string;
  clearances?: EmployeeClearanceCase[];
  reports?: WorkReport[];
  loanApplications?: LoanApplicationRecord[];
  savingApplications?: GIGSavingApplication[];
  trainingRequests?: TrainingRequestRecord[];
  feedbacks?: FeedbackGrievance[];
}

type SubmissionCategory =
  | 'ALL'
  | 'NEEDS_REVIEW'
  | 'LEAVE'
  | 'REPORTS'
  | 'FINANCE'
  | 'TRAINING'
  | 'FEEDBACK_EXIT';

interface UnifiedEmployeeSubmission {
  id: string;
  category: Exclude<SubmissionCategory, 'ALL' | 'NEEDS_REVIEW'>;
  typeLabel: string;
  employeeName: string;
  department: string;
  dateLabel: string;
  title: string;
  details: string;
  statusLabel: string;
  needsReview: boolean;
  targetTab: string;
}

export const HRExecutiveDashboardView: React.FC<HRExecutiveDashboardViewProps> = ({
  currentHRManager,
  onNavigateToTab,
  staffDatabase,
  leaveRequests,
  transfers,
  cases,
  vacancies,
  onSelectRegionScope,
  selectedRegionFilter,
  clearances = [],
  reports = [],
  loanApplications = [],
  savingApplications = [],
  trainingRequests = [],
  feedbacks = [],
}) => {
  const isCorporate = currentHRManager.deskScope === 'CORPORATE';
  const [inboxFilter, setInboxFilter] = useState<SubmissionCategory>('ALL');
  const [inboxSearch, setInboxSearch] = useState('');

  // Pending counts in plain terms
  const pendingLeaves = isCorporate
    ? leaveRequests.filter((r) => r.status === 'Pending HR')
    : leaveRequests.filter((r) => r.status === 'Pending Manager');

  const pendingTransfers = transfers.filter((t) =>
    isCorporate
      ? t.status === 'Pending Corporate Approval'
      : t.status === 'Pending Regional Endorsement'
  );

  const activeClearancesCount = clearances.filter((c) => c.status !== 'Cleared & Settled').length;

  const contractExpiriesCount = staffDatabase.filter(
    (s) => s.contractType === 'Contract' && s.contractExpiryDate
  ).length;

  const probationCount = staffDatabase.filter(
    (s) => s.probationStatus === 'Under 60-Day Review'
  ).length;

  // Build unified feed of everything employees sent across the HR system
  const allSubmissions = useMemo<UnifiedEmployeeSubmission[]>(() => {
    const items: UnifiedEmployeeSubmission[] = [];

    leaveRequests.forEach((lr) => {
      const pending = lr.status.includes('Pending');
      items.push({
        id: `SUB-LV-${lr.id}`,
        category: 'LEAVE',
        typeLabel: 'Leave Request',
        employeeName: lr.employeeName,
        department: lr.department,
        dateLabel: lr.startDate,
        title: `${lr.type} · ${lr.durationDays} day${lr.durationDays > 1 ? 's' : ''} (${lr.startDate} to ${lr.endDate})`,
        details: lr.reason,
        statusLabel: lr.status,
        needsReview: pending,
        targetTab: 'hr-leave',
      });
    });

    reports.forEach((rep) => {
      const pending = rep.status !== 'Reviewed';
      items.push({
        id: `SUB-REP-${rep.id}`,
        category: 'REPORTS',
        typeLabel: `${rep.reportType} Report`,
        employeeName: rep.employeeName,
        department: rep.department,
        dateLabel: rep.submittedAt,
        title: `${rep.reportType} Work Report · ${rep.periodDate}`,
        details: rep.executiveSummary,
        statusLabel: pending ? 'Waiting for Review' : 'Reviewed',
        needsReview: pending,
        targetTab: 'reports',
      });
    });

    loanApplications.forEach((loan) => {
      const pending = loan.status === 'Pending Manager';
      items.push({
        id: `SUB-LN-${loan.id}`,
        category: 'FINANCE',
        typeLabel: 'Loan Request',
        employeeName: loan.employeeName,
        department: loan.department,
        dateLabel: loan.requestDate,
        title: `${loan.loanType} · ETB ${loan.amountETB.toLocaleString()} (${loan.repaymentTenureMonths} months)`,
        details: loan.purpose,
        statusLabel: pending ? 'Waiting for HR Approval' : loan.status,
        needsReview: pending,
        targetTab: 'financial-loans',
      });
    });

    savingApplications.forEach((app) => {
      const pending = app.status === 'Pending HR Approval';
      items.push({
        id: `SUB-SAV-${app.id}`,
        category: 'FINANCE',
        typeLabel: 'GIG Savings Application',
        employeeName: app.employeeName,
        department: app.department,
        dateLabel: app.submittedDate,
        title: `${app.planName} · ${app.contributionPercent}% monthly (ETB ${app.estimatedMonthlyAmountETB.toLocaleString()}/mo)`,
        details: app.notes,
        statusLabel: app.status,
        needsReview: pending,
        targetTab: 'financial-savings',
      });
    });

    trainingRequests.forEach((tr) => {
      const pending = tr.status === 'Pending Supervisor' || tr.status === 'Pending HR & IT Approval';
      items.push({
        id: `SUB-TR-${tr.id}`,
        category: 'TRAINING',
        typeLabel: 'Training Request',
        employeeName: tr.employeeName,
        department: tr.department,
        dateLabel: tr.submittedDate,
        title: `${tr.courseTitle} (${tr.requestedHours} hours)`,
        details: tr.justification,
        statusLabel: tr.status,
        needsReview: pending,
        targetTab: 'training',
      });
    });

    feedbacks.forEach((fb) => {
      const pending = fb.status !== 'Action Taken';
      items.push({
        id: `SUB-FB-${fb.id}`,
        category: 'FEEDBACK_EXIT',
        typeLabel: fb.type,
        employeeName: fb.isAnonymous ? 'Anonymous Employee' : fb.submitterName || 'Employee',
        department: fb.isAnonymous ? 'Protected Identity' : fb.submitterDepartment || fb.category,
        dateLabel: fb.submittedAt,
        title: `${fb.category} · ${fb.subject}`,
        details: fb.message,
        statusLabel: pending ? 'Needs Response' : 'Resolved',
        needsReview: pending,
        targetTab: 'grievance',
      });
    });

    clearances.forEach((clr) => {
      const pending = clr.status !== 'Cleared & Settled';
      items.push({
        id: `SUB-CLR-${clr.id}`,
        category: 'FEEDBACK_EXIT',
        typeLabel: 'Exit Clearance',
        employeeName: clr.employeeName,
        department: clr.department,
        dateLabel: clr.lastWorkingDay,
        title: `${clr.exitType} · Last Day ${clr.lastWorkingDay} (${clr.discrepancyItems.length} item checks)`,
        details: `${clr.position} at ${clr.branchLocation}`,
        statusLabel: clr.status,
        needsReview: pending,
        targetTab: 'clearance',
      });
    });

    return items.sort((a, b) => Number(b.needsReview) - Number(a.needsReview));
  }, [
    leaveRequests,
    reports,
    loanApplications,
    savingApplications,
    trainingRequests,
    feedbacks,
    clearances,
  ]);

  const needsReviewCount = allSubmissions.filter((item) => item.needsReview).length;

  const filteredSubmissions = useMemo(() => {
    const q = inboxSearch.trim().toLowerCase();
    return allSubmissions.filter((item) => {
      const matchesCat =
        inboxFilter === 'ALL'
          ? true
          : inboxFilter === 'NEEDS_REVIEW'
          ? item.needsReview
          : item.category === inboxFilter;
      const matchesQuery =
        !q ||
        item.employeeName.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.typeLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [allSubmissions, inboxFilter, inboxSearch]);

  const badgeClassForType = (typeLabel: string) => {
    if (typeLabel.includes('Leave')) return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    if (typeLabel.includes('Report')) return 'bg-blue-50 text-blue-800 border-blue-200';
    if (typeLabel.includes('Loan')) return 'bg-amber-50 text-amber-900 border-amber-200';
    if (typeLabel.includes('Savings')) return 'bg-teal-50 text-teal-800 border-teal-200';
    if (typeLabel.includes('Training')) return 'bg-indigo-50 text-indigo-800 border-indigo-200';
    return 'bg-slate-100 text-slate-800 border-slate-200';
  };

  return (
    <div className="space-y-6">
      {/* Executive Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="text-xs font-medium text-amber-300">
              Getasew Investment Group · {isCorporate ? 'Head Office HR' : `Regional HR · ${currentHRManager.regionAssigned}`}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {isCorporate ? 'HR Overview & Employee Requests' : `${currentHRManager.regionAssigned} HR Overview`}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Welcome back, <strong className="text-white">{currentHRManager.fullName}</strong>. See everything employees have sent to HR, approve pending requests quickly, and keep track of all branches in one place.
            </p>
          </div>

          <div className="flex items-center gap-5 bg-white/10 px-5 py-3.5 rounded-2xl border border-white/15 shrink-0">
            <div>
              <span className="text-[11px] text-slate-300 block">Total Staff</span>
              <span className="text-2xl font-bold font-display text-amber-300 tabular-nums">
                {currentHRManager.headcountUnderOversight}
              </span>
            </div>
            <div className="w-px h-9 bg-white/20" />
            <div>
              <span className="text-[11px] text-slate-300 block">Waiting for Review</span>
              <span className="text-2xl font-bold font-display text-white tabular-nums">
                {needsReviewCount}
              </span>
            </div>
          </div>
        </div>

        {/* Plain-English Quick Links */}
        <div className="pt-4 border-t border-white/15 flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            onClick={() => onNavigateToTab('hr-staff')}
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Users className="w-3.5 h-3.5 text-sky-300" />
            <span>Staff Directory ({staffDatabase.length})</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateToTab('hr-leave')}
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <CalendarDays className="w-3.5 h-3.5 text-emerald-300" />
            <span>Leave Requests ({pendingLeaves.length} waiting)</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateToTab('reports')}
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-blue-300" />
            <span>Work Reports ({reports.length})</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateToTab('financial-loans')}
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Wallet className="w-3.5 h-3.5 text-amber-300" />
            <span>Loan Requests ({loanApplications.length})</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateToTab('financial-savings')}
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <PiggyBank className="w-3.5 h-3.5 text-emerald-300" />
            <span>GIG Savings ({savingApplications.length})</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateToTab('training')}
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <GraduationCap className="w-3.5 h-3.5 text-indigo-300" />
            <span>Training</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateToTab('clearance')}
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <ClipboardCheck className="w-3.5 h-3.5 text-amber-300" />
            <span>Exit Clearance ({activeClearancesCount})</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateToTab('news')}
            className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-medium flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <Newspaper className="w-3.5 h-3.5 text-amber-300" />
            <span>GIG News</span>
          </button>
        </div>
      </div>

      {/* 4 Clean Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => {
            setInboxFilter('NEEDS_REVIEW');
          }}
          className="text-left bg-white p-5 rounded-2xl border border-slate-200 hover:border-blue-400 transition-colors cursor-pointer space-y-1.5"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Sent by Employees</span>
            <Inbox className="w-4 h-4 text-blue-700" />
          </div>
          <div className="text-2xl font-bold font-display text-slate-900 tabular-nums">
            {needsReviewCount} Need Review
          </div>
          <div className="text-[11px] text-blue-700 font-medium flex items-center justify-between">
            <span>{allSubmissions.length} total submissions</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToTab('hr-leave')}
          className="text-left bg-white p-5 rounded-2xl border border-slate-200 hover:border-emerald-400 transition-colors cursor-pointer space-y-1.5"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Pending Leave Requests</span>
            <CalendarDays className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold font-display text-emerald-700 tabular-nums">
            {pendingLeaves.length} Waiting
          </div>
          <div className="text-[11px] text-emerald-700 font-medium flex items-center justify-between">
            <span>Open leave approvals</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToTab('hr-staff')}
          className="text-left bg-white p-5 rounded-2xl border border-slate-200 hover:border-slate-400 transition-colors cursor-pointer space-y-1.5"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Active Staff Records</span>
            <Users className="w-4 h-4 text-slate-700" />
          </div>
          <div className="text-2xl font-bold font-display text-slate-900 tabular-nums">
            {isCorporate ? '518' : currentHRManager.headcountUnderOversight} Staff
          </div>
          <div className="text-[11px] text-slate-600 font-medium flex items-center justify-between">
            <span>View staff directory</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToTab('hr-contracts')}
          className="text-left bg-white p-5 rounded-2xl border border-slate-200 hover:border-amber-400 transition-colors cursor-pointer space-y-1.5"
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Contract &amp; Probation Checks</span>
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-bold font-display text-amber-700 tabular-nums">
            {contractExpiriesCount + probationCount} Due
          </div>
          <div className="text-[11px] text-amber-700 font-medium flex items-center justify-between">
            <span>Renewals &amp; 60-day reviews</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>
      </div>

      {/* UNIFIED EMPLOYEE SUBMISSIONS INBOX */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="font-bold font-display text-lg text-slate-900 flex items-center gap-2">
              <Inbox className="w-5 h-5 text-blue-700" />
              <span>Information Sent by Employees</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Every leave request, work report, loan request, savings application, training request, and message sent by staff appears right here for fast HR review.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <input
              type="text"
              placeholder="Search by employee name, department, or topic..."
              value={inboxSearch}
              onChange={(e) => setInboxSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-blue-600"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {(
            [
              { id: 'ALL', label: `All (${allSubmissions.length})` },
              { id: 'NEEDS_REVIEW', label: `Needs Review (${needsReviewCount})` },
              { id: 'LEAVE', label: `Leave (${leaveRequests.length})` },
              { id: 'REPORTS', label: `Work Reports (${reports.length})` },
              { id: 'FINANCE', label: `Loans & Savings (${loanApplications.length + savingApplications.length})` },
              { id: 'TRAINING', label: `Training (${trainingRequests.length})` },
              { id: 'FEEDBACK_EXIT', label: `Messages & Exit (${feedbacks.length + clearances.length})` },
            ] as { id: SubmissionCategory; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setInboxFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                inboxFilter === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Clean Scannable Rows */}
        {filteredSubmissions.length === 0 ? (
          <div className="py-10 text-center text-xs text-slate-500">
            <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-1.5" />
            <span>No employee submissions match this filter.</span>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredSubmissions.slice(0, 12).map((item) => (
              <div
                key={item.id}
                className="py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-slate-50/80 px-2 rounded-xl transition-colors"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`px-2 py-0.5 rounded-lg border text-[11px] font-semibold ${badgeClassForType(
                        item.typeLabel
                      )}`}
                    >
                      {item.typeLabel}
                    </span>
                    <span className="font-bold text-slate-900">{item.employeeName}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-600">{item.department}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-400 tabular-nums">{item.dateLabel}</span>
                  </div>

                  <div className="text-xs font-semibold text-slate-800">{item.title}</div>
                  <p className="text-xs text-slate-500 line-clamp-1">{item.details}</p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                      item.needsReview
                        ? 'bg-amber-50 text-amber-900 border border-amber-200'
                        : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    }`}
                  >
                    {item.statusLabel}
                  </span>

                  <button
                    type="button"
                    onClick={() => onNavigateToTab(item.targetTab)}
                    className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <span>Open</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Branches & Locations Table + HR Priorities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Branches & Locations Overview */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-bold font-display text-base text-slate-900">
                Branches &amp; Regional HR Overview
              </h2>
              <p className="text-xs text-slate-500">
                Daily attendance, active leave, transfers, and open roles by branch.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectRegionScope('ALL')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                selectedRegionFilter === 'ALL'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Show All Branches
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 text-[11px] font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Branch / Location</th>
                  <th className="py-2.5 px-3">HR Lead</th>
                  <th className="py-2.5 px-3 text-center">Staff</th>
                  <th className="py-2.5 px-3 text-center">Present Today</th>
                  <th className="py-2.5 px-3 text-center">On Leave</th>
                  <th className="py-2.5 px-3 text-center">Open Jobs</th>
                  <th className="py-2.5 px-3 text-right">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {REGIONS_HR_OVERVIEW.map((region) => {
                  const isSelected = selectedRegionFilter.toLowerCase().includes(region.id);
                  return (
                    <tr
                      key={region.id}
                      className={`hover:bg-slate-50/80 transition-colors ${
                        isSelected ? 'bg-blue-50/60 font-semibold' : ''
                      }`}
                    >
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span className="font-semibold text-slate-900">{region.regionName}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-slate-700">{region.managerName}</td>
                      <td className="py-3 px-3 text-center font-mono font-bold text-slate-900 tabular-nums">
                        {region.branchHeadcount}
                      </td>
                      <td className="py-3 px-3 text-center font-mono font-semibold text-emerald-700 tabular-nums">
                        {region.attendanceRateToday}
                      </td>
                      <td className="py-3 px-3 text-center font-mono text-slate-700 tabular-nums">
                        {region.activeLeaveCount}
                      </td>
                      <td className="py-3 px-3 text-center font-mono text-blue-700 font-semibold tabular-nums">
                        {region.openVacancies}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => onSelectRegionScope(region.regionName)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                            isSelected
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                          }`}
                        >
                          {isSelected ? 'Selected' : 'Filter'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Quick HR Checklist */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-bold font-display text-base text-slate-900 border-b border-slate-100 pb-3">
            HR Action Checklist
          </h2>

          <div className="space-y-3 text-xs">
            <button
              type="button"
              onClick={() => onNavigateToTab('hr-transfers')}
              className="w-full p-3 rounded-xl border border-slate-200 hover:border-blue-300 flex items-center justify-between text-left cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <ArrowRightLeft className="w-4 h-4 text-purple-600 shrink-0" />
                <div>
                  <div className="font-semibold text-slate-900">Branch Transfers</div>
                  <div className="text-[11px] text-slate-500">
                    {pendingTransfers.length} waiting for approval
                  </div>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateToTab('hr-contracts')}
              className="w-full p-3 rounded-xl border border-slate-200 hover:border-blue-300 flex items-center justify-between text-left cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <FileCheck className="w-4 h-4 text-amber-600 shrink-0" />
                <div>
                  <div className="font-semibold text-slate-900">Contracts &amp; Probation</div>
                  <div className="text-[11px] text-slate-500">
                    {contractExpiriesCount} renewals · {probationCount} 60-day reviews
                  </div>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateToTab('hr-recruitment')}
              className="w-full p-3 rounded-xl border border-slate-200 hover:border-blue-300 flex items-center justify-between text-left cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-blue-600 shrink-0" />
                <div>
                  <div className="font-semibold text-slate-900">Open Jobs &amp; Internships</div>
                  <div className="text-[11px] text-slate-500">
                    {vacancies.length} open positions
                  </div>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateToTab('hr-grievance')}
              className="w-full p-3 rounded-xl border border-slate-200 hover:border-blue-300 flex items-center justify-between text-left cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-rose-600 shrink-0" />
                <div>
                  <div className="font-semibold text-slate-900">Disciplinary Cases</div>
                  <div className="text-[11px] text-slate-500">
                    {cases.length} active records
                  </div>
                </div>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
