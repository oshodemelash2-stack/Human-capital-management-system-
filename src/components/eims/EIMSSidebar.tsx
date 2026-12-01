import React from 'react';
import { HRManagerProfile, UserProfile } from '../../types';
import { GIGLogo } from '../common/GIGLogo';
import {
  LayoutDashboard,
  Users,
  FileText,
  CalendarDays,
  ArrowRightLeft,
  Briefcase,
  FileCheck,
  Scale,
  CreditCard,
  Clock,
  Library,
  Bell,
  ShieldCheck,
  User,
  CheckSquare,
  TrendingUp,
  FileSpreadsheet,
  Award,
  HeartHandshake,
  Settings,
  FolderArchive,
  Cpu,
  GraduationCap,
  Package,
  Newspaper,
  ClipboardCheck,
  Landmark,
  Wallet,
  PiggyBank,
  MessageSquare
} from 'lucide-react';

interface EIMSSidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  perspective?: 'HR_MANAGER' | 'EMPLOYEE';
  currentHRManager: HRManagerProfile;
  currentUser?: UserProfile;
  pendingApprovalsCount?: number;
  unreadAlertsCount?: number;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  highlight?: boolean;
}

interface NavSection {
  group: string;
  items: NavItem[];
}

export const EIMSSidebar: React.FC<EIMSSidebarProps> = ({
  currentTab,
  onSelectTab,
  perspective = 'HR_MANAGER',
  currentHRManager,
  currentUser,
  pendingApprovalsCount = 0,
  unreadAlertsCount = 0,
}) => {
  const isHRMode = perspective === 'HR_MANAGER';

  // Navigation sections for HR Manager Portal (Aligned with 12 HRMS Modules + Fair Employee Clearance)
  const hrNavSections: NavSection[] = [
    {
      group: 'DASHBOARD & COMMUNICATION',
      items: [
        { id: 'hr-dashboard', label: 'HR Executive Dashboard', icon: LayoutDashboard },
        { id: 'news', label: 'GIG News (Internal & External)', icon: Newspaper, badge: 'Live', highlight: true },
        {
          id: 'notifications',
          label: 'Alerts & Dispatches',
          icon: Bell,
          badge: unreadAlertsCount > 0 ? `${unreadAlertsCount}` : undefined,
          highlight: unreadAlertsCount > 0,
        },
      ],
    },
    {
      group: 'EMPLOYEE & CLEARANCE MGMT',
      items: [
        { id: 'hr-staff', label: 'Master Staff Directory', icon: Users },
        { id: 'user-profiles', label: 'User Profiles & Security', icon: ShieldCheck, badge: 'RBAC' },
        { id: 'hr-contracts', label: 'Contracts & Digital Signing', icon: FileCheck, badge: 'Digital Sign' },
        { id: 'hr-transfers', label: 'Inter-Regional Transfers', icon: ArrowRightLeft },
        { id: 'clearance', label: 'Employee Clearance & Exit', icon: ClipboardCheck, badge: 'Fair Exit', highlight: true },
      ],
    },
    {
      group: 'RECRUITMENT & CAREERS',
      items: [
        { id: 'hr-recruitment', label: 'Vacancies & Internships', icon: Briefcase, badge: 'Careers' },
      ],
    },
    {
      group: 'ATTENDANCE & LEAVE',
      items: [
        { id: 'hr-attendance', label: 'Attendance & Work Shifts', icon: Clock },
        {
          id: 'hr-leave',
          label: 'Multi-Tier Leave Desk',
          icon: CalendarDays,
          badge: pendingApprovalsCount > 0 ? `${pendingApprovalsCount}` : undefined,
        },
      ],
    },
    {
      group: 'TRAINING & PERFORMANCE',
      items: [
        { id: 'training', label: 'Training & Requests', icon: GraduationCap, badge: 'Academy' },
        { id: 'certificates', label: 'Employee Certificates', icon: Award, badge: 'Digital Seal' },
        { id: 'hr-performance', label: 'Performance Management', icon: Award, badge: 'Monthly' },
        { id: 'kpi', label: 'KPI & KBI Rewards', icon: TrendingUp, badge: 'Rewards' },
      ],
    },
    {
      group: 'FINANCIAL SERVICES & ASSETS',
      items: [
        { id: 'financial-loans', label: 'Request Loan', icon: Wallet },
        { id: 'financial-savings', label: 'Apply for GIG Savings', icon: PiggyBank, badge: '9.5% Yield', highlight: true },
        { id: 'hr-payroll', label: 'Payroll & Salary Grades', icon: CreditCard },
        { id: 'assets', label: 'Equipment & Assets', icon: Package },
      ],
    },
    {
      group: 'DOCUMENTS, ENGAGEMENT & REPORTS',
      items: [
        { id: 'hr-documents', label: 'Files & Documents DMS', icon: FolderArchive, badge: 'DMS' },
        { id: 'hr-library', label: 'GIG Knowledge Library', icon: Library },
        { id: 'grievance', label: 'Comments & Surveys', icon: MessageSquare, badge: 'Pulse' },
        { id: 'hr-grievance', label: 'Disciplinary Docket', icon: Scale },
        { id: 'benefits', label: 'Staff Welfare & Benefits', icon: HeartHandshake },
        { id: 'reports', label: 'Reports & Analytics', icon: FileSpreadsheet, badge: 'D/W/M' },
      ],
    },
    {
      group: 'GOVERNANCE & SYSTEM',
      items: [
        { id: 'it-console', label: 'IT Manager Console', icon: Cpu, badge: 'SysAdmin', highlight: true },
        { id: 'settings', label: 'Settings', icon: Settings },
      ],
    },
  ];

  // Navigation sections for Employee Self-Service Portal
  const employeeNavSections: NavSection[] = [
    {
      group: 'DASHBOARD & NEWS',
      items: [
        { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
        { id: 'news', label: 'GIG News (Internal & External)', icon: Newspaper, badge: 'Live', highlight: true },
        {
          id: 'notifications',
          label: 'Notification Center',
          icon: Bell,
          badge: unreadAlertsCount > 0 ? `${unreadAlertsCount}` : undefined,
          highlight: unreadAlertsCount > 0,
        },
      ],
    },
    {
      group: 'MY RECORD, CLEARANCE & CAREERS',
      items: [
        { id: 'profile', label: 'My Personnel Dossier & CV', icon: User, badge: 'Official', highlight: true },
        { id: 'contract', label: 'Employment Contract', icon: FileText, badge: 'Digital Sign' },
        { id: 'clearance', label: 'My Exit Clearance', icon: ClipboardCheck, badge: 'Fair Exit', highlight: true },
        { id: 'recruitment', label: 'Jobs & Internships', icon: Briefcase, badge: 'Careers' },
      ],
    },
    {
      group: 'ATTENDANCE, TASKS & LEAVE',
      items: [
        { id: 'attendance', label: 'Attendance & Shift Schedule', icon: Clock },
        { id: 'tasks', label: 'My Job Tasks & Deadlines', icon: CheckSquare },
        { id: 'leave', label: 'Leave Requests & Balances', icon: CalendarDays },
      ],
    },
    {
      group: 'TRAINING & PERFORMANCE',
      items: [
        { id: 'training', label: 'Training & Requests', icon: GraduationCap, badge: 'Academy' },
        { id: 'certificates', label: 'My Digital Certificates', icon: Award },
        { id: 'performance', label: 'Monthly Performance Rating', icon: Award },
        { id: 'kpi', label: 'KPI & KBI Rewards', icon: TrendingUp, badge: 'Bonus' },
      ],
    },
    {
      group: 'FINANCIAL SERVICES & ASSETS',
      items: [
        { id: 'financial-loans', label: 'Request Loan', icon: Wallet },
        { id: 'financial-savings', label: 'Apply for GIG Savings', icon: PiggyBank, badge: '9.5% Yield', highlight: true },
        { id: 'payslips', label: 'My Payslips', icon: CreditCard },
        { id: 'assets', label: 'My Equipment & Assets', icon: Package },
        { id: 'benefits', label: 'Staff Welfare & Benefits', icon: HeartHandshake },
      ],
    },
    {
      group: 'DOCUMENTS, FEEDBACK & REPORTS',
      items: [
        { id: 'documents', label: 'Files & Documents DMS', icon: FolderArchive },
        { id: 'library', label: 'GIG Digital Library', icon: Library },
        { id: 'grievance', label: 'Comments & Surveys', icon: MessageSquare, badge: 'Pulse' },
        { id: 'reports', label: 'Daily / Weekly / Monthly Reports', icon: FileSpreadsheet },
        { id: 'rules', label: 'Group Rules & Regulations', icon: Scale },
        { id: 'it-console', label: 'IT Manager Console', icon: Cpu },
        { id: 'settings', label: 'Settings', icon: Settings },
      ],
    },
  ];

  const currentNavSections = isHRMode ? hrNavSections : employeeNavSections;

  return (
    <aside className="w-64 h-full bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 selection:bg-amber-500/30 overflow-hidden">
      {/* Top Sidebar Header (Full-height brand anchor) */}
      <div className="p-4 bg-slate-950 border-b border-slate-800/80 flex items-center gap-3 shrink-0">
        <GIGLogo size="sm" showText={false} />
        <div className="flex flex-col min-w-0">
          <span className="text-xs font-bold text-white tracking-wide truncate font-display">
            GETASEW INVESTMENT GROUP
          </span>
          <span className="text-[10px] font-mono text-amber-400/90 truncate">
            Enterprise HR Portal
          </span>
        </div>
      </div>

      {/* Nav List */}
      <nav className="p-3 space-y-4 flex-1 overflow-y-auto text-xs">
        {currentNavSections.map((sec) => (
          <div key={sec.group} className="space-y-1">
            <div className="px-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase font-mono">
              {sec.group}
            </div>
            <div className="space-y-0.5">
              {sec.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? isHRMode
                          ? 'bg-blue-600 text-white font-semibold shadow-xs'
                          : 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                        : item.highlight
                        ? 'text-amber-300 hover:bg-slate-800/80 hover:text-white font-medium'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? isHRMode
                              ? 'text-white'
                              : 'text-slate-950'
                            : item.highlight
                            ? 'text-amber-400'
                            : 'text-slate-400'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded font-bold shrink-0 font-mono ${
                          isActive && !isHRMode
                            ? 'bg-slate-900 text-amber-300'
                            : 'bg-amber-500 text-slate-950'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer Info */}
      <div className="p-3.5 border-t border-slate-800 text-[11px] text-slate-400 bg-slate-950/60 space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">
            {isHRMode ? 'Headcount Oversight:' : 'Employee Role:'}
          </span>
          <span className="font-mono text-amber-400 font-bold">
            {isHRMode
              ? `${currentHRManager.headcountUnderOversight} staff`
              : currentUser?.role || 'Staff'}
          </span>
        </div>
        <div className="flex items-center justify-between text-[10px]">
          <span>Statutory Framework:</span>
          <span className="font-mono text-slate-300">Proc. 1156/2019</span>
        </div>
        <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400">
          Developed by <span className="text-amber-400 font-bold">Ethio Innovation And Research Hub</span>
        </div>
      </div>
    </aside>
  );
};
