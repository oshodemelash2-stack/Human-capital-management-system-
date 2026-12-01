import React, { useState } from 'react';
import {
  DelegatedAdministrator,
  DelegatedTrainingAdmin,
  ScheduledReportConfig,
  CVTemplateConfig,
  BenefitTypeConfig,
  DigitalFileStructureFolder,
  RoleGuidanceAcceptableUse,
  UserGuidanceAcknowledgment,
  UserProfile,
  HRManagerProfile
} from '../../types';
import {
  INITIAL_DELEGATED_ADMINISTRATORS,
  INITIAL_DELEGATED_TRAINING_ADMINS,
  INITIAL_SCHEDULED_REPORTS,
  INITIAL_CV_TEMPLATES,
  INITIAL_BENEFIT_CONFIGS,
  INITIAL_DIGITAL_FILE_STRUCTURE,
  INITIAL_ROLE_GUIDANCE_RULES,
  INITIAL_USER_ACKNOWLEDGMENTS
} from '../../data/itManagerData';
import {
  ShieldCheck,
  ShieldAlert,
  Server,
  Settings,
  Users,
  GraduationCap,
  Library,
  FileText,
  FileCheck2,
  Calendar,
  Clock,
  Send,
  Database,
  Lock,
  Unlock,
  CheckCircle2,
  AlertTriangle,
  FolderTree,
  Sliders,
  Download,
  Plus,
  Edit2,
  Trash2,
  RefreshCw,
  Search,
  Filter,
  Eye,
  EyeOff,
  UserCheck,
  Building2,
  Sparkles,
  Info,
  X,
  HeartHandshake,
  TrendingUp,
  Cpu,
  BadgeCheck,
  BookOpen,
  ArrowRight
} from 'lucide-react';

interface ITManagerConsoleViewProps {
  currentUser: UserProfile;
  currentHRManager?: HRManagerProfile;
  isAdmin?: boolean;
}

