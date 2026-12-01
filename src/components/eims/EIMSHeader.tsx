import React, { useState, useEffect, useRef, useMemo } from 'react';
import { HRManagerProfile, UserProfile, NotificationAlert, JobTask, LeaveRequest } from '../../types';
import { GIGLogo } from '../common/GIGLogo';
import {
  HR_MANAGERS,
  DEMO_USERS,
  REGIONAL_STAFF_DATABASE,
  INITIAL_EMPLOYMENT_CONTRACTS,
  INITIAL_LEAVE_REQUESTS,
  INITIAL_TASKS,
  RULES_AND_REGULATIONS,
  INITIAL_PAYSLIPS,
  INITIAL_STAFF_TRANSFERS
} from '../../data/mockData';
import { NotificationCenter } from './NotificationCenter';
import { GlobalSearchModal } from './GlobalSearchModal';
import {
  Bell,
  ChevronDown,
  LogOut,
  Shield,
  User,
  Search,
  Lock,
  Building2,
  ShieldCheck,
  KeyRound,
  FileText,
  Calendar,
  CheckSquare,
  BookOpen,
  DollarSign,
  X,
  ArrowRight
} from 'lucide-react';

interface EIMSHeaderProps {
  currentHRManager: HRManagerProfile;
  currentUser?: UserProfile;
  perspective?: 'HR_MANAGER' | 'EMPLOYEE';
  onSwitchHRManager: (hrKey: string) => void;
  onSwitchUser?: (userKey: string) => void;
  onLogout: () => void;
  onNavigateToTab: (tabId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  notifications: NotificationAlert[];
  onUpdateNotifications: (alerts: NotificationAlert[]) => void;
  selectedRegionFilter: string;
  onSelectRegionFilter: (region: string) => void;
  tasks?: JobTask[];
  onUpdateTasks?: (tasks: JobTask[]) => void;
  leaveRequests?: LeaveRequest[];
  onUpdateLeaveRequests?: (leaves: LeaveRequest[]) => void;
  onOpenLoginModal?: () => void;
  onLockSession?: () => void;
}

export const EIMSHeader: React.FC<EIMSHeaderProps> = ({
  currentHRManager,
  currentUser = DEMO_USERS.employee,
  perspective = 'HR_MANAGER',
  onSwitchHRManager: _onSwitchHRManager,
  onSwitchUser: _onSwitchUser,
  onLogout,
  onNavigateToTab,
  searchQuery,
  onSearchChange,
  notifications,
  onUpdateNotifications,
  selectedRegionFilter,
  onSelectRegionFilter,
  tasks,
  onUpdateTasks,
  leaveRequests,
  onUpdateLeaveRequests,
  onOpenLoginModal,
  onLockSession,
}) => {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [inlineDropdownOpen, setInlineDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Close inline search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setInlineDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut listener to open search engine
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isHRMode = perspective === 'HR_MANAGER';
  const activeUser = isHRMode ? currentHRManager : currentUser;

  // Compute live quick matches across everything in EIMS
  const quickResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    const hits: Array<{
      id: string;
      category: string;
      title: string;
      subtitle: string;
      targetTab: string;
      badge?: string;
      icon: React.ReactNode;
    }> = [];

    // Search Staff
    for (const staff of REGIONAL_STAFF_DATABASE) {
      if (
        staff.fullName.toLowerCase().includes(q) ||
        staff.id.toLowerCase().includes(q) ||
        staff.position.toLowerCase().includes(q) ||
        staff.department.toLowerCase().includes(q) ||
        staff.region.toLowerCase().includes(q)
      ) {
        hits.push({
          id: `staff-${staff.id}`,
          category: 'Staff Member',
          title: staff.fullName,
          subtitle: `${staff.position} · ${staff.department} (${staff.region})`,
          badge: staff.id,
          targetTab: isHRMode ? 'hr-staff' : 'user-profiles',
          icon: <User className="w-3.5 h-3.5 text-blue-600" />
        });
        if (hits.length >= 6) break;
      }
    }

    // Search Contracts
    if (hits.length < 6) {
      for (const contract of INITIAL_EMPLOYMENT_CONTRACTS) {
        if (
          contract.id.toLowerCase().includes(q) ||
          contract.employeeName.toLowerCase().includes(q) ||
          contract.employeePosition.toLowerCase().includes(q) ||
          contract.department.toLowerCase().includes(q)
        ) {
          hits.push({
            id: `contract-${contract.id}`,
            category: 'Employment Contract',
            title: `${contract.documentRef || contract.id}: ${contract.employeeName}`,
            subtitle: `${contract.employeePosition} · ETB ${contract.grossSalaryETB.toLocaleString()}`,
            badge: contract.signingStatus,
            targetTab: isHRMode ? 'hr-contracts' : 'contract',
            icon: <FileText className="w-3.5 h-3.5 text-emerald-600" />
          });
          if (hits.length >= 6) break;
        }
      }
    }

    // Search Leaves
    if (hits.length < 6) {
      for (const leave of INITIAL_LEAVE_REQUESTS) {
        if (
          leave.employeeName.toLowerCase().includes(q) ||
          leave.type.toLowerCase().includes(q) ||
          leave.reason.toLowerCase().includes(q)
        ) {
          hits.push({
            id: `leave-${leave.id}`,
            category: 'Leave Record',
            title: `${leave.employeeName} (${leave.type})`,
            subtitle: `${leave.durationDays} Days · ${leave.startDate} to ${leave.endDate}`,
            badge: leave.status,
            targetTab: isHRMode ? 'hr-leave' : 'leave',
            icon: <Calendar className="w-3.5 h-3.5 text-amber-600" />
          });
          if (hits.length >= 6) break;
        }
      }
    }

    // Search Tasks
    if (hits.length < 6) {
      for (const task of INITIAL_TASKS) {
        if (
          task.title.toLowerCase().includes(q) ||
          task.assignedTo.toLowerCase().includes(q) ||
          task.description.toLowerCase().includes(q)
        ) {
          hits.push({
            id: `task-${task.id}`,
            category: 'Job Task',
            title: task.title,
            subtitle: `Assigned: ${task.assignedTo} · Deadline: ${task.deadline}`,
            badge: task.priority,
            targetTab: 'tasks',
            icon: <CheckSquare className="w-3.5 h-3.5 text-purple-600" />
          });
          if (hits.length >= 6) break;
        }
      }
    }

    // Search Policies
    if (hits.length < 6) {
      for (let i = 0; i < RULES_AND_REGULATIONS.length; i++) {
        const rule = RULES_AND_REGULATIONS[i];
        if (rule.title.toLowerCase().includes(q) || rule.description.toLowerCase().includes(q)) {
          hits.push({
            id: `rule-${i}`,
            category: 'Labour Policy',
            title: rule.title,
            subtitle: `Code: ${rule.code}`,
            badge: 'Proc. 1156/2019',
            targetTab: 'rules',
            icon: <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
          });
          if (hits.length >= 6) break;
        }
      }
    }

    // Search Payslips
    if (hits.length < 6) {
      for (const slip of INITIAL_PAYSLIPS) {
        if (
          slip.month.toLowerCase().includes(q) ||
          slip.id.toLowerCase().includes(q) ||
          slip.bankName.toLowerCase().includes(q)
        ) {
          hits.push({
            id: `slip-${slip.id}`,
            category: 'Payroll Slip',
            title: `Payslip ${slip.month} ${slip.periodYear}`,
            subtitle: `Net Pay: ETB ${slip.netPayETB.toLocaleString()} · ${slip.bankName}`,
            badge: 'Disbursed',
            targetTab: 'payslips',
            icon: <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
          });
          if (hits.length >= 6) break;
        }
      }
    }

    return hits;
  }, [searchQuery, isHRMode]);

