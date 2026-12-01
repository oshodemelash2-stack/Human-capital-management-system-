import React, { useState, useEffect } from 'react';
import {
  UserProfile,
  HRManagerProfile,
  SecuritySettings,
  EditPermissionGrant,
  SecurityAuditEntry,
  OrganizationHierarchyNode
} from '../../types';
import { GIGLogo } from '../common/GIGLogo';
import {
  User,
  Shield,
  ShieldCheck,
  ShieldAlert,
  Clock,
  KeyRound,
  Smartphone,
  Mail,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Unlock,
  FileCheck,
  Users,
  ChevronRight,
  Sparkles,
  Building2,
  Calendar,
  Phone,
  Edit3,
  Save,
  X,
  History,
  Timer,
  AlertCircle
} from 'lucide-react';

interface UserProfilesSecurityViewProps {
  currentUser: UserProfile;
  currentHRManager: HRManagerProfile;
  perspective: 'HR_MANAGER' | 'EMPLOYEE';
  securitySettings: SecuritySettings;
  onUpdateSecuritySettings: (settings: Partial<SecuritySettings>) => void;
  editPermissions: EditPermissionGrant[];
  onAddEditPermission: (grant: Omit<EditPermissionGrant, 'id' | 'grantedAt' | 'status' | 'securityToken'>) => void;
  onRevokeEditPermission: (grantId: string) => void;
  auditLogs: SecurityAuditEntry[];
  hierarchyTree: OrganizationHierarchyNode[];
  onTriggerInactivityTest?: () => void;
  onSimulateLockoutTest?: () => void;
  onOpenLoginModal?: () => void;
  onUpdateCurrentUser?: (updated: Partial<UserProfile>) => void;
}