export const ITManagerConsoleView: React.FC<ITManagerConsoleViewProps> = ({
  currentUser,
  currentHRManager,
  isAdmin
}) => {
  // IT Manager Verification Check
  const isITManager =
    currentUser.role === 'IT_MANAGER' ||
    currentUser.position.toLowerCase().includes('it manager') ||
    currentUser.position.toLowerCase().includes('it systems') ||
    currentUser.position.toLowerCase().includes('system administrator') ||
    currentUser.email === 'amanueldem17@gmail.com' ||
    currentUser.username === 'amanuel.demelash';

  // Active Sub-Tab in the IT Console
  const [activeConsoleTab, setActiveConsoleTab] = useState<
    | 'overview'
    | 'delegation'
    | 'reports'
    | 'cv_features'
    | 'benefits'
    | 'files_onboarding'
    | 'guidance'
    | 'security_continuity'
  >('overview');

  // State collections
  const [delegatedAdmins, setDelegatedAdmins] = useState<DelegatedAdministrator[]>(INITIAL_DELEGATED_ADMINISTRATORS);
  const [delegatedTrainingAdmins, setDelegatedTrainingAdmins] = useState<DelegatedTrainingAdmin[]>(INITIAL_DELEGATED_TRAINING_ADMINS);
  const [scheduledReports, setScheduledReports] = useState<ScheduledReportConfig[]>(INITIAL_SCHEDULED_REPORTS);
  const [cvTemplates, setCvTemplates] = useState<CVTemplateConfig[]>(INITIAL_CV_TEMPLATES);
  const [benefitsConfigs, setBenefitsConfigs] = useState<BenefitTypeConfig[]>(INITIAL_BENEFIT_CONFIGS);
  const [fileFolders, setFileFolders] = useState<DigitalFileStructureFolder[]>(INITIAL_DIGITAL_FILE_STRUCTURE);
  const [userAcknowledgments, setUserAcknowledgments] = useState<UserGuidanceAcknowledgment[]>(INITIAL_USER_ACKNOWLEDGMENTS);

  // Filter & Search states
  const [benefitCategoryFilter, setBenefitCategoryFilter] = useState<string>('ALL');
  const [reportFrequencyFilter, setReportFrequencyFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Operational Checklist State (12 Steps)
  const [operationalSteps, setOperationalSteps] = useState([
    {
      id: 1,
      title: 'Confirm HR-Approved Policies & Requirements',
      desc: 'Verify written approvals from Corporate HR on leave rules, benefits eligibility, attendance thresholds, and reporting requirements.',
      completed: true,
      category: 'Coordination'
    },
    {
      id: 2,
      title: 'Define Role-Permission Matrix by Job Responsibility',
      desc: 'Map least-privilege matrix across CEO, Corporate HR, IT Manager, Dept Managers, Regional HR, and regular staff.',
      completed: true,
      category: 'RBAC'
    },
    {
      id: 3,
      title: 'Configure Training, GIG Libraries, CV & Benefits Modules',
      desc: 'Deploy document repositories, training syllabus, version-controlled CV templates, and 17+ statutory benefit plans.',
      completed: true,
      category: 'Configuration'
    },
    {
      id: 4,
      title: 'Create Standard Digital Employee File Structure',
      desc: 'Enforce 6 standard folder categories (KYC, Legal, Education/CV, Medical, Performance, Payroll) and strict naming rules.',
      completed: true,
      category: 'DMS'
    },
    {
      id: 5,
      title: 'Upload & Validate New Employee Info & Open Accounts',
      desc: 'Process approved new hires, validate mandatory dossiers, open first-time accounts with temporary credentials.',
      completed: true,
      category: 'Onboarding'
    },
    {
      id: 6,
      title: 'Delegate Training & Admin Rights with Written Approval',
      desc: 'Maintain administrator and training delegation registers with written approval refs and duration limits.',
      completed: true,
      category: 'Delegation'
    },
    {
      id: 7,
      title: 'Configure Scheduled Reports (Daily to Semi-Annual)',
      desc: 'Set up automated data extracts for responsible departments at Daily, Weekly, Monthly, Quarterly, and Semi-Annual intervals.',
      completed: true,
      category: 'Reporting'
    },
    {
      id: 8,
      title: 'Provide Role-Specific User Orientation on Do\'s and Don\'ts',
      desc: 'Present acceptable-use guidance cards upon initial sign-in and record signed digital acknowledgments.',
      completed: true,
      category: 'Compliance'
    },
    {
      id: 9,
      title: 'Conduct Testing, Backup Verification & Go-Live Checks',
      desc: 'Verify 2FA gateway, many login attempt lockouts, database snapshot replication, and failover redundancy.',
      completed: true,
      category: 'Security'
    },
    {
      id: 10,
      title: 'Monitor Access, Audit Logs, Reports & Incidents',
      desc: 'Track system availability (target >= 99.9%), monitor unauthorized access attempts, and audit ledger integrity.',
      completed: true,
      category: 'Monitoring'
    },
    {
      id: 11,
      title: 'Review Admin Rights, User Access & Templates Periodically',
      desc: 'Perform bi-weekly access reviews, revoke expired delegations, and update CV templates with Corporate HR endorsement.',
      completed: true,
      category: 'Audit'
    },
    {
      id: 12,
      title: 'Document All System Changes in Technical Changelog',
      desc: 'Coordinate with HR and affected departments on system releases, policy adjustments, and schema updates.',
      completed: true,
      category: 'Change Control'
    }
  ]);

  // Modals state
  const [addAdminModalOpen, setAddAdminModalOpen] = useState(false);
  const [addTrainingAdminModalOpen, setAddTrainingAdminModalOpen] = useState(false);
  const [addScheduledReportModalOpen, setAddScheduledReportModalOpen] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  // Form states for new delegated administrator
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminEmpId, setNewAdminEmpId] = useState('');
  const [newAdminDept, setNewAdminDept] = useState('');
  const [newAdminScope, setNewAdminScope] = useState('');
  const [newAdminApprovalRef, setNewAdminApprovalRef] = useState('');
  const [newAdminApprovedBy, setNewAdminApprovedBy] = useState('Getasew Ayalew (CEO) & Corporate HR');
  const [newAdminExpiryDate, setNewAdminExpiryDate] = useState('2026-12-31');
  const [newAdminPermissions, setNewAdminPermissions] = useState('Biometric Terminal Sync, Read-Only Audit Ledger');

  // Form states for new training admin
  const [newTrnName, setNewTrnName] = useState('');
  const [newTrnEmpId, setNewTrnEmpId] = useState('');
  const [newTrnDept, setNewTrnDept] = useState('');
  const [newTrnPrograms, setNewTrnPrograms] = useState('ISO Quality Standards, Safety SOP');
  const [newTrnApprovalRef, setNewTrnApprovalRef] = useState('TRN-AUTH-2026-');

  // Form states for new scheduled report
  const [newRepName, setNewRepName] = useState('');
  const [newRepDept, setNewRepDept] = useState('Corporate Human Resources');
  const [newRepFreq, setNewRepFreq] = useState<ScheduledReportConfig['frequency']>('Monthly');
  const [newRepDistList, setNewRepDistList] = useState('hr.corporate@getasewinvestment.com, amanueldem17@gmail.com');
  const [newRepFormat, setNewRepFormat] = useState<'PDF' | 'XLSX' | 'CSV'>('PDF');

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 4000);
  };

  // Toggle Operational Step
  const handleToggleStep = (stepId: number) => {
    setOperationalSteps((prev) =>
      prev.map((step) =>
        step.id === stepId ? { ...step, completed: !step.completed } : step
      )
    );
    showToast('Operational step status updated.');
  };

  // Add Delegated Admin
  const handleAddDelegatedAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdminName.trim() || !newAdminApprovalRef.trim()) {
      alert('Please provide the administrator name and valid written approval reference.');
      return;
    }
    const newAdmin: DelegatedAdministrator = {
      id: `ADMIN-DEL-${Date.now().toString().slice(-3)}`,
      name: newAdminName,
      employeeId: newAdminEmpId || 'GIG-EMP-AUTO',
      department: newAdminDept || 'Operations Hub',
      roleScope: newAdminScope || 'Restricted System Delegate',
      writtenApprovalRef: newAdminApprovalRef,
      approvedBy: newAdminApprovedBy,
      grantedDate: new Date().toISOString().slice(0, 10),
      expiryDate: newAdminExpiryDate,
      status: 'Active',
      permissions: newAdminPermissions.split(',').map((p) => p.trim())
    };
    setDelegatedAdmins([newAdmin, ...delegatedAdmins]);
    setAddAdminModalOpen(false);
    showToast(`Appointed delegated system administrator: ${newAdmin.name} (Approval: ${newAdmin.writtenApprovalRef})`);
  };

  // Revoke Delegated Admin
  const handleRevokeAdmin = (id: string) => {
    if (confirm('Are you sure you want to revoke this administrator\'s access rights?')) {
      setDelegatedAdmins((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: 'Revoked' } : a))
      );
      showToast('Delegated administrator access revoked.');
    }
  };

  // Add Delegated Training Admin
  const handleAddTrainingAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTrnName.trim()) return;
    const newTrn: DelegatedTrainingAdmin = {
      id: `TRN-DEL-${Date.now().toString().slice(-2)}`,
      name: newTrnName,
      employeeId: newTrnEmpId || 'GIG-TRN-AUTO',
      department: newTrnDept || 'Regional Operations',
      assignedPrograms: newTrnPrograms.split(',').map((p) => p.trim()),
      writtenApprovalRef: newTrnApprovalRef || 'TRN-AUTH-2026-999',
      grantedDate: new Date().toISOString().slice(0, 10),
      expiryDate: '2027-06-30',
      status: 'Active',
      trainingCertIssuingAuthorized: true
    };
    setDelegatedTrainingAdmins([newTrn, ...delegatedTrainingAdmins]);
    setAddTrainingAdminModalOpen(false);
    showToast(`Delegated training administration rights to: ${newTrn.name}`);
  };

  // Add Scheduled Report
  const handleAddScheduledReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRepName.trim()) return;
    const newReport: ScheduledReportConfig = {
      id: `SCHED-REP-${Date.now().toString().slice(-2)}`,
      reportName: newRepName,
      responsibleDepartment: newRepDept,
      frequency: newRepFreq,
      distributionList: newRepDistList.split(',').map((e) => e.trim()),
      format: newRepFormat,
      lastGenerated: 'Pending First Run',
      nextScheduled: '2026-10-21 08:00 EAT',
      accessRoleRestrictions: ['CEO', 'HR_ADMIN', 'IT_MANAGER'],
      ownerRole: 'IT Systems Automation',
      status: 'Active'
    };
    setScheduledReports([...scheduledReports, newReport]);
    setAddScheduledReportModalOpen(false);
    showToast(`Configured scheduled report: ${newReport.reportName} (${newReport.frequency})`);
  };

  const completedStepsCount = operationalSteps.filter((s) => s.completed).length;
  const progressPercent = Math.round((completedStepsCount / operationalSteps.length) * 100);

  return (
    <div className="space-y-6">
      {/* =========================================================================
          TOP EXECUTIVE BANNER: IT MANAGER MANDATE & ROLE BOUNDARY
          ========================================================================= */}
      <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-blue-900/60 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-400 text-slate-950 shadow-xs flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                <span>IT MANAGER COMMAND CONSOLE</span>
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-500/20 text-blue-200 border border-blue-400/30">
                System Architecture &amp; Administration
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                Uptime: 99.94% · Operational
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white flex items-center gap-2.5">
              <Server className="w-8 h-8 text-amber-400" />
              <span>IT Manager Operations &amp; System Governance</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              The IT Manager is responsible for the secure administration, configuration, support, and continuous improvement of the EIMS. Enforcing HR-approved policies, training administration, document libraries, CV formats, benefits support, role-based access, and scheduled reports.
            </p>
          </div>

          {/* Quick Metrics Badge */}
          <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 shrink-0">
            <div className="text-center px-2">
              <div className="text-xs font-mono text-slate-400 uppercase">Operational Steps</div>
              <div className="text-2xl font-black text-amber-400">{completedStepsCount} / {operationalSteps.length}</div>
              <div className="text-[10px] text-emerald-400 font-semibold">{progressPercent}% Completed</div>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="text-center px-2">
              <div className="text-xs font-mono text-slate-400 uppercase">Delegated Admins</div>
              <div className="text-2xl font-black text-white">{delegatedAdmins.filter(a => a.status === 'Active').length}</div>
              <div className="text-[10px] text-blue-300 font-semibold">Active in Register</div>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="text-center px-2">
              <div className="text-xs font-mono text-slate-400 uppercase">Scheduled Reports</div>
              <div className="text-2xl font-black text-emerald-400">{scheduledReports.length}</div>
              <div className="text-[10px] text-slate-300 font-semibold">Departments Active</div>
            </div>
          </div>
        </div>

        {/* Section 5: Role Boundary Callout Box */}
        <div className="mt-5 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong className="text-white">Role Boundary:</strong> The Corporate HR Manager owns HR policy, benefits eligibility, and employee policy decisions. The IT Manager owns system configuration, access control, security, reporting setup, documentation, training administration support, and technical enforcement of approved policies.
            </span>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-blue-900/60 border border-blue-400/40 text-[11px] font-mono text-blue-200 font-bold shrink-0">
            Authorized: Amanuel Demelash (IT Manager)
          </span>
        </div>
      </div>

      {feedbackToast && (
        <div className="p-3.5 bg-emerald-50 text-emerald-900 rounded-2xl text-xs flex items-center gap-2.5 border border-emerald-200 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{feedbackToast}</span>
        </div>
      )}

      {/* =========================================================================
          CONSOLE NAVIGATION TABS (ALL 8 CORE MANDATES)
          ========================================================================= */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-200 scrollbar-none text-xs font-bold">
        {[
          { id: 'overview', label: '1. Mandate & Operational Steps', icon: Sliders },
          { id: 'delegation', label: '2. Admin & Training Delegation', icon: Users, badge: `${delegatedAdmins.length + delegatedTrainingAdmins.length}` },
          { id: 'reports', label: '3. Scheduled Reports Engine', icon: Send, badge: `${scheduledReports.length}` },
          { id: 'cv_features', label: '4. CV Format & System Features', icon: FileCheck2 },
          { id: 'benefits', label: '5. Benefits Support (HR Coordinated)', icon: HeartHandshake, badge: `${benefitsConfigs.length}` },
          { id: 'files_onboarding', label: '6. Digital Files & Onboarding', icon: FolderTree },
          { id: 'guidance', label: '7. Role Guidance (Do\'s & Don\'ts)', icon: BadgeCheck },
          { id: 'security_continuity', label: '8. Security, RBAC & Continuity', icon: ShieldCheck }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeConsoleTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveConsoleTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition cursor-pointer ${
                isActive
                  ? 'bg-blue-900 text-white shadow-sm ring-2 ring-blue-900/20'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* =========================================================================
          TAB 1: OVERVIEW, MANDATE & 12 OPERATIONAL STEPS
          ========================================================================= */}
      {activeConsoleTab === 'overview' && (
        <div className="space-y-6">
          {/* Operational Progress Indicator */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-blue-700" />
                  <span>Section 4: Necessary Operational Steps Execution Checklist</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Standard operating procedures followed by the IT Manager to administer, configure, and secure the EIMS.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-blue-900">{completedStepsCount} of {operationalSteps.length} Steps Verified</span>
                  <div className="w-36 h-2 bg-slate-100 rounded-full overflow-hidden mt-1">
                    <div
                      className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Steps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
              {operationalSteps.map((step) => (
                <div
                  key={step.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    step.completed
                      ? 'bg-emerald-50/40 border-emerald-200 shadow-2xs'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-blue-900 text-white text-[11px] font-bold font-mono flex items-center justify-center shrink-0">
                        {step.id}
                      </span>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                        {step.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleStep(step.id)}
                      className={`text-xs px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                        step.completed
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{step.completed ? 'Completed' : 'Pending'}</span>
                    </button>
                  </div>

                  <h4 className="font-bold text-slate-900 text-xs mt-2.5 leading-snug">
                    {step.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mandate Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <Database className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">System Administration &amp; Continuity</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Administer the EIMS and maintain its availability (99.9%+), security, integrity, backup redundancy, and disaster recovery.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Access Control &amp; Least Privilege</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Define and enforce role-based access control based on job responsibility. Create, approve, suspend, and close accounts in line with approved requests.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Delegation &amp; Administrator Register</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Appoint additional system administrators and training administrators with written approval and maintain a strictly audited register.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: ADMINISTRATOR & TRAINING DELEGATION REGISTER (3A & 3C)
          ========================================================================= */}
      {activeConsoleTab === 'delegation' && (
        <div className="space-y-6">
          {/* Header Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200">
            <div>
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-700" />
                <span>System Administrator &amp; Training Delegation Registers</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Maintain formal registers for delegated system administrators and training administrators with written approvals and time limits.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setAddAdminModalOpen(true)}
                className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Appoint Delegated SysAdmin</span>
              </button>

              <button
                type="button"
                onClick={() => setAddTrainingAdminModalOpen(true)}
                className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Delegate Training Rights</span>
              </button>
            </div>
          </div>

          {/* Sub-Section 1: System Administrator Register */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  <span>Official System Administrator Register (Approved Roles)</span>
                </h4>
                <p className="text-xs text-slate-500">
                  Add other system administrators only with written approval and a defined role matrix.
                </p>
              </div>
              <span className="text-xs font-mono font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-lg">
                {delegatedAdmins.length} Recorded Entries
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px] font-mono">
                    <th className="p-3">Delegate Name &amp; ID</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Role Scope</th>
                    <th className="p-3">Written Approval Ref</th>
                    <th className="p-3">Approved By</th>
                    <th className="p-3">Duration / Expiry</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {delegatedAdmins.map((admin) => (
                    <tr key={admin.id} className="hover:bg-slate-50/80">
                      <td className="p-3">
                        <div className="font-bold text-slate-900">{admin.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{admin.employeeId}</div>
                      </td>
                      <td className="p-3 text-slate-600">{admin.department}</td>
                      <td className="p-3">
                        <span className="font-semibold text-blue-900">{admin.roleScope}</span>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {admin.permissions.join(' · ')}
                        </div>
                      </td>
                      <td className="p-3 font-mono font-bold text-amber-800">
                        {admin.writtenApprovalRef}
                      </td>
                      <td className="p-3 text-slate-600">{admin.approvedBy}</td>
                      <td className="p-3 font-mono text-[11px]">
                        <div>Granted: {admin.grantedDate}</div>
                        <div className="text-slate-400">Expires: {admin.expiryDate}</div>
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            admin.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {admin.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        {admin.status === 'Active' ? (
                          <button
                            type="button"
                            onClick={() => handleRevokeAdmin(admin.id)}
                            className="px-2.5 py-1 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 rounded-lg font-bold text-[11px] cursor-pointer"
                          >
                            Revoke Rights
                          </button>
                        ) : (
                          <span className="text-slate-400 text-[11px] italic">Revoked</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sub-Section 2: Training Administrator Delegation Register (3A) */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-emerald-600" />
                  <span>Delegated Training Administrators Register (Section 3A)</span>
                </h4>
                <p className="text-xs text-slate-500">
                  Delegate training administration rights to authorized trainers or department representatives.
                </p>
              </div>
              <span className="text-xs font-mono font-bold bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-lg">
                {delegatedTrainingAdmins.length} Trainers Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {delegatedTrainingAdmins.map((trn) => (
                <div key={trn.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-bold text-slate-900 text-sm">{trn.name}</h5>
                      <span className="text-[10px] text-slate-500 font-mono">{trn.employeeId} · {trn.department}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {trn.status}
                    </span>
                  </div>

                  <div className="text-xs pt-1">
                    <span className="text-slate-400 text-[10px] block uppercase font-mono">Assigned Training Syllabus:</span>
                    <ul className="list-disc list-inside text-slate-700 text-xs space-y-0.5 mt-0.5">
                      {trn.assignedPrograms.map((prog, idx) => (
                        <li key={idx} className="truncate">{prog}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span>Approval: <strong className="text-slate-800">{trn.writtenApprovalRef}</strong></span>
                    <span>Valid until: {trn.expiryDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: SCHEDULED REPORTS ENGINE FOR RESPONSIBLE DEPARTMENTS (3D)
          ========================================================================= */}
      {activeConsoleTab === 'reports' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Send className="w-5 h-5 text-blue-700" />
                  <span>Reporting Access &amp; Scheduled Distribution Engine (Section 3D)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure report access for responsible departments: Daily operational, Weekly, Monthly, Quarterly, and Semi-Annual intervals.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAddScheduledReportModalOpen(true)}
                className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Configure Scheduled Report</span>
              </button>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-500 font-bold mr-1">Filter Frequency:</span>
              {['ALL', 'Daily Operational', 'Weekly', 'Monthly', 'Quarterly', 'Semi-Annual'].map((freq) => (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setReportFrequencyFilter(freq)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer ${
                    reportFrequencyFilter === freq
                      ? 'bg-blue-900 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>

            {/* Reports List */}
            <div className="space-y-3 pt-2">
              {scheduledReports
                .filter((r) => reportFrequencyFilter === 'ALL' || r.frequency === reportFrequencyFilter)
                .map((report) => (
                  <div
                    key={report.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-blue-300 transition-all shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-blue-100 text-blue-900">
                          {report.frequency}
                        </span>
                        <span className="px-2 py-0.5 rounded font-mono text-[10px] font-bold bg-amber-100 text-amber-900">
                          {report.format} Format
                        </span>
                        <span className="text-xs font-bold text-slate-500 font-mono">
                          ID: {report.id}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-sm">{report.reportName}</h4>
                      <p className="text-slate-600 text-xs">
                        Responsible Dept: <strong className="text-slate-800">{report.responsibleDepartment}</strong> · Owner: {report.ownerRole}
                      </p>
                      <div className="text-[11px] text-slate-500 font-mono">
                        Distribution: {report.distributionList.join(', ')}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
                      <div className="text-right text-[11px] font-mono text-slate-500">
                        <div>Last Run: {report.lastGenerated}</div>
                        <div className="text-blue-700 font-semibold">Next: {report.nextScheduled}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() => showToast(`Executing automated run for: ${report.reportName}`)}
                        className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Run Now</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => showToast(`Report ${report.reportName} exported to ${report.format}`)}
                        className="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 4: CV FORMAT AND SYSTEM FEATURES (3E)
          ========================================================================= */}
      {activeConsoleTab === 'cv_features' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-blue-700" />
                <span>CV Format &amp; Approved System Features Controls (Section 3E)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Edit and maintain version-controlled CV templates, required fields, and toggle approved system features.
              </p>
            </div>

            {/* CV Templates List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {cvTemplates.map((tmpl) => (
                <div key={tmpl.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                        {tmpl.version}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm mt-1">{tmpl.templateName}</h4>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {tmpl.approvalStatus}
                    </span>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed">{tmpl.description}</p>

                  <div>
                    <span className="text-slate-400 text-[10px] uppercase font-mono font-bold block mb-1">
                      Required Fields ({tmpl.requiredFields.length}):
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {tmpl.requiredFields.map((field, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px] text-slate-700">
                          {field}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Active Features Toggles */}
                  <div className="pt-2 border-t border-slate-200/80">
                    <span className="text-slate-400 text-[10px] uppercase font-mono font-bold block mb-1.5">
                      Approved System Features:
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 text-[11px]">
                      <div className="flex items-center gap-1.5 text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Validation Rules Active</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Upload Controls Enforced</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Search &amp; Filter Indexed</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approval Workflows Active</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Audit Trails Logged</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Import/Export PDF &amp; CSV</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500 font-mono flex items-center justify-between">
                    <span>Approved By: <strong>{tmpl.approvedBy}</strong></span>
                    <span>Modified: {tmpl.lastModified}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 5: BENEFITS SUPPORT (HR-COORDINATED) (SECTION 3F)
          ========================================================================= */}
      {activeConsoleTab === 'benefits' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <HeartHandshake className="w-5 h-5 text-rose-600" />
                  <span>Benefits Module Technical Configuration &amp; Protection (Section 3F)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure benefit types in coordination with the Corporate HR Manager: Statutory, Health, Pension, Leaves, Overtime, Allowances, Bonuses, Transport, Housing, Loans, and Education.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-rose-50 text-rose-900 border border-rose-200">
                  {benefitsConfigs.length} Configured Benefit Plans
                </span>
              </div>
            </div>

            {/* Filter by Category */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-slate-500 font-bold mr-1">Category:</span>
              {['ALL', 'Statutory Benefits', 'Health Insurance', 'Pension / Retirement', 'Leave & Time-Off', 'Transport & Meals', 'Housing & Living', 'Performance Bonuses', 'Employee Assistance'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setBenefitCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer text-xs ${
                    benefitCategoryFilter === cat
                      ? 'bg-rose-700 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Benefits Table */}
            <div className="overflow-x-auto pt-2">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px] font-mono">
                    <th className="p-3">Plan Name &amp; Code</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Eligibility Criteria</th>
                    <th className="p-3">Approval Workflow</th>
                    <th className="p-3">Enrolled Staff</th>
                    <th className="p-3">Monthly Budget</th>
                    <th className="p-3">Corporate HR Endorsement</th>
                    <th className="p-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {benefitsConfigs
                    .filter((b) => benefitCategoryFilter === 'ALL' || b.category.includes(benefitCategoryFilter))
                    .map((ben) => (
                      <tr key={ben.id} className="hover:bg-slate-50/80">
                        <td className="p-3">
                          <span className="font-bold text-slate-900 block">{ben.name}</span>
                          <span className="text-[10px] font-mono font-bold text-blue-700">{ben.code}</span>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-800">
                            {ben.category}
                          </span>
                        </td>
                        <td className="p-3 max-w-xs text-slate-600 leading-snug">{ben.eligibilityCriteria}</td>
                        <td className="p-3 max-w-xs text-slate-600 text-[11px] leading-snug">{ben.approvalWorkflow}</td>
                        <td className="p-3 font-mono font-bold text-slate-900">{ben.enrolledStaffCount} staff</td>
                        <td className="p-3 font-mono font-semibold text-emerald-800">
                          {ben.monthlyBudgetETB > 0 ? `${ben.monthlyBudgetETB.toLocaleString()} ETB` : 'Statutory Accrual'}
                        </td>
                        <td className="p-3 text-[11px] text-slate-500">
                          <div>{ben.approvedByCorporateHR}</div>
                          <div className="font-mono text-[10px]">Audited: {ben.lastAudited}</div>
                        </td>
                        <td className="p-3 text-right">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            {ben.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 6: DIGITAL EMPLOYEE FILES & ONBOARDING GATEWAY (SECTION 3G)
          ========================================================================= */}
      {activeConsoleTab === 'files_onboarding' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-5">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FolderTree className="w-5 h-5 text-blue-700" />
                <span>Standard Digital Employee Files &amp; Naming Conventions (Section 3G)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Organize first-time new employee files and documents in a standard digital structure before opening accounts.
              </p>
            </div>

            {/* Folder Structure Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {fileFolders.map((folder) => (
                <div key={folder.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-blue-800 text-[10px] bg-blue-100 px-2 py-0.5 rounded">
                      {folder.code}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        folder.securityLevel === 'Confidential'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {folder.securityLevel}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 text-sm font-mono truncate">{folder.folderName}</h4>
                    <p className="text-slate-600 text-xs mt-1 leading-relaxed">{folder.description}</p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[11px] font-mono text-slate-700">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Standard Naming Rule:</span>
                    <span className="text-blue-900 font-semibold break-all">{folder.namingRule}</span>
                  </div>

                  <div className="pt-1">
                    <span className="text-slate-400 text-[10px] uppercase font-bold font-mono block mb-1">
                      Mandatory Inclusions:
                    </span>
                    <ul className="list-disc list-inside text-slate-600 text-[11px] space-y-0.5">
                      {folder.requiredDocuments.map((doc, idx) => (
                        <li key={idx} className="truncate">{doc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 7: ROLE GUIDANCE (DO'S AND DON'TS) & ACKNOWLEDGMENTS (3H)
          ========================================================================= */}
      {activeConsoleTab === 'guidance' && (
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BadgeCheck className="w-5 h-5 text-blue-700" />
                <span>Role-Specific User Guidance ("Do's &amp; Don'ts") (Section 3H)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                After account activation, provide role-specific guidance based on job responsibility and ensure users acknowledge confidentiality and acceptable-use rules.
              </p>
            </div>

            {/* Do's and Don'ts Cards by Role */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {INITIAL_ROLE_GUIDANCE_RULES.map((rule) => (
                <div key={rule.roleType} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-4 text-xs shadow-2xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{rule.roleTitle}</h4>
                      <span className="text-[10px] text-slate-500">{rule.targetAudience}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-100 text-blue-900">
                      {rule.roleType}
                    </span>
                  </div>

                  {/* Do's Column */}
                  <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/80 space-y-1.5">
                    <span className="text-emerald-950 font-bold flex items-center gap-1.5 text-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>DO'S (Required Operational Conduct):</span>
                    </span>
                    <ul className="space-y-1 text-emerald-900/90 text-[11px] list-disc list-inside">
                      {rule.dos.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Don'ts Column */}
                  <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-200/80 space-y-1.5">
                    <span className="text-rose-950 font-bold flex items-center gap-1.5 text-xs">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      <span>DON'TS (Strictly Prohibited Actions):</span>
                    </span>
                    <ul className="space-y-1 text-rose-900/90 text-[11px] list-disc list-inside">
                      {rule.donts.map((item, idx) => (
                        <li key={idx} className="leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User Acknowledgment Compliance Register */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-600" />
                  <span>Confidentiality &amp; Acceptable-Use Acknowledgment Register</span>
                </h4>
                <p className="text-xs text-slate-500">
                  Verification ledger confirming that activated users reviewed and signed the security guidance.
                </p>
              </div>
              <span className="text-xs font-mono font-bold bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-lg">
                Audited &amp; Synchronized
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px] font-mono">
                    <th className="p-3">Employee Name</th>
                    <th className="p-3">ID &amp; Role</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Signed Date</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Compliance Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {userAcknowledgments.map((ack) => (
                    <tr key={ack.id} className="hover:bg-slate-50/80">
                      <td className="p-3 font-bold text-slate-900">{ack.employeeName}</td>
                      <td className="p-3">
                        <span className="font-mono text-slate-600 block">{ack.employeeId}</span>
                        <span className="text-[10px] text-slate-400">{ack.role}</span>
                      </td>
                      <td className="p-3 text-slate-600">{ack.department}</td>
                      <td className="p-3 font-mono text-[11px] text-slate-500">{ack.acknowledgedDate}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            ack.status === 'Acknowledged'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {ack.status}
                        </span>
                      </td>
                      <td className="p-3 text-right font-mono font-bold text-slate-900">
                        {ack.complianceScore}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 8: SECURITY, RBAC & CONTINUITY (SECTION 3I)
          ========================================================================= */}
      {activeConsoleTab === 'security_continuity' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Disaster Recovery & Backup Simulation Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Database className="w-4 h-4 text-blue-700" />
                  <span>Automated Backup &amp; Disaster Recovery Desk</span>
                </h4>
                <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded">
                  Daily 02:00 EAT
                </span>
              </div>

              <div className="space-y-2">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-slate-800 font-bold flex items-center justify-between">
                    <span>Primary Storage: Encrypted Relational Database</span>
                    <span className="text-emerald-700 font-mono font-semibold">Healthy</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Location: Addis Ababa Corporate On-Premises &amp; Cloud Hybrid Mirror
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-slate-800 font-bold flex items-center justify-between">
                    <span>Secondary Backup: Off-Site Archive (Bahir Dar Server Node)</span>
                    <span className="text-emerald-700 font-mono font-semibold">Synchronized</span>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    RPO: 1 Hour · RTO: 15 Minutes Failover
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => showToast('Disaster Recovery Failover Simulation Succeeded: RTO verified at 12 minutes.')}
                  className="w-full py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold cursor-pointer transition shadow-xs flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Verify Backup Snapshot &amp; Run Test Restore</span>
                </button>
              </div>
            </div>

            {/* Least Privilege & Personal Data Isolation Card */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  <span>Constitutional Access Boundaries &amp; Data Isolation</span>
                </h4>
                <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                  Enforced
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2 text-amber-950">
                <div className="font-bold flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-amber-700" />
                  <span>Personal Data Privacy Isolation Rule:</span>
                </div>
                <p className="text-[11px] text-amber-900 leading-relaxed">
                  <strong>Nobody can edit someone's personal information except the account owner of the personal user</strong>. Neither Corporate HR, Regional HR, Department Managers, nor IT Manager can alter an employee's private demographic details (Mother's name, DOB, personal telephone, bank numbers).
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2 text-blue-950">
                <div className="font-bold flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-blue-700" />
                  <span>System Adjusting Exclusivity:</span>
                </div>
                <p className="text-[11px] text-blue-900 leading-relaxed">
                  <strong>Only all access to adjusting the system is given to IT manager</strong>. System configuration, biometric policies, shift definitions, and reporting engines are securely centralized under the IT Manager.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: APPOINT DELEGATED SYSTEM ADMINISTRATOR
          ========================================================================= */}
      {addAdminModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-700" />
                <span>Appoint Delegated System Administrator</span>
              </h3>
              <button
                type="button"
                onClick={() => setAddAdminModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddDelegatedAdmin} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Administrator Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Eng. Daniel Moges"
                  value={newAdminName}
                  onChange={(e) => setNewAdminName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Employee ID</label>
                  <input
                    type="text"
                    placeholder="GIG-EMP-xxxx"
                    value={newAdminEmpId}
                    onChange={(e) => setNewAdminEmpId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Department</label>
                  <input
                    type="text"
                    placeholder="Regional Hub / Operations"
                    value={newAdminDept}
                    onChange={(e) => setNewAdminDept(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Role Scope / Delegation Purpose</label>
                <input
                  type="text"
                  placeholder="e.g. Regional Biometric Terminal Administrator"
                  value={newAdminScope}
                  onChange={(e) => setNewAdminScope(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Written Approval Reference *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. APPR-CEO-2026-104"
                    value={newAdminApprovalRef}
                    onChange={(e) => setNewAdminApprovalRef(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono font-bold text-amber-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Approved By</label>
                  <input
                    type="text"
                    value={newAdminApprovedBy}
                    onChange={(e) => setNewAdminApprovedBy(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Expiry Date / Time Limit *</label>
                  <input
                    type="date"
                    required
                    value={newAdminExpiryDate}
                    onChange={(e) => setNewAdminExpiryDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Permitted Actions</label>
                  <input
                    type="text"
                    value={newAdminPermissions}
                    onChange={(e) => setNewAdminPermissions(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-[11px]"
                  />
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900">
                <strong>Mandate Policy:</strong> Delegated administrators must operate under least privilege. Delegation must have written approval and an expiry date.
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddAdminModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold cursor-pointer shadow-xs"
                >
                  Appoint &amp; Record in Register
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: DELEGATE TRAINING RIGHTS
          ========================================================================= */}
      {addTrainingAdminModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-emerald-700" />
                <span>Delegate Training Administration Rights</span>
              </h3>
              <button
                type="button"
                onClick={() => setAddTrainingAdminModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddTrainingAdmin} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Trainer / Rep Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kassahun Bekele"
                  value={newTrnName}
                  onChange={(e) => setNewTrnName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Employee ID</label>
                  <input
                    type="text"
                    placeholder="GIG-EMP-xxxx"
                    value={newTrnEmpId}
                    onChange={(e) => setNewTrnEmpId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Department</label>
                  <input
                    type="text"
                    placeholder="Operations / Fleet"
                    value={newTrnDept}
                    onChange={(e) => setNewTrnDept(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Assigned Training Syllabus (comma separated)</label>
                <input
                  type="text"
                  value={newTrnPrograms}
                  onChange={(e) => setNewTrnPrograms(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Written Approval Reference *</label>
                <input
                  type="text"
                  required
                  value={newTrnApprovalRef}
                  onChange={(e) => setNewTrnApprovalRef(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddTrainingAdminModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold cursor-pointer shadow-xs"
                >
                  Delegate Rights
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: CONFIGURE SCHEDULED REPORT
          ========================================================================= */}
      {addScheduledReportModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Send className="w-5 h-5 text-blue-700" />
                <span>Configure Scheduled Department Report</span>
              </h3>
              <button
                type="button"
                onClick={() => setAddScheduledReportModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddScheduledReport} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Report Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Weekly Fleet Telematics & Fuel Report"
                  value={newRepName}
                  onChange={(e) => setNewRepName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Responsible Department</label>
                  <input
                    type="text"
                    value={newRepDept}
                    onChange={(e) => setNewRepDept(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Distribution Frequency *</label>
                  <select
                    value={newRepFreq}
                    onChange={(e) => setNewRepFreq(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-semibold"
                  >
                    <option value="Daily Operational">Daily Operational</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="Semi-Annual">Semi-Annual / Biannual</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Format</label>
                  <select
                    value={newRepFormat}
                    onChange={(e) => setNewRepFormat(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  >
                    <option value="PDF">PDF Document</option>
                    <option value="XLSX">Excel Spreadsheet (XLSX)</option>
                    <option value="CSV">Comma-Separated (CSV)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Recipients (Email list)</label>
                  <input
                    type="text"
                    value={newRepDistList}
                    onChange={(e) => setNewRepDistList(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-[11px]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddScheduledReportModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold cursor-pointer shadow-xs"
                >
                  Save &amp; Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