  // Compute unread alerts specifically for the active persona
  const userUnreadCount = notifications.filter((alert) => {
    if (isHRMode) {
      if (alert.targetUserId && alert.targetUserId !== currentHRManager.id) return false;
      if (alert.targetRole && !alert.targetRole.includes(currentHRManager.role)) return false;
    } else {
      if (alert.targetUserId && alert.targetUserId !== currentUser.id) return false;
      if (alert.targetRole && !alert.targetRole.includes(currentUser.role)) return false;
    }
    return !alert.read;
  }).length;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-2xs shrink-0">
      {/* Single Consolidated Unified Header Bar with White Background */}
      <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 sm:gap-4">
        {/* Desk Mode Status Tag */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="text-[11px] font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200 font-mono">
            {isHRMode ? 'HR Command Desk' : 'Employee Self-Service'}
          </span>
        </div>

        {/* Regional Hub Selector (in HR mode) */}
        {isHRMode && (
          <div className="hidden xl:flex items-center gap-2 bg-slate-100/80 px-3 py-1 rounded-xl border border-slate-200">
            <Building2 className="w-3.5 h-3.5 text-blue-800 shrink-0" />
            <select
              value={selectedRegionFilter}
              onChange={(e) => onSelectRegionFilter(e.target.value)}
              className="bg-transparent text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Regions (Consolidated Group)</option>
              <option value="Corporate HQ">Corporate HQ (Addis Ababa)</option>
              <option value="Hawassa">Hawassa Regional Hub (Sidama)</option>
              <option value="Bahir Dar">Bahir Dar Hub (Amhara)</option>
              <option value="Kality">Kality & Lemi Plants (Industrial)</option>
              <option value="Modjo">Modjo Logistics Corridor</option>
            </select>
          </div>
        )}

        {/* Global Active Search Engine with Live Dropdown & Full Modal Trigger */}
        <div ref={searchContainerRef} className="relative max-w-xs sm:max-w-sm w-full hidden md:block">
          <div className="relative flex items-center">
            <Search className="w-3.5 h-3.5 text-blue-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setInlineDropdownOpen(true);
              }}
              onFocus={() => {
                if (searchQuery.trim()) setInlineDropdownOpen(true);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setInlineDropdownOpen(false);
                  setSearchModalOpen(true);
                } else if (e.key === 'Escape') {
                  setInlineDropdownOpen(false);
                }
              }}
              placeholder="Search everything in system..."
              className="w-full bg-slate-100 hover:bg-slate-200/80 focus:bg-white text-slate-800 text-xs rounded-xl pl-9 pr-16 py-2 border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all outline-none font-medium placeholder:text-slate-400"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    setInlineDropdownOpen(false);
                  }}
                  className="p-0.5 text-slate-400 hover:text-slate-600 rounded-md cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchModalOpen(true)}
                className="text-[10px] font-mono font-semibold bg-white hover:bg-slate-50 border border-slate-300 px-1.5 py-0.5 rounded text-slate-500 hover:text-blue-700 shadow-2xs transition-colors cursor-pointer"
                title="Open comprehensive search hub (⌘K)"
              >
                ⌘K
              </button>
            </div>
          </div>

          {/* Live Instant Search Dropdown Preview */}
          {inlineDropdownOpen && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-100 max-h-96 overflow-y-auto">
              <div className="px-3 py-1.5 border-b border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span>Instant Results ({quickResults.length})</span>
                <span className="text-[10px] font-mono text-blue-600">Press Enter for All</span>
              </div>

              {quickResults.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {quickResults.map((hit) => (
                    <div
                      key={hit.id}
                      onClick={() => {
                        onNavigateToTab(hit.targetTab);
                        setInlineDropdownOpen(false);
                      }}
                      className="p-2.5 px-3 hover:bg-blue-50/80 transition-colors cursor-pointer text-left flex items-start gap-2.5"
                    >
                      <div className="p-1.5 rounded-lg bg-slate-100 shrink-0 mt-0.5">
                        {hit.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold text-xs text-slate-900 truncate">
                            {hit.title}
                          </span>
                          {hit.badge && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded font-mono font-semibold bg-slate-100 text-slate-700 shrink-0">
                              {hit.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          {hit.subtitle}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-slate-500">
                  No instant matches for &ldquo;{searchQuery}&rdquo;. Click below to search all records.
                </div>
              )}

              <div className="p-2 pt-2 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
                <button
                  type="button"
                  onClick={() => {
                    setInlineDropdownOpen(false);
                    setSearchModalOpen(true);
                  }}
                  className="w-full py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Open Full Search Engine (Search Everything)</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Search Icon Button */}
        <button
          type="button"
          onClick={() => setSearchModalOpen(true)}
          className="md:hidden p-2 text-slate-600 hover:text-blue-800 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          title="Open Global Search Engine"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3.5 ml-auto">
          {/* Position & Desk Indicator */}
          <div className="text-xs font-semibold text-slate-800 flex items-center gap-2 bg-slate-100/90 px-3 py-1.5 rounded-xl border border-slate-200 shadow-2xs">
            <div className="w-6 h-6 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold text-[11px] shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="flex flex-col text-left leading-tight">
              <span className="text-slate-400 text-[9px] font-bold uppercase font-mono">
                {isHRMode ? 'Desk Mode' : 'Role Position'}
              </span>
              <span className="text-[11px] text-slate-800 font-bold truncate max-w-[150px] sm:max-w-[180px]">
                {isHRMode ? currentHRManager.role : currentUser.position}
              </span>
            </div>
          </div>

          {/* Notifications 🔔 */}
          <div className="relative">
            <button
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                setProfileDropdownOpen(false);
              }}
              className="relative p-2 text-slate-600 hover:text-blue-800 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer flex items-center gap-1"
              aria-label="Notification Center"
              title="Open Notification Center"
            >
              <Bell className="w-4 h-4 text-slate-700" />
              {userUnreadCount > 0 ? (
                <span className="bg-red-600 text-white text-[10px] font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center font-mono animate-pulse">
                  {userUnreadCount}
                </span>
              ) : (
                <span className="bg-slate-300 text-slate-600 text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center font-mono">
                  0
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <NotificationCenter
                  mode="popover"
                  currentUser={activeUser}
                  notifications={notifications}
                  onUpdateNotifications={onUpdateNotifications}
                  onNavigateToTab={onNavigateToTab}
                  onClose={() => setNotificationsOpen(false)}
                  tasks={tasks}
                  onUpdateTasks={onUpdateTasks}
                  leaveRequests={leaveRequests}
                  onUpdateLeaveRequests={onUpdateLeaveRequests}
                />
              </div>
            )}
          </div>

          {/* User Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setProfileDropdownOpen(!profileDropdownOpen);
                setNotificationsOpen(false);
              }}
              className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200 border border-slate-300 shadow-2xs">
                <img
                  src={activeUser.avatarUrl}
                  alt={activeUser.fullName}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-68 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 text-xs animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-2.5 border-b border-slate-100">
                  <div className="font-bold text-slate-900">{activeUser.fullName}</div>
                  <div className="text-slate-500 text-[11px]">{activeUser.email}</div>
                  <div className="text-blue-700 font-semibold text-[11px] mt-0.5">{activeUser.position}</div>
                  <div className="text-[10px] text-amber-700 font-mono mt-0.5">
                    {isHRMode
                      ? currentHRManager.deskScope === 'CORPORATE'
                        ? '🏛️ Corporate Scope'
                        : '📍 Regional Scope'
                      : '👤 Employee Self-Service'}
                  </div>
                </div>

                <div className="py-1">
                  {/* User Profiles & Security Center */}
                  <button
                    onClick={() => {
                      onNavigateToTab('user-profiles');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-blue-50 flex items-center gap-2 text-blue-900 font-bold"
                  >
                    <ShieldCheck className="w-4 h-4 text-blue-700" />
                    <span>User Profiles & Security Center</span>
                  </button>

                  <button
                    onClick={() => {
                      onNavigateToTab(isHRMode ? 'hr-dashboard' : 'dashboard');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{isHRMode ? 'HR Command Center' : 'My Dashboard'}</span>
                  </button>

                  <button
                    onClick={() => {
                      onNavigateToTab(isHRMode ? 'hr-library' : 'library');
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Labour Law & Policies</span>
                  </button>
                </div>

                <div className="pt-1 border-t border-slate-100 space-y-0.5">
                  {onOpenLoginModal && (
                    <button
                      onClick={() => {
                        onOpenLoginModal();
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 flex items-center gap-2 font-medium"
                    >
                      <KeyRound className="w-3.5 h-3.5 text-blue-700" />
                      <span>Authenticate / Switch Account</span>
                    </button>
                  )}

                  {onLockSession && (
                    <button
                      onClick={() => {
                        onLockSession();
                        setProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-amber-50 text-amber-800 flex items-center gap-2 font-medium"
                    >
                      <Lock className="w-3.5 h-3.5 text-amber-600" />
                      <span>Lock Session (Inactivity)</span>
                    </button>
                  )}

                  <button
                    onClick={onLogout}
                    className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-700 flex items-center gap-2 font-medium"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Reset Session</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Universal Search Engine Modal */}
      <GlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onNavigateToTab={onNavigateToTab}
        initialQuery={searchQuery}
        isHRMode={isHRMode}
        onSearchSelect={(q) => onSearchChange(q)}
      />
    </header>
  );
};