export const UserProfilesSecurityView: React.FC<UserProfilesSecurityViewProps> = ({
  currentUser,
  currentHRManager,
  perspective,
  securitySettings,
  onUpdateSecuritySettings,
  editPermissions,
  onAddEditPermission,
  onRevokeEditPermission,
  auditLogs,
  hierarchyTree,
  onTriggerInactivityTest,
  onSimulateLockoutTest,
  onOpenLoginModal,
  onUpdateCurrentUser
}) => {
  const isHRDesk = perspective === 'HR_MANAGER';
  const activeUser = isHRDesk ? currentHRManager : currentUser;

  // Active sub-tab
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'hierarchy' | 'subordinates'>('profile');

  // Edit My Profile state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [fullName, setFullName] = useState(currentUser.fullName);
  const [telephone, setTelephone] = useState(currentUser.telephone);
  const [emergencyContact, setEmergencyContact] = useState(currentUser.emergencyContact);
  const [email, setEmail] = useState(currentUser.email);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');

  // Security configuration local state
  const [inactivityMinutes, setInactivityMinutes] = useState(securitySettings.inactivityTimeoutMinutes);
  const [twoFactorActive, setTwoFactorActive] = useState(securitySettings.twoFactorEnabled);
  const [twoFactorMethod, setTwoFactorMethod] = useState(securitySettings.twoFactorMethod);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Subordinate inspection & edit permission state
  const [selectedSubordinateId, setSelectedSubordinateId] = useState<string>('GIG-EMP-2089');
  const [grantModalOpen, setGrantModalOpen] = useState(false);
  const [grantReason, setGrantReason] = useState('');
  const [grantScope, setGrantScope] = useState<'Full Edit' | 'Performance & Notes' | 'Emergency Contact Only' | 'Job Reclassification'>('Performance & Notes');
  const [grantDurationHours, setGrantDurationHours] = useState('48');
  const [permissionSuccessMsg, setPermissionSuccessMsg] = useState('');
  const [editingSubordinate, setEditingSubordinate] = useState(false);
  const [subordinateNotes, setSubordinateNotes] = useState('Senior IT lead has completed ISO 27001 internal security audit checklists.');

  // Subordinates list for Manager (Selamawit Tadesse)
  const managerSubordinates = [
    {
      id: 'GIG-EMP-2089',
      fullName: 'Amanuel Demelash',
      position: 'Senior IT Systems & ERP Operations Lead',
      department: 'Information Technology & Systems',
      email: 'amanueldem17@gmail.com',
      telephone: '+251 91 184 7291',
      avatarUrl: '/src/assets/images/amanuel_demelash_avatar_1791299419455.jpg',
      salaryGrade: 'Grade VII',
      hireDate: '2022-08-11',
      contractType: 'Permanent',
      status: 'Active'
    },
    {
      id: 'GIG-EMP-3115',
      fullName: 'Yonas Kebede',
      position: 'Heavy Machinery & Fleet Maintenance Supervisor',
      department: 'Operations & Engineering Management',
      email: 'yonas.k@getasewinvestment.com',
      telephone: '+251 91 199 4321',
      avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
      salaryGrade: 'Grade VI',
      hireDate: '2021-05-18',
      contractType: 'Permanent',
      status: 'Active'
    },
    {
      id: 'GIG-EMP-3120',
      fullName: 'Tigist Mulugeta',
      position: 'Logistics Fleet Dispatch Officer',
      department: 'Operations & Engineering Management',
      email: 'tigist.m@getasewinvestment.com',
      telephone: '+251 91 277 8899',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      salaryGrade: 'Grade V',
      hireDate: '2023-01-10',
      contractType: 'Contract',
      status: 'Active'
    }
  ];

  const currentSelectedSubordinate =
    managerSubordinates.find((s) => s.id === selectedSubordinateId) || managerSubordinates[0];

  // Check if active edit permission exists for current selected subordinate
  const activeGrant = editPermissions.find(
    (g) => g.subordinateId === currentSelectedSubordinate.id && g.status === 'ACTIVE'
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (onUpdateCurrentUser) {
      onUpdateCurrentUser({
        fullName,
        telephone,
        emergencyContact,
        email
      });
    }
    setIsEditingProfile(false);
    setProfileSuccessMsg('Personnel profile information updated successfully.');
    setTimeout(() => setProfileSuccessMsg(''), 4000);
  };

  const handleSaveSecuritySettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSecuritySettings({
      inactivityTimeoutMinutes: inactivityMinutes,
      twoFactorEnabled: twoFactorActive,
      twoFactorMethod: twoFactorMethod
    });
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 4000);
  };

  const handleCreateGrant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grantReason.trim()) return;

    onAddEditPermission({
      managerId: isHRDesk ? currentHRManager.id : 'GIG-MGR-1044',
      managerName: isHRDesk ? currentHRManager.fullName : 'Selamawit Tadesse (Operations Manager)',
      subordinateId: currentSelectedSubordinate.id,
      subordinateName: currentSelectedSubordinate.fullName,
      subordinatePosition: currentSelectedSubordinate.position,
      reason: grantReason,
      authorizedScope: grantScope,
      expiresAt: new Date(Date.now() + parseInt(grantDurationHours) * 3600 * 1000).toLocaleString(),
      approvedBy: 'Dawit Bekele (Corporate HR Officer)'
    });

    setGrantModalOpen(false);
    setGrantReason('');
    setPermissionSuccessMsg(`Authorized Edit Delegation Permit issued for ${currentSelectedSubordinate.fullName}.`);
    setTimeout(() => setPermissionSuccessMsg(''), 5000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-150">
      {/* Top Banner Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={activeUser.avatarUrl}
                alt={activeUser.fullName}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500 shadow-sm"
              />
              <span className="absolute -bottom-1 -right-1 bg-emerald-600 text-white p-1 rounded-full text-[10px] ring-2 ring-white">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900">
                  {activeUser.fullName}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono uppercase bg-blue-100 text-blue-800 border border-blue-200">
                  {isHRDesk ? currentHRManager.role : currentUser.role}
                </span>
              </div>
              <p className="text-xs text-slate-600 font-medium mt-0.5">
                {activeUser.position} · {activeUser.department}
              </p>
              <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
                <span className="flex items-center gap-1 font-mono">
                  <KeyRound className="w-3 h-3 text-amber-600" />
                  ID: {activeUser.id}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Building2 className="w-3 h-3 text-slate-400" />
                  {activeUser.branchLocation}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Access Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onOpenLoginModal}
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
            >
              <KeyRound className="w-3.5 h-3.5 text-amber-400" />
              <span>Switch / Re-authenticate</span>
            </button>
            <div className="px-3 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>2FA Verified ({securitySettings.twoFactorMethod === 'SMS_OTP' ? 'SMS OTP' : 'Email OTP'})</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-slate-200 mt-6 -mb-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'profile'
                ? 'border-blue-700 text-blue-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Personnel Dossier</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'security'
                ? 'border-blue-700 text-blue-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Security Controls & Inactivity Timeout</span>
            <span className="bg-amber-100 text-amber-900 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold">
              {securitySettings.inactivityTimeoutMinutes}m Timeout
            </span>
          </button>

          <button
            onClick={() => setActiveTab('hierarchy')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'hierarchy'
                ? 'border-blue-700 text-blue-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Role-Based Access Hierarchy (RBAC)</span>
          </button>

          {/* Subordinates tab: Only accessible for managerial roles or simulated manager desk */}
          <button
            onClick={() => setActiveTab('subordinates')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'subordinates'
                ? 'border-amber-600 text-amber-900 bg-amber-50/50 rounded-t-lg'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>Managerial Subordinate Access & Edit Permits</span>
            <span className="bg-blue-100 text-blue-800 text-[9px] px-1.5 py-0.5 rounded font-mono font-bold">
              3 Direct Staff
            </span>
          </button>
        </div>
      </div>

      {/* Tab 1: Personnel Dossier (My Profile) */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Personnel Record & Credentials</h3>
                  <p className="text-xs text-slate-500">
                    Official employee dossier registered under Getasew Investment Group
                  </p>
                </div>
                {!isEditingProfile ? (
                  <button
                    onClick={() => setIsEditingProfile(true)}
                    className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Contact Info</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setIsEditingProfile(false)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>

              {profileSuccessMsg && (
                <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs flex items-center gap-2 border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{profileSuccessMsg}</span>
                </div>
              )}

              {isEditingProfile ? (
                <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Full Legal Name</label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Official Email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 font-medium"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Mobile Telephone</label>
                      <input
                        type="tel"
                        value={telephone}
                        onChange={(e) => setTelephone(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Emergency Contact</label>
                      <input
                        type="text"
                        value={emergencyContact}
                        onChange={(e) => setEmergencyContact(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsEditingProfile(false)}
                      className="px-4 py-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-bold flex items-center gap-1.5"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Changes</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="text-slate-400 font-semibold uppercase text-[10px]">Corporate Username</div>
                    <div className="font-mono font-bold text-slate-900">{activeUser.username}</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="text-slate-400 font-semibold uppercase text-[10px]">Official Email</div>
                    <div className="font-medium text-slate-900">{activeUser.email}</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="text-slate-400 font-semibold uppercase text-[10px]">Registered Mobile (2FA)</div>
                    <div className="font-mono font-bold text-slate-900">{activeUser.telephone}</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="text-slate-400 font-semibold uppercase text-[10px]">Emergency Contact</div>
                    <div className="text-slate-800">{activeUser.emergencyContact}</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="text-slate-400 font-semibold uppercase text-[10px]">Salary Grade & Band</div>
                    <div className="font-bold text-amber-800">{activeUser.salaryGrade}</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="text-slate-400 font-semibold uppercase text-[10px]">Contract Type</div>
                    <div className="font-bold text-emerald-800">{activeUser.contractType} Contract</div>
                  </div>
                </div>
              )}
            </div>

            {/* Strict Isolation Notice */}
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 text-xs text-amber-900 space-y-1">
              <div className="flex items-center gap-2 font-bold text-amber-950">
                <Lock className="w-4 h-4 text-amber-700" />
                <span>Strict Security Isolation Active</span>
              </div>
              <p className="leading-relaxed text-amber-900/90">
                "Login you only see your own employee information management system not others information system because security."
                Your account is isolated to your personal dossier, tasks, evaluations, and contracts. No unauthorized employee records can be queried.
              </p>
            </div>
          </div>

          {/* Right Column: Security Status Snapshot */}
          <div className="space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-md space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-amber-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Security Perimeter Status</span>
                </h3>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                  ENFORCED
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between p-2.5 bg-slate-800/80 rounded-xl border border-slate-700/60">
                  <span className="text-slate-400">Two-Factor Authentication</span>
                  <span className="font-bold text-emerald-400">Active ({securitySettings.twoFactorMethod})</span>
                </div>
                <div className="flex items-center justify-between p-2.5 bg-slate-800/80 rounded-xl border border-slate-700/60">
                  <span className="text-slate-400">Inactivity Timeout</span>
                  <span className="font-bold text-amber-400">{securitySettings.inactivityTimeoutMinutes} Minutes</span>
                </div>
                <div className="flex items-center justify-between p-2.5 bg-slate-800/80 rounded-xl border border-slate-700/60">
                  <span className="text-slate-400">Lockout Threshold</span>
                  <span className="font-bold text-blue-400">3 Failed Attempts</span>
                </div>
                <div className="flex items-center justify-between p-2.5 bg-slate-800/80 rounded-xl border border-slate-700/60">
                  <span className="text-slate-400">Subordinate Isolation</span>
                  <span className="font-bold text-purple-400">Strict Hierarchy</span>
                </div>
              </div>

              <div className="pt-2 text-center text-[10px] text-slate-400">
                Developed by <strong className="text-amber-400">Ethio Innovation And Research Hub</strong>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Security Controls & Inactivity Timeout */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-700" />
                <span>Security Configuration & Session Control</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Adjust session timeout after inactivity, manage two-factor authentication channels, and monitor login lockout policies.
              </p>
            </div>

            {settingsSaved && (
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs flex items-center gap-2 border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>Security configurations successfully updated and saved into enterprise session state.</span>
              </div>
            )}

            <form onSubmit={handleSaveSecuritySettings} className="space-y-6 text-xs">
              {/* Feature 1: Session timeout after inactivity */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-700" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        Session Timeout After Inactivity
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        "Session timeout after inactivity for classified minutes or hours according to how you adjusted it"
                      </p>
                    </div>
                  </div>
                  <span className="bg-blue-100 text-blue-800 font-mono font-bold text-xs px-2.5 py-1 rounded-lg">
                    Current: {inactivityMinutes} min
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 pt-2">
                  {[
                    { label: '5 Minutes', val: 5, note: 'High Security' },
                    { label: '15 Minutes', val: 15, note: 'Standard' },
                    { label: '30 Minutes', val: 30, note: 'Operational' },
                    { label: '1 Hour', val: 60, note: 'Desk Work' },
                    { label: '2 Hours', val: 120, note: 'Extended' },
                    { label: '4 Hours', val: 240, note: 'Full Shift' }
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setInactivityMinutes(preset.val)}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                        inactivityMinutes === preset.val
                          ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <div className="font-bold">{preset.label}</div>
                      <div className={`text-[9px] mt-0.5 ${inactivityMinutes === preset.val ? 'text-blue-100' : 'text-slate-400'}`}>
                        {preset.note}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Test button for immediate evaluation */}
                <div className="flex flex-wrap items-center justify-between pt-2 border-t border-slate-200/80 gap-2">
                  <span className="text-[11px] text-slate-600">
                    Need to verify how the inactivity lockout modal works?
                  </span>
                  {onTriggerInactivityTest && (
                    <button
                      type="button"
                      onClick={onTriggerInactivityTest}
                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                    >
                      <Timer className="w-3.5 h-3.5" />
                      <span>Simulate Inactivity Warning & Auto-Lock</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Feature 2: Two-factor authentication (SMS / Email OTP) */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-emerald-700" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        Two-Factor Authentication (SMS / Email OTP)
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Cryptographic OTP validation required on every login step
                      </p>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={twoFactorActive}
                      onChange={(e) => setTwoFactorActive(e.target.checked)}
                      className="w-4 h-4 text-emerald-600 rounded cursor-pointer"
                    />
                    <span className="font-bold text-slate-800">2FA Active</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <label
                    className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                      twoFactorMethod === 'SMS_OTP'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name="twoFactorMethodConfig"
                      checked={twoFactorMethod === 'SMS_OTP'}
                      onChange={() => setTwoFactorMethod('SMS_OTP')}
                      className="text-emerald-600"
                    />
                    <div>
                      <div className="font-bold flex items-center gap-1.5">
                        <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                        <span>SMS OTP Verification</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                        Delivered to registered phone: {activeUser.telephone}
                      </div>
                    </div>
                  </label>

                  <label
                    className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                      twoFactorMethod === 'EMAIL_OTP'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="radio"
                      name="twoFactorMethodConfig"
                      checked={twoFactorMethod === 'EMAIL_OTP'}
                      onChange={() => setTwoFactorMethod('EMAIL_OTP')}
                      className="text-emerald-600"
                    />
                    <div>
                      <div className="font-bold flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-blue-600" />
                        <span>Email OTP Verification</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5">
                        Delivered to corporate address: {activeUser.email}
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Feature 3: Many Login attempt lockout */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-amber-600" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        Many Login Attempt Lockout
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        Locks account for 15 minutes after 3 consecutive failed login attempts
                      </p>
                    </div>
                  </div>
                  <span className="bg-amber-100 text-amber-900 font-mono font-bold text-xs px-2.5 py-1 rounded-lg">
                    Threshold: 3 Attempts
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between pt-2 border-t border-slate-200/80 gap-2">
                  <div className="text-slate-600">
                    Current Failed Counter: <strong className="text-slate-900">0 of 3</strong> · Status: <span className="text-emerald-700 font-bold">Secure</span>
                  </div>
                  {onSimulateLockoutTest && (
                    <button
                      type="button"
                      onClick={onSimulateLockoutTest}
                      className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold rounded-lg text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                      <span>Trigger Lockout Simulation</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer shadow-sm transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Security Configuration</span>
                </button>
              </div>
            </form>
          </div>

          {/* Security Audit Trail Log Table */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <History className="w-4 h-4 text-blue-700" />
                <span>Security Events & Authentication Audit Ledger</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-400">Audited by Ethio Telecom & IT Security</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]">
                    <th className="p-2.5 font-bold">Timestamp</th>
                    <th className="p-2.5 font-bold">User / Role</th>
                    <th className="p-2.5 font-bold">Event Type</th>
                    <th className="p-2.5 font-bold">Audit Details</th>
                    <th className="p-2.5 font-bold">Origin IP</th>
                    <th className="p-2.5 font-bold">Severity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/80">
                      <td className="p-2.5 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                        {log.timestamp}
                      </td>
                      <td className="p-2.5 whitespace-nowrap">
                        <span className="font-bold text-slate-900">{log.username}</span>
                        <div className="text-[10px] text-slate-400">{log.role}</div>
                      </td>
                      <td className="p-2.5 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-800 border border-slate-200">
                          {log.eventType}
                        </span>
                      </td>
                      <td className="p-2.5 text-slate-600 max-w-xs">{log.details}</td>
                      <td className="p-2.5 font-mono text-[10px] text-slate-400 whitespace-nowrap">
                        {log.ipAddress}
                      </td>
                      <td className="p-2.5 whitespace-nowrap">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            log.severity === 'NORMAL'
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                              : log.severity === 'WARNING'
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-red-50 text-red-800 border border-red-200'
                          }`}
                        >
                          {log.severity}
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

      {/* Tab 3: Role-Based Access Hierarchy (RBAC) */}
      {activeTab === 'hierarchy' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-700" />
                <span>Role-Based Access Control (RBAC) & Organizational Hierarchy</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Hierarchy of given responsibilities, reporting chains, and strict personnel data isolation rules.
              </p>
            </div>

            {/* Exact Rule Specification Callout from User Prompt */}
            <div className="p-4 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <ShieldAlert className="w-4 h-4 text-amber-400" />
                <span>Corporate Security Access Constitution:</span>
              </div>
              <ul className="space-y-1.5 text-slate-300 leading-relaxed list-disc list-inside">
                <li>
                  <strong className="text-white">Top Leadership Oversight:</strong> The CEO has direct oversight of Corporate HR and the IT Manager.
                </li>
                <li>
                  <strong className="text-white">IT Manager Role:</strong> Acts as system administrator, interacting with all employees to manage access, fix issues, and adjust system settings based on individual positions. Only all access to adjusting the system is given to IT manager.
                </li>
                <li>
                  <strong className="text-white">Addis Ababa (AA) Chain of Command:</strong> AA Department Managers report directly to Corporate HR, and regular employees report directly to their Department Managers.
                </li>
                <li>
                  <strong className="text-white">Regional Chain of Command:</strong> Regional Department Managers report to Regional HR. Regional HR reports directly to Corporate HR. Regional Employees report directly to their Regional Department Managers.
                </li>
                <li>
                  <strong className="text-white">Absolute Personal Privacy Mandate:</strong> Nobody can edit someone else's personal information except the account owner of the personal user. Neither HR nor Managers can edit private personal employee details.
                </li>
              </ul>
            </div>

            {/* Visual Hierarchy Cards */}
            <div className="space-y-4 pt-2">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
                Corporate Command Architecture (Diagram-Aligned)
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Node 1: CEO */}
                <div className="p-4 rounded-2xl border border-blue-300 bg-blue-50/50 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold bg-blue-100 text-blue-900 px-2 py-0.5 rounded">
                      Top Leadership
                    </span>
                    <span className="text-[10px] text-blue-800 font-bold">Executive Board</span>
                  </div>
                  <div className="font-extrabold text-slate-900 text-base">CEO</div>
                  <div className="text-xs text-slate-700 font-semibold">Getasew Ayalew</div>
                  <div className="text-[11px] text-slate-600 pt-1 border-t border-blue-200">
                    Direct oversight of Corporate HR and IT Manager.
                  </div>
                </div>

                {/* Node 2: Corporate HR */}
                <div className="p-4 rounded-2xl border border-amber-300 bg-amber-50/50 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                      Corporate HR
                    </span>
                    <span className="text-[10px] text-amber-800 font-bold">Reports to CEO</span>
                  </div>
                  <div className="font-extrabold text-slate-900 text-base">Corporate HR</div>
                  <div className="text-xs text-slate-700 font-semibold">Dawit Bekele</div>
                  <div className="text-[11px] text-slate-600 pt-1 border-t border-amber-200">
                    Oversees AA Department Managers &amp; Regional HR Managers.
                  </div>
                </div>

                {/* Node 3: IT Manager */}
                <div className="p-4 rounded-2xl border border-amber-300 bg-amber-50/50 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded">
                      System Admin
                    </span>
                    <span className="text-[10px] text-amber-800 font-bold">Reports to CEO</span>
                  </div>
                  <div className="font-extrabold text-slate-900 text-base">IT Manager</div>
                  <div className="text-xs text-slate-700 font-semibold">Amanuel Demelash</div>
                  <div className="text-[11px] text-slate-600 pt-1 border-t border-amber-200">
                    Interconnected with all employees. Sole access to adjusting system settings.
                  </div>
                </div>

                {/* Node 4: AA & Regional Chains */}
                <div className="p-4 rounded-2xl border border-teal-300 bg-teal-50/50 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold bg-teal-100 text-teal-900 px-2 py-0.5 rounded">
                      AA &amp; Regional Chains
                    </span>
                    <span className="text-[10px] text-teal-800 font-bold">Structured Staff</span>
                  </div>
                  <div className="font-extrabold text-slate-900 text-base">Dept Mgrs &amp; Staff</div>
                  <div className="text-xs text-slate-700 font-semibold">AA &amp; Regional Hubs</div>
                  <div className="text-[11px] text-slate-600 pt-1 border-t border-teal-200">
                    Employees report to their respective Department Managers.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Subordinate Team Records & Edit Delegation (For Managers) */}
      {activeTab === 'subordinates' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-slate-900 text-lg">
                    Managerial Subordinate Access Desk
                  </h2>
                  <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-bold rounded-full font-mono">
                    Under Position
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Supervisory dossier inspection for staff working under your position. Editing is restricted unless authorized.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGrantModalOpen(true)}
                  className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  <span>Request / Grant Edit Delegation</span>
                </button>
              </div>
            </div>

            {permissionSuccessMsg && (
              <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs flex items-center gap-2 border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{permissionSuccessMsg}</span>
              </div>
            )}

            {/* Subordinate Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {managerSubordinates.map((sub) => {
                const hasPermit = editPermissions.some(
                  (p) => p.subordinateId === sub.id && p.status === 'ACTIVE'
                );
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setSelectedSubordinateId(sub.id);
                      setEditingSubordinate(false);
                    }}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                      selectedSubordinateId === sub.id
                        ? 'bg-blue-50/70 border-blue-500 ring-2 ring-blue-500/20'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <img
                      src={sub.avatarUrl}
                      alt={sub.fullName}
                      className="w-11 h-11 rounded-xl object-cover border border-slate-200"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-slate-900 text-xs truncate">{sub.fullName}</div>
                      <div className="text-[10px] text-slate-500 truncate">{sub.position}</div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[9px] font-mono text-slate-400">{sub.salaryGrade}</span>
                        {hasPermit ? (
                          <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                            Edit Permitted
                          </span>
                        ) : (
                          <span className="text-[9px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded">
                            Read-Only
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Subordinate Dossier Detail & Edit Restriction Area */}
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={currentSelectedSubordinate.avatarUrl}
                    alt={currentSelectedSubordinate.fullName}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-300"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">
                      {currentSelectedSubordinate.fullName}
                    </h4>
                    <p className="text-[11px] text-slate-600">
                      {currentSelectedSubordinate.position} · {currentSelectedSubordinate.department}
                    </p>
                  </div>
                </div>

                {/* Edit Security Restriction Status Badge */}
                {activeGrant ? (
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-900 text-xs font-bold rounded-xl border border-emerald-200 flex items-center gap-1.5">
                      <Unlock className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Authorized Edit Permit Active ({activeGrant.authorizedScope})</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditingSubordinate(!editingSubordinate)}
                      className="px-3 py-1 bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold rounded-xl cursor-pointer"
                    >
                      {editingSubordinate ? 'View Dossier' : 'Edit Notes & Scope'}
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-slate-200 text-slate-700 text-xs font-bold rounded-xl flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-slate-500" />
                      <span>Editing Restricted (Read-Only Mode)</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setGrantModalOpen(true)}
                      className="text-xs text-blue-700 hover:underline font-bold cursor-pointer"
                    >
                      Request Edit Permit
                    </button>
                  </div>
                )}
              </div>

              {/* Notice of Restriction */}
              {!activeGrant && (
                <div className="p-3 bg-amber-50 text-amber-900 rounded-xl text-xs flex items-center gap-2 border border-amber-200">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>
                    <strong>Security Rule Enforcement:</strong> Managers can access subordinate records, but security restricts them from editing subordinate information unless explicit permission is granted.
                  </span>
                </div>
              )}

              {editingSubordinate && activeGrant ? (
                <div className="bg-white p-4 rounded-xl border border-emerald-200 space-y-3">
                  <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5 text-emerald-800">
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Permitted Managerial Supervisory Annotation Desk</span>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Supervisory Assessment & Operational Feedback:
                    </label>
                    <textarea
                      rows={3}
                      value={subordinateNotes}
                      onChange={(e) => setSubordinateNotes(e.target.value)}
                      className="w-full border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSubordinate(false);
                        setPermissionSuccessMsg('Supervisory annotations saved into subordinate ledger.');
                        setTimeout(() => setPermissionSuccessMsg(''), 4000);
                      }}
                      className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-xs cursor-pointer"
                    >
                      Save Permitted Edits
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <div className="text-[10px] text-slate-400 font-semibold uppercase">Official Email</div>
                    <div className="font-medium text-slate-900 mt-0.5">{currentSelectedSubordinate.email}</div>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <div className="text-[10px] text-slate-400 font-semibold uppercase">Telephone</div>
                    <div className="font-mono text-slate-900 mt-0.5">{currentSelectedSubordinate.telephone}</div>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <div className="text-[10px] text-slate-400 font-semibold uppercase">Hire Date</div>
                    <div className="text-slate-900 mt-0.5">{currentSelectedSubordinate.hireDate}</div>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <div className="text-[10px] text-slate-400 font-semibold uppercase">Contract Type</div>
                    <div className="font-bold text-blue-800 mt-0.5">{currentSelectedSubordinate.contractType}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Active Delegation Grants Table */}
            <div className="pt-2 space-y-3">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center justify-between">
                <span>Active Edit Delegation Permits on Record</span>
                <span className="font-mono text-slate-400 text-[10px]">{editPermissions.length} Permits</span>
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px]">
                      <th className="p-2.5 font-bold">Token Ref</th>
                      <th className="p-2.5 font-bold">Subordinate</th>
                      <th className="p-2.5 font-bold">Justification Reason</th>
                      <th className="p-2.5 font-bold">Scope</th>
                      <th className="p-2.5 font-bold">Expires At</th>
                      <th className="p-2.5 font-bold">Status</th>
                      <th className="p-2.5 font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {editPermissions.map((grant) => (
                      <tr key={grant.id} className="hover:bg-slate-50/80">
                        <td className="p-2.5 font-mono text-[11px] font-bold text-blue-800">
                          {grant.securityToken}
                        </td>
                        <td className="p-2.5">
                          <div className="font-bold text-slate-900">{grant.subordinateName}</div>
                          <div className="text-[10px] text-slate-400">{grant.subordinatePosition}</div>
                        </td>
                        <td className="p-2.5 text-slate-600 max-w-xs">{grant.reason}</td>
                        <td className="p-2.5">
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-800 font-bold rounded text-[10px] border border-blue-200">
                            {grant.authorizedScope}
                          </span>
                        </td>
                        <td className="p-2.5 font-mono text-[11px] text-slate-500">{grant.expiresAt}</td>
                        <td className="p-2.5">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              grant.status === 'ACTIVE'
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {grant.status}
                          </span>
                        </td>
                        <td className="p-2.5 text-right">
                          {grant.status === 'ACTIVE' && (
                            <button
                              type="button"
                              onClick={() => onRevokeEditPermission(grant.id)}
                              className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-700 rounded text-[10px] font-bold cursor-pointer transition-colors"
                            >
                              Revoke
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grant Edit Permit Modal */}
      {grantModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/80 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 text-xs animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Unlock className="w-4 h-4 text-amber-600" />
                <span>Issue Edit Delegation Permit</span>
              </h3>
              <button
                onClick={() => setGrantModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 font-bold p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-slate-600 leading-relaxed">
              Security policy mandates that editing subordinate employee information requires an explicit necessity justification and authorized clearance window.
            </p>

            <form onSubmit={handleCreateGrant} className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Target Subordinate</label>
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900">
                  {currentSelectedSubordinate.fullName} ({currentSelectedSubordinate.position})
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Justification Reason & Operational Necessity *
                </label>
                <textarea
                  required
                  rows={2}
                  value={grantReason}
                  onChange={(e) => setGrantReason(e.target.value)}
                  placeholder="e.g. Updating quarterly performance appraisals and certifying system engineering KPIs."
                  className="w-full border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Authorized Scope</label>
                  <select
                    value={grantScope}
                    onChange={(e) => setGrantScope(e.target.value as any)}
                    className="w-full border border-slate-300 rounded-xl p-2 text-xs text-slate-800 bg-white"
                  >
                    <option value="Performance & Notes">Performance & Notes</option>
                    <option value="Emergency Contact Only">Emergency Contact Only</option>
                    <option value="Job Reclassification">Job Reclassification</option>
                    <option value="Full Edit">Full Edit (Supervisory Clearance)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Permit Validity</label>
                  <select
                    value={grantDurationHours}
                    onChange={(e) => setGrantDurationHours(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-2 text-xs text-slate-800 bg-white"
                  >
                    <option value="24">24 Hours</option>
                    <option value="48">48 Hours</option>
                    <option value="72">72 Hours</option>
                    <option value="168">7 Days (Full Review Cycle)</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setGrantModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-bold flex items-center gap-1.5"
                >
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>Issue & Seal Permit</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
