import React, { useState } from 'react';
import {
  ShieldAlert,
  Lock,
  UserCheck,
  X
} from 'lucide-react';
import {
  UserProfile,
  JobTask,
  LeaveRequest,
  WorkReport,
  NotificationAlert,
  HRManagerProfile,
  RegionalStaffRecord,
  StaffTransferRecord,
  DisciplinaryCaseRecord,
  RegionalRecruitmentVacancy,
  EmploymentContractRecord,
  SecuritySettings,
  EditPermissionGrant,
  SecurityAuditEntry,
  EmployeeDigitalCertificate,
  AssignedAsset,
  TrainingCourse,
  TrainingRequestRecord,
  LoanApplicationRecord,
  GIGSavingApplication,
  FeedbackGrievance,
  CompanyNewsItem,
  EmployeeClearanceCase
} from './types';
import {
  DEMO_USERS,
  HR_MANAGERS,
  REGIONAL_STAFF_DATABASE,
  INITIAL_STAFF_TRANSFERS,
  INITIAL_DISCIPLINARY_CASES,
  INITIAL_REGIONAL_VACANCIES,
  INITIAL_LEAVE_REQUESTS,
  INITIAL_TASKS,
  INITIAL_REPORTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_EMPLOYMENT_CONTRACTS,
  DEFAULT_SECURITY_SETTINGS,
  INITIAL_EDIT_PERMISSIONS,
  INITIAL_SECURITY_AUDIT_LOGS,
  ORGANIZATION_HIERARCHY_TREE,
  INITIAL_EMPLOYEE_CERTIFICATES,
  INITIAL_ASSIGNED_ASSETS,
  TRAINING_COURSES,
  INITIAL_TRAINING_REQUESTS,
  INITIAL_LOAN_APPLICATIONS,
  INITIAL_GIG_SAVING_APPLICATIONS,
  INITIAL_GRIEVANCES,
  INITIAL_COMPANY_NEWS,
  INITIAL_EMPLOYEE_CLEARANCES
} from './data/mockData';

// Common EIMS Navigation & Frame Components
import { EIMSHeader } from './components/eims/EIMSHeader';
import { EIMSSidebar } from './components/eims/EIMSSidebar';
import { UserProfilesSecurityView } from './components/eims/UserProfilesSecurityView';
import { LoginModal } from './components/auth/LoginModal';
import { AuthPopupPage } from './components/auth/AuthPopupPage';

// HR Operations Components
import { HRExecutiveDashboardView } from './components/eims/HRExecutiveDashboardView';
import { HRStaffDirectoryView } from './components/eims/HRStaffDirectoryView';
import { HRMultiTierLeaveView } from './components/eims/HRMultiTierLeaveView';
import { HRStaffTransfersView } from './components/eims/HRStaffTransfersView';
import { HRContractsLifecycleView } from './components/eims/HRContractsLifecycleView';
import { HRDisciplinaryGrievanceView } from './components/eims/HRDisciplinaryGrievanceView';
import { HRRecruitmentPipelineView } from './components/eims/HRRecruitmentPipelineView';

// Employee Operations & Self-Service Components
import { EIMSDashboardView } from './components/eims/EIMSDashboardView';
import { ProfileView } from './components/eims/ProfileView';
import { ContractView } from './components/eims/ContractView';
import { TasksSchedulerView } from './components/eims/TasksSchedulerView';
import { PermissionsLeaveView } from './components/eims/PermissionsLeaveView';
import { KPIScoreView } from './components/eims/KPIScoreView';
import { ReportSubmissionView } from './components/eims/ReportSubmissionView';
import { RulesRegulationView } from './components/eims/RulesRegulationView';
import { BenefitsView } from './components/eims/BenefitsView';

// Shared EIMS Views
import { AttendanceView } from './components/eims/AttendanceView';
import { PayslipsView } from './components/eims/PayslipsView';
import { GIGLibraryView } from './components/eims/GIGLibraryView';
import { NotificationCenter } from './components/eims/NotificationCenter';
import { SettingsView } from './components/eims/SettingsView';
import { PerformanceManagementView } from './components/eims/PerformanceManagementView';
import { DocumentManagementView } from './components/eims/DocumentManagementView';
import { ITManagerConsoleView } from './components/eims/ITManagerConsoleView';
import { EmployeeCertificatesView } from './components/eims/EmployeeCertificatesView';
import { AssetsDirectoryView } from './components/eims/AssetsDirectoryView';
import { TrainingView } from './components/eims/TrainingView';
import { CompanyNewsView } from './components/eims/CompanyNewsView';
import { EmployeeClearanceView } from './components/eims/EmployeeClearanceView';
import { FinancialServicesView } from './components/eims/FinancialServicesView';
import { CommentsComplaintsView } from './components/eims/CommentsComplaintsView';

