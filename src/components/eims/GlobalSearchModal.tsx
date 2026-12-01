import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  X,
  User,
  FileText,
  Calendar,
  CheckSquare,
  BookOpen,
  DollarSign,
  ArrowRight,
  Building2,
  Briefcase,
  AlertCircle,
  FolderOpen,
  Sparkles,
  MapPin,
  Clock,
  ShieldCheck,
  Send
} from 'lucide-react';
import {
  REGIONAL_STAFF_DATABASE,
  INITIAL_EMPLOYMENT_CONTRACTS,
  INITIAL_LEAVE_REQUESTS,
  INITIAL_TASKS,
  RULES_AND_REGULATIONS,
  GIG_LIBRARY_DOCUMENTS,
  INITIAL_PAYSLIPS,
  INITIAL_STAFF_TRANSFERS,
  INITIAL_HR_DIRECTIVES,
  INITIAL_DISCIPLINARY_CASES,
  INITIAL_REGIONAL_VACANCIES,
  EMPLOYEE_BENEFITS,
  COMPANY_NOTICES,
  SISTER_COMPANIES,
  UPCOMING_PROJECTS
} from '../../data/mockData';

export interface SearchResultItem {
  id: string;
  category: 'STAFF' | 'CONTRACT' | 'LEAVE' | 'TASK' | 'POLICY' | 'PAYROLL' | 'TRANSFER' | 'DISCIPLINARY' | 'VACANCY' | 'PROJECT';
  title: string;
  subtitle: string;
  details?: string;
  badge?: string;
  targetTab: string;
  icon: React.ReactNode;
}

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTab: (tabId: string) => void;
  initialQuery?: string;
  isHRMode?: boolean;
  onSearchSelect?: (query: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigateToTab,
  initialQuery = '',
  isHRMode = false,
  onSearchSelect
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery);
      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 50);
    }
  }, [isOpen, initialQuery]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Compile Comprehensive Search Index Across Everything in EIMS
  const allResults = useMemo<SearchResultItem[]>(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();

    const items: SearchResultItem[] = [];

    // 1. Staff Members & Directory
    REGIONAL_STAFF_DATABASE.forEach((staff) => {
      const match =
        staff.fullName.toLowerCase().includes(q) ||
        staff.id.toLowerCase().includes(q) ||
        staff.position.toLowerCase().includes(q) ||
        staff.department.toLowerCase().includes(q) ||
        staff.region.toLowerCase().includes(q) ||
        staff.email.toLowerCase().includes(q) ||
        staff.telephone.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `staff-${staff.id}`,
          category: 'STAFF',
          title: staff.fullName,
          subtitle: `${staff.position} · ${staff.department}`,
          details: `ID: ${staff.id} · Region: ${staff.region} · Email: ${staff.email}`,
          badge: staff.status,
          targetTab: isHRMode ? 'hr-staff' : 'user-profiles',
          icon: <User className="w-4 h-4 text-blue-600" />
        });
      }
    });

    // 2. Employment Contracts
    INITIAL_EMPLOYMENT_CONTRACTS.forEach((contract) => {
      const match =
        contract.id.toLowerCase().includes(q) ||
        contract.employeeName.toLowerCase().includes(q) ||
        contract.employeePosition.toLowerCase().includes(q) ||
        contract.department.toLowerCase().includes(q) ||
        contract.region.toLowerCase().includes(q) ||
        contract.contractType.toLowerCase().includes(q) ||
        contract.signingStatus.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `contract-${contract.id}`,
          category: 'CONTRACT',
          title: `Contract ${contract.documentRef || contract.id}: ${contract.employeeName}`,
          subtitle: `${contract.employeePosition} (${contract.contractType})`,
          details: `Gross: ETB ${contract.grossSalaryETB.toLocaleString()} · Expiry: ${contract.expiryDate || 'Indefinite'} · Region: ${contract.region}`,
          badge: contract.signingStatus,
          targetTab: isHRMode ? 'hr-contracts' : 'contract',
          icon: <FileText className="w-4 h-4 text-emerald-600" />
        });
      }
    });

    // 3. Leave Requests & Attendance
    INITIAL_LEAVE_REQUESTS.forEach((leave) => {
      const match =
        leave.employeeName.toLowerCase().includes(q) ||
        leave.type.toLowerCase().includes(q) ||
        leave.department.toLowerCase().includes(q) ||
        leave.reason.toLowerCase().includes(q) ||
        leave.status.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `leave-${leave.id}`,
          category: 'LEAVE',
          title: `${leave.employeeName} · ${leave.type}`,
          subtitle: `${leave.durationDays} Days (${leave.startDate} to ${leave.endDate})`,
          details: `Reason: ${leave.reason} · Dept: ${leave.department}`,
          badge: leave.status,
          targetTab: isHRMode ? 'hr-leave' : 'leave',
          icon: <Calendar className="w-4 h-4 text-amber-600" />
        });
      }
    });

    // 4. Tasks & Schedules
    INITIAL_TASKS.forEach((task) => {
      const match =
        task.title.toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q) ||
        task.priority.toLowerCase().includes(q) ||
        task.status.toLowerCase().includes(q) ||
        task.assignedTo.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `task-${task.id}`,
          category: 'TASK',
          title: task.title,
          subtitle: `Assigned: ${task.assignedTo} · Priority: ${task.priority}`,
          details: `${task.description} (Deadline: ${task.deadline})`,
          badge: task.status,
          targetTab: 'tasks',
          icon: <CheckSquare className="w-4 h-4 text-purple-600" />
        });
      }
    });

    // 5. Rules, Regulations & Directives
    RULES_AND_REGULATIONS.forEach((rule, idx) => {
      const match =
        rule.title.toLowerCase().includes(q) ||
        rule.description.toLowerCase().includes(q) ||
        rule.code.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `rule-${idx}`,
          category: 'POLICY',
          title: rule.title,
          subtitle: `Regulatory Directive Code: ${rule.code}`,
          details: rule.description,
          badge: 'Official Policy',
          targetTab: 'rules',
          icon: <BookOpen className="w-4 h-4 text-indigo-600" />
        });
      }
    });

    // 6. GIG Library Documents
    GIG_LIBRARY_DOCUMENTS.forEach((doc) => {
      const match =
        doc.title.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q) ||
        doc.fileFormat.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `doc-${doc.id}`,
          category: 'POLICY',
          title: doc.title,
          subtitle: `GIG Document Repository · Category: ${doc.category}`,
          details: `Format: ${doc.fileFormat} · Size: ${doc.fileSize} · Updated: ${doc.updatedDate}`,
          badge: 'Library Asset',
          targetTab: 'library',
          icon: <FolderOpen className="w-4 h-4 text-cyan-600" />
        });
      }
    });

    // 7. Payslips & Compensation
    INITIAL_PAYSLIPS.forEach((slip) => {
      const match =
        slip.month.toLowerCase().includes(q) ||
        slip.id.toLowerCase().includes(q) ||
        slip.bankName.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `slip-${slip.id}`,
          category: 'PAYROLL',
          title: `Payslip: ${slip.month} ${slip.periodYear}`,
          subtitle: `Net Pay: ETB ${slip.netPayETB.toLocaleString()} (Gross: ETB ${slip.grossPayETB.toLocaleString()})`,
          details: `Pension: ETB ${slip.employeePensionETB} · Tax: ETB ${slip.incomeTaxETB} · Bank: ${slip.bankName}`,
          badge: 'Paid & Disbursed',
          targetTab: 'payslips',
          icon: <DollarSign className="w-4 h-4 text-emerald-600" />
        });
      }
    });

    // 8. Staff Transfers
    INITIAL_STAFF_TRANSFERS.forEach((trans) => {
      const match =
        trans.id.toLowerCase().includes(q) ||
        trans.employeeName.toLowerCase().includes(q) ||
        trans.currentRegion.toLowerCase().includes(q) ||
        trans.targetRegion.toLowerCase().includes(q) ||
        trans.reason.toLowerCase().includes(q) ||
        trans.status.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `transfer-${trans.id}`,
          category: 'TRANSFER',
          title: `Staff Transfer: ${trans.employeeName}`,
          subtitle: `From ${trans.currentRegion} ➔ To ${trans.targetRegion}`,
          details: `Reason: ${trans.reason} · Effective: ${trans.effectiveDate}`,
          badge: trans.status,
          targetTab: isHRMode ? 'hr-transfers' : 'user-profiles',
          icon: <Building2 className="w-4 h-4 text-amber-600" />
        });
      }
    });

    // 9. Disciplinary Cases
    INITIAL_DISCIPLINARY_CASES.forEach((c) => {
      const match =
        c.id.toLowerCase().includes(q) ||
        c.employeeName.toLowerCase().includes(q) ||
        c.branchLocation.toLowerCase().includes(q) ||
        c.offenseCategory.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.status.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `case-${c.id}`,
          category: 'DISCIPLINARY',
          title: `Case ${c.id}: ${c.employeeName}`,
          subtitle: `Offense: ${c.offenseCategory} (${c.branchLocation})`,
          details: `${c.description} (Date: ${c.incidentDate})`,
          badge: c.status,
          targetTab: isHRMode ? 'hr-disciplinary' : 'user-profiles',
          icon: <AlertCircle className="w-4 h-4 text-rose-600" />
        });
      }
    });

    // 10. Regional Recruitment Vacancies
    INITIAL_REGIONAL_VACANCIES.forEach((vac) => {
      const match =
        vac.id.toLowerCase().includes(q) ||
        vac.title.toLowerCase().includes(q) ||
        vac.branchLocation.toLowerCase().includes(q) ||
        vac.department.toLowerCase().includes(q) ||
        vac.sisterCompany.toLowerCase().includes(q) ||
        vac.status.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `vac-${vac.id}`,
          category: 'VACANCY',
          title: `Vacancy: ${vac.title} (${vac.branchLocation})`,
          subtitle: `${vac.department} · Openings: ${vac.openingsCount} · ${vac.sisterCompany}`,
          details: `Posted: ${vac.postedDate} · Deadline: ${vac.deadline}`,
          badge: vac.status,
          targetTab: isHRMode ? 'hr-recruitment' : 'library',
          icon: <Briefcase className="w-4 h-4 text-blue-600" />
        });
      }
    });

    // 11. Projects & Sister Companies
    UPCOMING_PROJECTS.forEach((proj, idx) => {
      const match =
        proj.title.toLowerCase().includes(q) ||
        proj.location.toLowerCase().includes(q) ||
        proj.area.toLowerCase().includes(q) ||
        proj.description.toLowerCase().includes(q);

      if (match) {
        items.push({
          id: `proj-${idx}`,
          category: 'PROJECT',
          title: `GIG Project: ${proj.title}`,
          subtitle: `Location: ${proj.location} · Area: ${proj.area}`,
          details: proj.description,
          badge: proj.status,
          targetTab: 'library',
          icon: <Building2 className="w-4 h-4 text-emerald-600" />
        });
      }
    });

    return items;
  }, [query, isHRMode]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: allResults.length };
    allResults.forEach((res) => {
      counts[res.category] = (counts[res.category] || 0) + 1;
    });
    return counts;
  }, [allResults]);

  // Filtered Results
  const filteredResults = useMemo(() => {
    if (selectedCategory === 'ALL') return allResults;
    return allResults.filter((r) => r.category === selectedCategory);
  }, [allResults, selectedCategory]);

  if (!isOpen) return null;

  const handleSelectResult = (item: SearchResultItem) => {
    if (onSearchSelect) {
      onSearchSelect(item.title);
    }
    onNavigateToTab(item.targetTab);
    onClose();
  };

  const handleQuickSuggestion = (suggested: string) => {
    setQuery(suggested);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Search Header Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50 dark:bg-slate-900/90">
          <Search className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search everything in EIMS: staff names, contract IDs, leaves, tasks, policies, payslips, projects..."
            className="w-full bg-transparent text-sm sm:text-base font-medium text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-mono font-semibold bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg transition-colors cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Filter Categories Bar */}
        {query.trim().length > 0 && (
          <div className="px-4 py-2 bg-slate-100/60 dark:bg-slate-950/40 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto text-xs no-scrollbar">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3 py-1 rounded-lg font-bold transition-all shrink-0 ${
                selectedCategory === 'ALL'
                  ? 'bg-blue-700 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              All Results ({categoryCounts.ALL || 0})
            </button>
            {categoryCounts.STAFF && (
              <button
                onClick={() => setSelectedCategory('STAFF')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all shrink-0 flex items-center gap-1 ${
                  selectedCategory === 'STAFF'
                    ? 'bg-blue-700 text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>👥 Staff</span>
                <span className="text-[10px] opacity-75">({categoryCounts.STAFF})</span>
              </button>
            )}
            {categoryCounts.CONTRACT && (
              <button
                onClick={() => setSelectedCategory('CONTRACT')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all shrink-0 flex items-center gap-1 ${
                  selectedCategory === 'CONTRACT'
                    ? 'bg-blue-700 text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>📄 Contracts</span>
                <span className="text-[10px] opacity-75">({categoryCounts.CONTRACT})</span>
              </button>
            )}
            {categoryCounts.LEAVE && (
              <button
                onClick={() => setSelectedCategory('LEAVE')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all shrink-0 flex items-center gap-1 ${
                  selectedCategory === 'LEAVE'
                    ? 'bg-blue-700 text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>🏖️ Leaves</span>
                <span className="text-[10px] opacity-75">({categoryCounts.LEAVE})</span>
              </button>
            )}
            {categoryCounts.TASK && (
              <button
                onClick={() => setSelectedCategory('TASK')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all shrink-0 flex items-center gap-1 ${
                  selectedCategory === 'TASK'
                    ? 'bg-blue-700 text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>📋 Tasks</span>
                <span className="text-[10px] opacity-75">({categoryCounts.TASK})</span>
              </button>
            )}
            {categoryCounts.POLICY && (
              <button
                onClick={() => setSelectedCategory('POLICY')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all shrink-0 flex items-center gap-1 ${
                  selectedCategory === 'POLICY'
                    ? 'bg-blue-700 text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>📜 Policies</span>
                <span className="text-[10px] opacity-75">({categoryCounts.POLICY})</span>
              </button>
            )}
            {categoryCounts.PAYROLL && (
              <button
                onClick={() => setSelectedCategory('PAYROLL')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all shrink-0 flex items-center gap-1 ${
                  selectedCategory === 'PAYROLL'
                    ? 'bg-blue-700 text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>💰 Payroll</span>
                <span className="text-[10px] opacity-75">({categoryCounts.PAYROLL})</span>
              </button>
            )}
            {categoryCounts.TRANSFER && (
              <button
                onClick={() => setSelectedCategory('TRANSFER')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-all shrink-0 flex items-center gap-1 ${
                  selectedCategory === 'TRANSFER'
                    ? 'bg-blue-700 text-white shadow-xs font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>🔄 Transfers</span>
                <span className="text-[10px] opacity-75">({categoryCounts.TRANSFER})</span>
              </button>
            )}
          </div>
        )}

        {/* Results Area */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2">
          {query.trim().length === 0 ? (
            /* Suggested Queries State */
            <div className="py-8 px-4 text-center space-y-4">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-200 text-base">
                  Active Enterprise Search Engine
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-1">
                  Type any keyword to query live staff dossiers, employment contracts, leave applications, job assignments, regulatory policies, and group payroll.
                </p>
              </div>

              {/* Quick Suggested Queries */}
              <div className="pt-2">
                <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2 font-semibold">
                  Suggested Quick Searches:
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {[
                    'Labour Proclamation No. 1156',
                    'Amanuel Demelash',
                    'Permanent Full-Time Contract',
                    'Annual Leave',
                    'Modjo Logistics',
                    'Hawassa Regional Hub',
                    'Overtime Policy',
                    'Payslip 2026'
                  ].map((sugg) => (
                    <button
                      key={sugg}
                      onClick={() => handleQuickSuggestion(sugg)}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-950 dark:hover:text-blue-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                    >
                      {sugg}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : filteredResults.length === 0 ? (
            /* No Results Found State */
            <div className="py-12 px-4 text-center space-y-3">
              <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                No matching records found for "{query}"
              </h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Try searching for employee names, employee IDs (e.g., GIG-EMP-2089), contract types, or policy topics.
              </p>
            </div>
          ) : (
            /* Result Items List */
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-slate-400 px-2 py-1 flex items-center justify-between font-semibold">
                <span>FOUND {filteredResults.length} MATCHING RECORDS</span>
                <span>Click any record to navigate directly</span>
              </div>
              {filteredResults.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSelectResult(item)}
                  className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/60 hover:bg-blue-50/60 dark:hover:bg-blue-950/40 hover:border-blue-300 dark:hover:border-blue-700/60 transition-all cursor-pointer group flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                      {item.icon}
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm truncate">
                          {item.title}
                        </span>
                        {item.badge && (
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-medium text-slate-600 dark:text-slate-300 truncate">
                        {item.subtitle}
                      </div>
                      {item.details && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 font-mono">
                          {item.details}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all pt-1">
                    <span className="hidden sm:inline">Open</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 font-mono">
          <div className="flex items-center gap-3">
            <span>Getasew Investment Group · Universal EIMS Search</span>
          </div>
          <div>
            Press <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-800 rounded text-[10px]">ESC</kbd> to exit
          </div>
        </div>
      </div>
    </div>
  );
};