export default function App() {
  // Dual-Perspective Mode: Supports both HR Managers and Employees
  // "THE OBJECTIVE OF THIS EMPLOYMENT INFORMATION MANAGEMENT SYSTEM IS TO HELP BOTH HR MANAGERS AND EMPLOYEES AS A RESULT DRIVE FANTASTIC OVER ALL WORK OUTCOME"
  const [workspaceMode, setWorkspaceMode] = useState<'HR_MANAGER' | 'EMPLOYEE'>('HR_MANAGER');

  // Navigation tab state
  const [eimsTab, setEimsTab] = useState<string>('hr-contracts');

  // Active HR Manager Persona: defaults to Corporate HR Head (Ato Dawit Bekele)
  const [currentHRKey, setCurrentHRKey] = useState<string>('corporate_hq');
  const currentHRManager: HRManagerProfile = HR_MANAGERS[currentHRKey] || HR_MANAGERS.corporate_hq;

  // Active Employee Persona: defaults to Amanuel Demelash
  const [currentUserKey, setCurrentUserKey] = useState<string>('employee');
  const [currentUser, setCurrentUser] = useState<UserProfile>(DEMO_USERS.employee);

  // Regional Scope Filter: 'ALL' or specific region/branch
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>('ALL');

  // Global Parameters & Search
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Enterprise Data Repositories
  const [staffDatabase, setStaffDatabase] = useState<RegionalStaffRecord[]>(REGIONAL_STAFF_DATABASE);
  const [contracts, setContracts] = useState<EmploymentContractRecord[]>(INITIAL_EMPLOYMENT_CONTRACTS);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>(INITIAL_LEAVE_REQUESTS);
  const [transfers, setTransfers] = useState<StaffTransferRecord[]>(INITIAL_STAFF_TRANSFERS);
  const [disciplinaryCases, setDisciplinaryCases] = useState<DisciplinaryCaseRecord[]>(INITIAL_DISCIPLINARY_CASES);
  const [vacancies, setVacancies] = useState<RegionalRecruitmentVacancy[]>(INITIAL_REGIONAL_VACANCIES);
  const [notifications, setNotifications] = useState<NotificationAlert[]>(INITIAL_NOTIFICATIONS);
  const [tasks, setTasks] = useState<JobTask[]>(INITIAL_TASKS);
  const [reports, setReports] = useState<WorkReport[]>(INITIAL_REPORTS);

  // Security Configuration & State
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(DEFAULT_SECURITY_SETTINGS);
  const [editPermissions, setEditPermissions] = useState<EditPermissionGrant[]>(INITIAL_EDIT_PERMISSIONS);
  const [auditLogs, setAuditLogs] = useState<SecurityAuditEntry[]>(INITIAL_SECURITY_AUDIT_LOGS);
  
  // Dynamic Users created during session (e.g. by IT Department / HR Admin)
  const [dynamicUsers, setDynamicUsers] = useState<UserProfile[]>([]);

  // Employee Digital Certificates & Conferred Honors
  const [employeeCertificates, setEmployeeCertificates] = useState<EmployeeDigitalCertificate[]>(INITIAL_EMPLOYEE_CERTIFICATES);

  // Assigned Company Assets & Equipment Inventory
  const [assignedAssets, setAssignedAssets] = useState<AssignedAsset[]>(INITIAL_ASSIGNED_ASSETS);

  // Training & Capacity Building Academy Modules
  const [trainingCourses, setTrainingCourses] = useState<TrainingCourse[]>(TRAINING_COURSES);

  // Company News & Employee Information Repository
  // Mandate: "insert about news is only by IT manager but after published make visibel to all emplsoyes"
  const [companyNews, setCompanyNews] = useState<CompanyNewsItem[]>(INITIAL_COMPANY_NEWS);

  // Fair & Documented Employee Clearance & Exit Reconciliation Cases
  const [clearances, setClearances] = useState<EmployeeClearanceCase[]>(INITIAL_EMPLOYEE_CLEARANCES);

  // Lifted Employee Submission Streams for Unified HR Visibility
  const [loanApplications, setLoanApplications] = useState<LoanApplicationRecord[]>(INITIAL_LOAN_APPLICATIONS);
  const [savingApplications, setSavingApplications] = useState<GIGSavingApplication[]>(INITIAL_GIG_SAVING_APPLICATIONS);
  const [trainingRequests, setTrainingRequests] = useState<TrainingRequestRecord[]>(INITIAL_TRAINING_REQUESTS);
  const [feedbacks, setFeedbacks] = useState<FeedbackGrievance[]>(INITIAL_GRIEVANCES);

  const handleAwardCertificate = (cert: EmployeeDigitalCertificate) => {
    setEmployeeCertificates((prev) => [cert, ...prev]);
  };

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [employeeAccessShieldOpen, setEmployeeAccessShieldOpen] = useState<boolean>(false);

  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [failedAttempts, setFailedAttempts] = useState<number>(0);

  // Compute unread alert count for the active perspective
  const userUnreadAlertsCount = notifications.filter((alert) => {
    if (workspaceMode === 'HR_MANAGER') {
      if (alert.targetUserId && alert.targetUserId !== currentHRManager.id) return false;
      if (alert.targetRole && !alert.targetRole.includes(currentHRManager.role)) return false;
    } else {
      if (alert.targetUserId && alert.targetUserId !== currentUser.id) return false;
      if (alert.targetRole && !alert.targetRole.includes(currentUser.role)) return false;
    }
    return !alert.read;
  }).length;

  // Compute pending approvals requiring active HR manager action
  const pendingApprovalsCount =
    currentHRManager.deskScope === 'CORPORATE'
      ? leaveRequests.filter((r) => r.status === 'Pending HR').length +
        transfers.filter((t) => t.status === 'Pending Corporate Approval').length
      : leaveRequests.filter((r) => r.status === 'Pending Manager').length +
        transfers.filter((t) => t.status === 'Pending Regional Endorsement').length;

  const handleSwitchHRManager = (hrKey: string) => {
    setCurrentHRKey(hrKey);
    const newMgr = HR_MANAGERS[hrKey];
    if (newMgr && newMgr.deskScope === 'REGIONAL') {
      setSelectedRegionFilter(newMgr.regionAssigned.split(' ')[0]);
    } else {
      setSelectedRegionFilter('ALL');
    }
  };

  const handleTogglePerspective = (mode: 'HR_MANAGER' | 'EMPLOYEE') => {
    // Role-based access control based on the hierarchy of your given responsibility and position:
    // "Login you only see your own employee information management system not others information system because security but managers can access other employee information for those who work under there position but security also restrict them from editing other employees information unless it is permitted"
    // "Note nobody can access other person employee’s information except permitted unless access is given according to the necessity that also only work for managerial position employees that also limited to those who works under him"
    if (mode === 'HR_MANAGER' && currentUser.role === 'EMPLOYEE' && workspaceMode === 'EMPLOYEE') {
      setEmployeeAccessShieldOpen(true);
      return;
    }

    const sharedTabs = new Set([
      'notifications',
      'user-profiles',
      'clearance',
      'financial-services',
      'financial-loans',
      'financial-savings',
      'reports',
      'grievance',
      'news',
      'training',
      'certificates',
      'assets',
      'kpi',
      'it-console',
      'benefits',
      'rules',
      'settings',
    ]);

    setWorkspaceMode(mode);
    if (mode === 'HR_MANAGER') {
      if (!eimsTab.startsWith('hr-') && !sharedTabs.has(eimsTab)) {
        setEimsTab('hr-contracts');
      }
    } else {
      if (eimsTab.startsWith('hr-')) {
        setEimsTab('contract');
      }
    }
  };

  const handleUpdateUserProfile = (updated: Partial<UserProfile>) => {
    setCurrentUser((prev) => ({ ...prev, ...updated }));
  };

  const handleLoginSuccess = (user: UserProfile, isManagerDesk: boolean) => {
    setIsAuthenticated(true);
    setLoginModalOpen(false);
    setFailedAttempts(0);

    if (isManagerDesk) {
      setWorkspaceMode('HR_MANAGER');
      if (user.role === 'HR_ADMIN') {
        setCurrentHRKey('corporate_hq');
      } else {
        setCurrentHRKey('regional_hawassa');
      }
      setEimsTab('hr-staff');
    } else {
      setWorkspaceMode('EMPLOYEE');
      setCurrentUser(user);
      setEimsTab('profile');
    }

    setAuditLogs((prev) => [
      {
        id: `SEC-LOG-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        username: user.username,
        role: user.role,
        ipAddress: '197.156.71.84 (Ethio Telecom, Addis Ababa)',
        eventType: 'LOGIN_SUCCESS',
        details: `Authenticated into ${isManagerDesk ? 'Managerial Desk' : 'Employee Self-Service'}.`,
        severity: 'NORMAL'
      },
      ...prev
    ]);
  };

  const handleSimulateLockoutTest = () => {
    setFailedAttempts(3);
    setLoginModalOpen(true);
    setAuditLogs((prev) => [
      {
        id: `SEC-LOG-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        username: 'unauthorized_attempt',
        role: 'UNAUTHORIZED',
        ipAddress: '197.156.102.55',
        eventType: 'LOCKOUT_TRIGGERED',
        details: 'Account Lockout triggered due to 3 consecutive failed attempts.',
        severity: 'CRITICAL'
      },
      ...prev
    ]);
  };

  if (!isAuthenticated) {
    return (
      <AuthPopupPage
        onLoginSuccess={handleLoginSuccess}
        inactivityTimeoutMinutes={securitySettings.inactivityTimeoutMinutes}
        failedLoginAttempts={failedAttempts}
        onRecordFailedAttempt={() => setFailedAttempts((prev) => prev + 1)}
        onResetFailedAttempts={() => setFailedAttempts(0)}
        dynamicUsers={dynamicUsers}
      />
    );
  }

  return (
    <div className="h-screen w-full flex overflow-hidden bg-slate-50 font-sans text-slate-900 selection:bg-amber-500/20 selection:text-amber-900">
      {/* Operations Sidebar - Full Height so Header is pushed to the right */}
      <EIMSSidebar
        currentTab={eimsTab}
        onSelectTab={setEimsTab}
        perspective={workspaceMode}
        currentHRManager={currentHRManager}
        currentUser={currentUser}
        pendingApprovalsCount={pendingApprovalsCount}
        unreadAlertsCount={userUnreadAlertsCount}
      />

      {/* Right Column: Header at top, Main Workspace below */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* Top Header pushed to the right of the full-height sidebar */}
        <EIMSHeader
          currentHRManager={currentHRManager}
          currentUser={currentUser}
          perspective={workspaceMode}
          onSwitchHRManager={handleSwitchHRManager}
          onSwitchUser={setCurrentUserKey}
          onLogout={() => {
            setIsAuthenticated(false);
            setLoginModalOpen(false);
            setAuditLogs((prev) => [
              {
                id: `SEC-LOG-${Date.now()}`,
                timestamp: new Date().toLocaleString(),
                username: workspaceMode === 'HR_MANAGER' ? currentHRManager.username : currentUser.username,
                role: workspaceMode === 'HR_MANAGER' ? currentHRManager.role : currentUser.role,
                ipAddress: '197.156.71.84',
                eventType: 'LOGOUT',
                details: 'User logged out securely. Returned to official login page.',
                severity: 'NORMAL'
              },
              ...prev
            ]);
          }}
          onNavigateToTab={setEimsTab}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          notifications={notifications}
          onUpdateNotifications={setNotifications}
          selectedRegionFilter={selectedRegionFilter}
          onSelectRegionFilter={setSelectedRegionFilter}
          tasks={tasks}
          onUpdateTasks={setTasks}
          leaveRequests={leaveRequests}
          onUpdateLeaveRequests={setLeaveRequests}
          onOpenLoginModal={() => setLoginModalOpen(true)}
          onLockSession={() => {
            setIsAuthenticated(false);
            setAuditLogs((prev) => [
              {
                id: `SEC-LOG-${Date.now()}`,
                timestamp: new Date().toLocaleString(),
                username: workspaceMode === 'HR_MANAGER' ? currentHRManager.username : currentUser.username,
                role: workspaceMode === 'HR_MANAGER' ? currentHRManager.role : currentUser.role,
                ipAddress: '197.156.71.84',
                eventType: 'INACTIVITY_TIMEOUT',
                details: 'Manual session lock requested by active user. Returned to login gateway.',
                severity: 'NORMAL'
              },
              ...prev
            ]);
          }}
        />

        {/* Main Workspace Area - Direct, clean, non-repetitive layout for simpler end-user experience */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto w-full overflow-y-auto space-y-6">
          {/* ========================================= */}
          {/* HR MANAGEMENT PORTAL VIEWS                */}
          {/* ========================================= */}

          {/* 1. HR Executive Dashboard */}
          {eimsTab === 'hr-dashboard' && (
            <HRExecutiveDashboardView
              currentHRManager={currentHRManager}
              onNavigateToTab={setEimsTab}
              staffDatabase={staffDatabase}
              leaveRequests={leaveRequests}
              transfers={transfers}
              cases={disciplinaryCases}
              vacancies={vacancies}
              onSelectRegionScope={setSelectedRegionFilter}
              selectedRegionFilter={selectedRegionFilter}
              clearances={clearances}
              reports={reports}
              loanApplications={loanApplications}
              savingApplications={savingApplications}
              trainingRequests={trainingRequests}
              feedbacks={feedbacks}
            />
          )}

          {/* 2. Master Staff Directory */}
          {eimsTab === 'hr-staff' && (
            <HRStaffDirectoryView
              currentHRManager={currentHRManager}
              staffDatabase={staffDatabase}
              onUpdateStaff={setStaffDatabase}
              onInitiateTransfer={() => setEimsTab('hr-transfers')}
              selectedRegionFilter={selectedRegionFilter}
              onAddDynamicUser={(newUser) => {
                setDynamicUsers((prev) => [newUser, ...prev]);
              }}
            />
          )}

          {/* 3. Multi-Tier Leave Clearance Desk */}
          {eimsTab === 'hr-leave' && (
            <HRMultiTierLeaveView
              currentHRManager={currentHRManager}
              leaveRequests={leaveRequests}
              onUpdateLeaveRequests={setLeaveRequests}
              selectedRegionFilter={selectedRegionFilter}
            />
          )}

          {/* 4. Inter-Regional Staff Transfers */}
          {eimsTab === 'hr-transfers' && (
            <HRStaffTransfersView
              currentHRManager={currentHRManager}
              transfers={transfers}
              onUpdateTransfers={setTransfers}
              staffDatabase={staffDatabase}
              selectedRegionFilter={selectedRegionFilter}
            />
          )}

          {/* 5. Contracts Lifecycle & Digital Signing Workflow */}
          {eimsTab === 'hr-contracts' && (
            <HRContractsLifecycleView
              currentHRManager={currentHRManager}
              staffDatabase={staffDatabase}
              onUpdateStaff={setStaffDatabase}
              selectedRegionFilter={selectedRegionFilter}
              contracts={contracts}
              onUpdateContracts={setContracts}
            />
          )}

          {/* 7. Disciplinary Tribunal & Grievances */}
          {eimsTab === 'hr-grievance' && (
            <HRDisciplinaryGrievanceView
              currentHRManager={currentHRManager}
              cases={disciplinaryCases}
              onUpdateCases={setDisciplinaryCases}
              selectedRegionFilter={selectedRegionFilter}
            />
          )}

          {/* 8. Regional Recruitment Pipeline & Internship Opportunities */}
          {(eimsTab === 'hr-recruitment' || eimsTab === 'recruitment') && (
            <HRRecruitmentPipelineView
              currentHRManager={currentHRManager}
              vacancies={vacancies}
              onUpdateVacancies={setVacancies}
              selectedRegionFilter={selectedRegionFilter}
              isAdmin={workspaceMode === 'HR_MANAGER'}
            />
          )}

          {/* ========================================= */}
          {/* EMPLOYEE SELF-SERVICE PORTAL VIEWS        */}
          {/* ========================================= */}

          {/* 9. Employee Overview Dashboard */}
          {eimsTab === 'dashboard' && (
            <EIMSDashboardView
              currentUser={currentUser}
              onNavigateToTab={setEimsTab}
              tasks={tasks}
              leaveRequests={leaveRequests}
              reports={reports}
              notifications={notifications}
            />
          )}

          {/* 10. User Profiles, Personnel Dossier & Security Center */}
          {eimsTab === 'user-profiles' && (
            <UserProfilesSecurityView
              currentUser={currentUser}
              currentHRManager={currentHRManager}
              perspective={workspaceMode}
              securitySettings={securitySettings}
              onUpdateSecuritySettings={(updated) => setSecuritySettings((prev) => ({ ...prev, ...updated }))}
              editPermissions={editPermissions}
              onAddEditPermission={(newGrant) => {
                const grant: EditPermissionGrant = {
                  ...newGrant,
                  id: `GRANT-${Date.now()}`,
                  grantedAt: new Date().toLocaleString(),
                  status: 'ACTIVE',
                  securityToken: `SEC-PERM-${Math.floor(1000 + Math.random() * 9000)}-ETHIO`
                };
                setEditPermissions((prev) => [grant, ...prev]);
                setAuditLogs((prev) => [
                  {
                    id: `SEC-LOG-${Date.now()}`,
                    timestamp: new Date().toLocaleString(),
                    username: workspaceMode === 'HR_MANAGER' ? currentHRManager.username : currentUser.username,
                    role: workspaceMode === 'HR_MANAGER' ? currentHRManager.role : currentUser.role,
                    ipAddress: '196.189.44.12',
                    eventType: 'PERMISSION_GRANTED',
                    details: `Authorized Edit Permit granted for ${newGrant.subordinateName} (${newGrant.authorizedScope}). Token: ${grant.securityToken}`,
                    severity: 'NORMAL'
                  },
                  ...prev
                ]);
              }}
              onRevokeEditPermission={(grantId) => {
                setEditPermissions((prev) =>
                  prev.map((g) => (g.id === grantId ? { ...g, status: 'REVOKED' } : g))
                );
                setAuditLogs((prev) => [
                  {
                    id: `SEC-LOG-${Date.now()}`,
                    timestamp: new Date().toLocaleString(),
                    username: workspaceMode === 'HR_MANAGER' ? currentHRManager.username : currentUser.username,
                    role: workspaceMode === 'HR_MANAGER' ? currentHRManager.role : currentUser.role,
                    ipAddress: '196.189.44.12',
                    eventType: 'PERMISSION_REVOKED',
                    details: `Edit Delegation Permit ${grantId} revoked by security administrator.`,
                    severity: 'WARNING'
                  },
                  ...prev
                ]);
              }}
              auditLogs={auditLogs}
              hierarchyTree={ORGANIZATION_HIERARCHY_TREE}
              onSimulateLockoutTest={handleSimulateLockoutTest}
              onOpenLoginModal={() => setLoginModalOpen(true)}
              onUpdateCurrentUser={handleUpdateUserProfile}
            />
          )}

          {/* 10B. Employee Personnel Dossier & Extended Information (Official IT Record & Employee Self-Service Info) */}
          {eimsTab === 'profile' && (
            <ProfileView
              user={currentUser}
              currentUser={currentUser}
              assignedAssets={assignedAssets}
              employeeCertificates={employeeCertificates}
              onUpdateUser={handleUpdateUserProfile}
              onNavigateToTab={setEimsTab}
            />
          )}

          {/* 11. Employment Contract with Digital Counter-Signing & Verification */}
          {eimsTab === 'contract' && (
            <ContractView
              currentUser={currentUser}
              contracts={contracts}
              onUpdateContracts={setContracts}
            />
          )}

          {/* 12. Employee Job Tasks & Deadlines */}
          {eimsTab === 'tasks' && (
            <TasksSchedulerView
              currentUser={currentUser}
              tasks={tasks}
              onUpdateTasks={setTasks}
            />
          )}

          {/* 13. Employee Leave & Permissions */}
          {eimsTab === 'leave' && (
            <PermissionsLeaveView
              currentUser={currentUser}
              leaveRequests={leaveRequests}
              onUpdateLeaveRequests={setLeaveRequests}
            />
          )}

          {/* 14. Performance KPIs & Quarterly Scorecards */}
          {eimsTab === 'kpi' && (
            <KPIScoreView currentUser={currentUser} />
          )}

          {/* 15. Employee Work Reports & Analytics */}
          {eimsTab === 'reports' && (
            <ReportSubmissionView
              currentUser={workspaceMode === 'HR_MANAGER' ? currentHRManager : currentUser}
              isAdmin={workspaceMode === 'HR_MANAGER'}
              reports={reports}
              onUpdateReports={setReports}
            />
          )}

          {/* 15b. Comments, Complaints & Employee Surveys */}
          {eimsTab === 'grievance' && (
            <CommentsComplaintsView
              currentUser={workspaceMode === 'HR_MANAGER' ? currentHRManager : currentUser}
              isAdmin={workspaceMode === 'HR_MANAGER'}
              feedbacks={feedbacks}
              onUpdateFeedbacks={setFeedbacks}
            />
          )}

          {/* 16. Group Rules & Regulations */}
          {eimsTab === 'rules' && (
            <RulesRegulationView />
          )}

          {/* 17. Staff Welfare & Benefits */}
          {eimsTab === 'benefits' && (
            <BenefitsView />
          )}

          {/* ========================================= */}
          {/* SHARED / CROSS-PERSPECTIVE VIEWS          */}
          {/* ========================================= */}

          {/* 18. Attendance Management System & Work Shift Schedule */}
          {(eimsTab === 'hr-attendance' || eimsTab === 'attendance') && (
            <AttendanceView currentUser={currentUser} isAdmin={workspaceMode === 'HR_MANAGER'} />
          )}

          {/* 18b. Performance Management System */}
          {(eimsTab === 'hr-performance' || eimsTab === 'performance') && (
            <PerformanceManagementView
              currentUser={currentUser}
              isAdmin={workspaceMode === 'HR_MANAGER'}
            />
          )}

          {/* 18c. Document Management System (Files & Documents) */}
          {(eimsTab === 'hr-documents' || eimsTab === 'documents') && (
            <DocumentManagementView
              currentUser={currentUser}
              isAdmin={workspaceMode === 'HR_MANAGER'}
            />
          )}

          {/* 19. Salary Grades, Regional Hardship & Payroll */}
          {(eimsTab === 'hr-payroll' || eimsTab === 'payroll' || eimsTab === 'payslips') && (
            <PayslipsView currentUser={workspaceMode === 'HR_MANAGER' ? currentHRManager : currentUser} />
          )}

          {/* 19b. Employee Financial Services: Request Loan & Apply for GIG Savings */}
          {(eimsTab === 'financial-services' || eimsTab === 'financial-loans' || eimsTab === 'financial-savings') && (
            <FinancialServicesView
              currentUser={workspaceMode === 'HR_MANAGER' ? currentHRManager : currentUser}
              isAdmin={workspaceMode === 'HR_MANAGER'}
              initialTab={eimsTab === 'financial-savings' ? 'saving' : 'loans'}
              loans={loanApplications}
              onUpdateLoans={setLoanApplications}
              savingApplications={savingApplications}
              onUpdateSavingApplications={setSavingApplications}
              onNavigateToTab={setEimsTab}
            />
          )}

          {/* 19c. Fair & Documented Employee Clearance & Exit Reconciliation */}
          {eimsTab === 'clearance' && (
            <EmployeeClearanceView
              currentUser={workspaceMode === 'HR_MANAGER' ? currentHRManager : currentUser}
              isAdmin={workspaceMode === 'HR_MANAGER'}
              clearances={clearances}
              onUpdateClearances={setClearances}
            />
          )}

          {/* 20. GIG Digital Knowledge Library & Labour Law */}
          {(eimsTab === 'hr-library' || eimsTab === 'library') && (
            <GIGLibraryView />
          )}

          {/* 23. Settings Section (Located below Group Org Structure) */}
          {eimsTab === 'settings' && (
            <SettingsView
              isAdmin={workspaceMode === 'HR_MANAGER'}
              currentUser={currentUser}
              currentHRManager={currentHRManager}
              onNavigateToTab={setEimsTab}
            />
          )}

          {/* 23b. IT Manager EIMS Administration Console */}
          {eimsTab === 'it-console' && (
            <ITManagerConsoleView
              currentUser={currentUser}
              currentHRManager={currentHRManager}
              isAdmin={workspaceMode === 'HR_MANAGER'}
            />
          )}

          {/* 24. Notification Center */}
          {eimsTab === 'notifications' && (
            <NotificationCenter
              currentUser={workspaceMode === 'HR_MANAGER' ? currentHRManager : currentUser}
              notifications={notifications}
              onUpdateNotifications={setNotifications}
              onNavigateToTab={setEimsTab}
              tasks={tasks}
              onUpdateTasks={setTasks}
              leaveRequests={leaveRequests}
              onUpdateLeaveRequests={setLeaveRequests}
            />
          )}

          {/* 25. Employee Certificates Software */}
          {eimsTab === 'certificates' && (
            <EmployeeCertificatesView
              currentUser={workspaceMode === 'HR_MANAGER' ? currentHRManager : currentUser}
              isAdmin={workspaceMode === 'HR_MANAGER'}
            />
          )}

          {/* 26. Assigned Equipment & Asset Management */}
          {eimsTab === 'assets' && (
            <AssetsDirectoryView
              currentUser={workspaceMode === 'HR_MANAGER' ? currentHRManager : currentUser}
              isAdmin={workspaceMode === 'HR_MANAGER'}
            />
          )}

          {/* 27. Professional Training & Capacity Building Academy */}
          {eimsTab === 'training' && (
            <TrainingView
              currentUser={workspaceMode === 'HR_MANAGER' ? currentHRManager : currentUser}
              isAdmin={workspaceMode === 'HR_MANAGER'}
              courses={trainingCourses}
              onUpdateCourses={setTrainingCourses}
              trainingRequests={trainingRequests}
              onUpdateTrainingRequests={setTrainingRequests}
              onAwardCertificate={handleAwardCertificate}
              onNavigateToTab={setEimsTab}
            />
          )}

          {/* 28. Company News & Employee Information Repository */}
          {/* Mandate: Insert about news is strictly by IT manager, but after published make visible to all employees */}
          {eimsTab === 'news' && (
            <CompanyNewsView
              currentUser={workspaceMode === 'HR_MANAGER' ? currentHRManager : currentUser}
              isAdmin={workspaceMode === 'HR_MANAGER'}
              newsList={companyNews}
              onUpdateNews={setCompanyNews}
              onNavigateToTab={setEimsTab}
            />
          )}
        </main>
      </div>

      {/* Corporate Security Login & Re-Authentication Modal */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        inactivityTimeoutMinutes={securitySettings.inactivityTimeoutMinutes}
        failedLoginAttempts={failedAttempts}
        onRecordFailedAttempt={() => setFailedAttempts((prev) => prev + 1)}
        onResetFailedAttempts={() => setFailedAttempts(0)}
      />

      {/* Employee Access Boundary & Role Restriction Shield Modal */}
      {employeeAccessShieldOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative text-slate-900 space-y-4">
            <button
              onClick={() => setEmployeeAccessShieldOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <div className="text-center space-y-1">
              <div className="text-[11px] font-bold font-mono uppercase tracking-wider text-amber-700">
                ROLE-BASED ACCESS CONTROL (RBAC) POLICY
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Employee Information Boundary Active
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                You are currently authenticated as an Employee (<strong>{currentUser.fullName}</strong>).
              </p>
            </div>

            <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 space-y-2 text-xs text-amber-900 leading-relaxed">
              <div className="flex items-center gap-2 font-bold text-amber-950">
                <Lock className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Confidentiality & Isolation Directive</span>
              </div>
              <p>
                Under Getasew Investment Group security governance: <em>&ldquo;Login you only see your own employee information management system not others information system because security. Nobody can access other person employee&rsquo;s information except permitted unless access is given according to the necessity that also only work for managerial position employees that also limited to those who works under him.&rdquo;</em>
              </p>
              <div className="text-[11px] text-amber-800 pt-1 border-t border-amber-200/60 font-medium">
                • Other employees&rsquo; contracts, salaries, and files are protected from cross-staff inspection.
                <br />
                • To access managerial tools or subordinates, please authenticate with Managerial Credentials.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEmployeeAccessShieldOpen(false)}
                className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-xs cursor-pointer transition-colors"
              >
                Return to My Self-Service
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmployeeAccessShieldOpen(false);
                  setLoginModalOpen(true);
                }}
                className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm transition-colors"
              >
                <UserCheck className="w-4 h-4" />
                <span>Authenticate as Manager</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
