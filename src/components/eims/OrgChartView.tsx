import React, { useState, useMemo } from 'react';
import { ORG_CHART_MEMBERS, OrgMember } from '../../data/mockData';
import {
  Network,
  User,
  Phone,
  Mail,
  MapPin,
  Building2,
  ChevronRight,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  ShieldAlert,
  ArrowRight,
  ArrowLeftRight,
  Lock,
  Unlock,
  Cpu,
  Layers,
  Sparkles,
  Info,
  X,
  Filter,
  Search,
  Check,
  Compass
} from 'lucide-react';
import { UserProfile, HRManagerProfile } from '../../types';

interface OrgChartViewProps {
  currentUser?: UserProfile;
  currentHRManager?: HRManagerProfile;
  isAdmin?: boolean;
  perspective?: 'HR_MANAGER' | 'EMPLOYEE';
}

export const OrgChartView: React.FC<OrgChartViewProps> = ({
  currentUser,
  currentHRManager,
  isAdmin = true,
  perspective = 'HR_MANAGER'
}) => {
  const isHRManager =
    perspective === 'HR_MANAGER' ||
    currentUser?.role === 'HR_ADMIN' ||
    (currentUser?.role as string) === 'HR_MANAGER' ||
    Boolean(currentHRManager) ||
    Boolean(currentUser?.position && currentUser.position.toLowerCase().includes('hr'));

  const isITManager =
    currentUser?.role === 'IT_MANAGER' ||
    currentUser?.email === 'amanueldem17@gmail.com';

  // "make editable by HR manager and add addtional strucute ane make visibe to all employees about orgaaniztional structure"
  const canEditStructure = isAdmin || isHRManager || isITManager;

  const [members, setMembers] = useState<OrgMember[]>(ORG_CHART_MEMBERS);
  const [selectedMemberId, setSelectedMemberId] = useState<string>('CEO');
  const [activeChainFilter, setActiveChainFilter] = useState<'ALL' | 'AA_CHAIN' | 'REGIONAL_CHAIN' | 'IT_ADMIN'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Form State for Add / Edit
  const [formId, setFormId] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formName, setFormName] = useState('');
  const [formDepartment, setFormDepartment] = useState('');
  const [formLocation, setFormLocation] = useState('Addis Ababa Hub');
  const [formParentId, setFormParentId] = useState('CHRO');
  const [formChainType, setFormChainType] = useState<OrgMember['chainType']>('AA_CHAIN');
  const [formNodeType, setFormNodeType] = useState<OrgMember['nodeType']>('AA_DEPT_MGR');
  const [formBoxStyle, setFormBoxStyle] = useState<OrgMember['boxStyle']>('orange_border');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formNotes, setFormNotes] = useState('');

  const selectedMember = useMemo(() => {
    return members.find((m) => m.id === selectedMemberId) || members[0];
  }, [members, selectedMemberId]);

  // Specific groups according to the user's diagram
  const ceo = members.find((m) => m.id === 'CEO' || m.nodeType === 'CEO');
  const chro = members.find((m) => m.id === 'CHRO' || m.nodeType === 'CORPORATE_HR');
  const itManager = members.find((m) => m.id === 'IT_MANAGER' || m.nodeType === 'IT_MANAGER');

  // AA Department Managers & Employees
  const aaDeptManagers = members.filter((m) => m.chainType === 'AA_CHAIN' && m.nodeType === 'AA_DEPT_MGR');
  const getSubordinates = (parentId: string) => members.filter((m) => m.parentId === parentId);

  // Regional Chain: Regional HRs
  const regionalHrs = members.filter((m) => m.chainType === 'REGIONAL_CHAIN' && m.nodeType === 'REGIONAL_HR');

  // Open Edit Modal for Selected Member
  const handleOpenEditModal = (memberToEdit: OrgMember) => {
    setFormId(memberToEdit.id);
    setFormTitle(memberToEdit.title);
    setFormName(memberToEdit.name);
    setFormDepartment(memberToEdit.department);
    setFormLocation(memberToEdit.location);
    setFormParentId(memberToEdit.parentId || 'CEO');
    setFormChainType(memberToEdit.chainType);
    setFormNodeType(memberToEdit.nodeType);
    setFormBoxStyle(memberToEdit.boxStyle);
    setFormEmail(memberToEdit.email);
    setFormPhone(memberToEdit.phone);
    setFormNotes(memberToEdit.notes || '');
    setIsEditModalOpen(true);
  };

  const handleOpenAddModal = (presetParentId = 'CHRO', presetChain: OrgMember['chainType'] = 'AA_CHAIN') => {
    setFormId(`NODE-${Date.now().toString().slice(-4)}`);
    setFormTitle('Department Manager AA');
    setFormName('');
    setFormDepartment('Operations & Engineering');
    setFormLocation('Addis Ababa Hub');
    setFormParentId(presetParentId);
    setFormChainType(presetChain);
    setFormNodeType('AA_DEPT_MGR');
    setFormBoxStyle('orange_border');
    setFormEmail('');
    setFormPhone('+251 91 ');
    setFormNotes('Reports per corporate chain of command.');
    setIsAddModalOpen(true);
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formName.trim()) return;

    const newMember: OrgMember = {
      id: formId || `NODE-${Date.now()}`,
      title: formTitle,
      name: formName,
      department: formDepartment || 'General Department',
      location: formLocation || 'Headquarters, Addis Ababa',
      parentId: formParentId,
      chainType: formChainType,
      nodeType: formNodeType,
      boxStyle: formBoxStyle,
      email: formEmail || `${formName.toLowerCase().replace(/\s+/g, '.')}@getasewinvestment.com`,
      phone: formPhone || '+251 91 000 0000',
      notes: formNotes || 'Added to organization hierarchy.'
    };

    setMembers([...members, newMember]);
    setSelectedMemberId(newMember.id);
    setIsAddModalOpen(false);
    setFeedbackNotice(`Added "${newMember.title} - ${newMember.name}" to the organization hierarchy.`);
    setTimeout(() => setFeedbackNotice(null), 4500);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formName.trim()) return;

    setMembers((prev) =>
      prev.map((m) => {
        if (m.id === formId) {
          return {
            ...m,
            title: formTitle,
            name: formName,
            department: formDepartment,
            location: formLocation,
            parentId: formParentId,
            chainType: formChainType,
            nodeType: formNodeType,
            boxStyle: formBoxStyle,
            email: formEmail,
            phone: formPhone,
            notes: formNotes
          };
        }
        return m;
      })
    );

    setIsEditModalOpen(false);
    setFeedbackNotice(`Successfully updated hierarchy node "${formTitle} - ${formName}".`);
    setTimeout(() => setFeedbackNotice(null), 4500);
  };

  const handleDeleteNode = (nodeId: string) => {
    if (nodeId === 'CEO' || nodeId === 'CHRO' || nodeId === 'IT_MANAGER') {
      alert('Core leadership nodes (CEO, Corporate HR, and IT Manager) cannot be removed.');
      return;
    }
    if (confirm('Are you sure you want to remove this position from the organization hierarchy?')) {
      setMembers((prev) => prev.filter((m) => m.id !== nodeId));
      setSelectedMemberId('CEO');
      setFeedbackNotice('Hierarchy node removed.');
      setTimeout(() => setFeedbackNotice(null), 3000);
    }
  };

  // Helper for reporting line breadcrumb
  const getChainOfCommand = (member: OrgMember): OrgMember[] => {
    const chain: OrgMember[] = [member];
    let curr = member;
    while (curr.parentId) {
      const parent = members.find((m) => m.id === curr.parentId);
      if (parent) {
        chain.unshift(parent);
        curr = parent;
      } else {
        break;
      }
    }
    return chain;
  };

  const handleFindMyReportingLine = () => {
    if (!currentUser) {
      setSelectedMemberId('IT_MANAGER');
      setFeedbackNotice('Located IT Manager & System Administrator node.');
      return;
    }
    const myName = (currentUser.fullName || '').toLowerCase();
    const match = members.find(
      (m) =>
        m.name.toLowerCase().includes(myName) ||
        myName.includes(m.name.toLowerCase()) ||
        (myName.includes('amanuel') && m.id === 'IT_MANAGER') ||
        (myName.includes('dawit') && m.id === 'CHRO') ||
        (myName.includes('selamawit') && m.id === 'AA_DEPT_MGR_OPS')
    );

    if (match) {
      setSelectedMemberId(match.id);
      setFeedbackNotice(`Located your placement: "${match.title} (${match.name})" reporting to ${match.parentId}.`);
    } else {
      const deptMatch = members.find((m) =>
        m.department.toLowerCase().includes((currentUser.department || '').toLowerCase())
      );
      if (deptMatch) {
        setSelectedMemberId(deptMatch.id);
        setFeedbackNotice(`Located your department node: "${deptMatch.title} - ${deptMatch.department}".`);
      } else {
        setSelectedMemberId('CHRO');
        setFeedbackNotice('Your reporting line connects to Corporate HR (Dawit Bekele).');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 font-mono">
              Group Organizational Structure
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 text-[10px] font-bold font-mono">
              Visible to All Employees
            </span>
            {canEditStructure ? (
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-bold font-mono flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-700" />
                <span>HR Manager &amp; IT Manager Editing Active</span>
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold font-mono">
                Employee Transparent View
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-display text-slate-900 flex items-center gap-2.5">
            <Network className="w-7 h-7 text-blue-700" />
            <span>Corporate Hierarchy &amp; Chain of Command</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            Visual organizational structure based on executive governance. <strong>CEO</strong> oversees Corporate HR &amp; IT Manager. <strong>Corporate HR</strong> oversees AA Department Managers and Regional HRs. <strong>Regional Employees</strong> report to their Regional Department Managers.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleFindMyReportingLine}
            className="px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-2xs"
          >
            <Compass className="w-4 h-4 text-emerald-700" />
            <span>Find My Reporting Line</span>
          </button>

          {canEditStructure && (
            <button
              type="button"
              onClick={() => handleOpenAddModal('CHRO', 'AA_CHAIN')}
              className="px-4 py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Position / Node (HR)</span>
            </button>
          )}
        </div>
      </div>

      {feedbackNotice && (
        <div className="p-3.5 bg-emerald-50 text-emerald-900 rounded-2xl text-xs flex items-center gap-2.5 border border-emerald-200 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{feedbackNotice}</span>
        </div>
      )}

      {/* Corporate Governance Rules Banner (Prompt Requirements) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-2xl text-xs space-y-1">
          <div className="font-bold text-blue-950 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-700" />
            <span>Top Leadership &amp; IT Manager Role</span>
          </div>
          <p className="text-[11px] text-blue-900/80 leading-relaxed">
            The <strong>CEO</strong> has direct oversight of Corporate HR and the IT Manager. The <strong>IT Manager</strong> acts as system administrator, interacting with all employees to manage access, fix issues, and adjust system settings.
          </p>
        </div>

        <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-2xl text-xs space-y-1">
          <div className="font-bold text-amber-950 flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-amber-700" />
            <span>System Adjusting Access Exclusivity</span>
          </div>
          <p className="text-[11px] text-amber-900/80 leading-relaxed">
            <strong>Only all access to adjusting the system is given to IT manager</strong>. Shift timings, biometric policies, and system parameters can only be altered by the IT Manager.
          </p>
        </div>

        <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-2xl text-xs space-y-1">
          <div className="font-bold text-emerald-950 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-emerald-700" />
            <span>Absolute Personal Privacy Mandate</span>
          </div>
          <p className="text-[11px] text-emerald-900/80 leading-relaxed">
            <strong>Nobody can edit someone's personal information except the account owner of the personal user</strong>. Neither HR nor Managers can edit private employee demographic data.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-bold text-slate-500 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>View Chains:</span>
          </span>
          <button
            type="button"
            onClick={() => setActiveChainFilter('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeChainFilter === 'ALL'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            All Chains (Full Chart)
          </button>
          <button
            type="button"
            onClick={() => setActiveChainFilter('AA_CHAIN')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeChainFilter === 'AA_CHAIN'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200'
            }`}
          >
            Addis Ababa (AA) Chain
          </button>
          <button
            type="button"
            onClick={() => setActiveChainFilter('REGIONAL_CHAIN')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeChainFilter === 'REGIONAL_CHAIN'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200'
            }`}
          >
            Regional Chain of Command
          </button>
          <button
            type="button"
            onClick={() => setActiveChainFilter('IT_ADMIN')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeChainFilter === 'IT_ADMIN'
                ? 'bg-indigo-700 text-white shadow-xs'
                : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200'
            }`}
          >
            IT Manager (Interconnected)
          </button>
        </div>

        <div className="text-[11px] text-slate-500 font-mono flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-blue-600" />
          <span>Click any box to inspect officer dossier &amp; reporting lines</span>
        </div>
      </div>

      {/* =========================================================================
          THE VISUAL HIERARCHY CHART CANVAS (EXACT REPLICA OF THE IMAGE)
          Image Colors & Styles:
          - CEO: Blue rounded box
          - Corporate HR: Orange rounded box
          - IT Manager: Orange rounded box
          - Interconnected with all employees: Light green rounded box
          - Department manager AA: Orange border box
          - Employees: Light green rounded box
          - Regional HR: Cyan border box
          ========================================================================= */}
      <div className="bg-slate-50/70 rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs overflow-x-auto">
        <div className="min-w-[1040px] flex items-center justify-start gap-8 py-4">
          
          {/* COLUMN 1: TOP LEADERSHIP (CEO) */}
          <div className="flex flex-col items-center justify-center shrink-0 w-44">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
              Top Leadership
            </div>
            {ceo && (
              <button
                type="button"
                onClick={() => setSelectedMemberId(ceo.id)}
                className={`w-40 h-20 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 text-center p-2 shadow-md ${
                  selectedMemberId === ceo.id
                    ? 'ring-4 ring-blue-500/40 shadow-blue-500/30 scale-105'
                    : 'hover:scale-102'
                }`}
                style={{
                  background: 'linear-gradient(180deg, #b8d5ea 0%, #8ebfe3 50%, #68a2d5 100%)',
                  border: '2px solid #3d79b8'
                }}
              >
                <span className="font-extrabold text-2xl tracking-tight text-slate-950 font-serif drop-shadow-2xs">
                  {ceo.title}
                </span>
                <span className="text-[11px] font-bold text-slate-900 mt-0.5 truncate max-w-full">
                  {ceo.name}
                </span>
              </button>
            )}
            <div className="mt-2 text-[10px] text-slate-500 text-center font-medium">
              Direct oversight of HR &amp; IT
            </div>
          </div>

          {/* ARROWS FROM CEO TO (CORPORATE HR) AND (IT MANAGER) */}
          <div className="flex flex-col justify-between h-80 shrink-0 w-10 relative">
            {/* Top branch line to Corporate HR */}
            <div className="absolute top-12 left-0 right-0 flex items-center">
              <div className="h-0.5 w-full bg-slate-800"></div>
              <div className="w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-6 border-l-slate-800 -ml-1"></div>
            </div>

            {/* Bottom branch line to IT Manager */}
            <div className="absolute bottom-12 left-0 right-0 flex items-center">
              <div className="h-0.5 w-full bg-slate-800"></div>
              <div className="w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-6 border-l-slate-800 -ml-1"></div>
            </div>

            {/* Vertical connector joining them */}
            <div className="absolute left-0 top-12 bottom-12 w-0.5 bg-slate-800"></div>
          </div>

          {/* COLUMN 2: CORPORATE HR & IT MANAGER */}
          <div className="flex flex-col justify-between h-[480px] shrink-0 w-44">
            
            {/* TOP NODE: Corporate HR */}
            <div className="space-y-1">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 text-center">
                Corporate Governance
              </div>
              {chro && (
                <button
                  type="button"
                  onClick={() => setSelectedMemberId(chro.id)}
                  className={`w-40 h-20 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 text-center p-2 shadow-md ${
                    selectedMemberId === chro.id
                      ? 'ring-4 ring-amber-500/40 shadow-amber-500/30 scale-105'
                      : 'hover:scale-102'
                  }`}
                  style={{
                    background: 'linear-gradient(180deg, #f7ba8a 0%, #f09b58 50%, #e27d32 100%)',
                    border: '2px solid #b85a1a'
                  }}
                >
                  <span className="font-extrabold text-lg text-slate-950 font-sans tracking-tight">
                    {chro.title}
                  </span>
                  <span className="text-[11px] font-bold text-slate-900 mt-0.5 truncate max-w-full">
                    {chro.name}
                  </span>
                </button>
              )}
            </div>

            {/* BOTTOM NODE: IT Manager */}
            <div className="space-y-1">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 text-center">
                System Administrator
              </div>
              {itManager && (
                <button
                  type="button"
                  onClick={() => setSelectedMemberId(itManager.id)}
                  className={`w-40 h-20 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 text-center p-2 shadow-md ${
                    selectedMemberId === itManager.id
                      ? 'ring-4 ring-amber-500/40 shadow-amber-500/30 scale-105'
                      : 'hover:scale-102'
                  }`}
                  style={{
                    background: 'linear-gradient(180deg, #f7ba8a 0%, #f09b58 50%, #e27d32 100%)',
                    border: '2px solid #b85a1a'
                  }}
                >
                  <span className="font-extrabold text-lg text-slate-950 font-sans tracking-tight">
                    {itManager.title}
                  </span>
                  <span className="text-[11px] font-bold text-slate-900 mt-0.5 truncate max-w-full">
                    {itManager.name}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* COLUMN 3: CONNECTIONS & INTERCONNECTED MESH */}
          <div className="flex flex-col justify-between h-[520px] shrink-0 w-80">
            
            {/* Top Branch from Corporate HR to (AA Department Managers) and (Regional HRs) */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between pb-1 border-b border-slate-200">
                <span className="text-[10px] font-mono font-bold text-amber-800 uppercase tracking-wider">
                  Corporate HR Branches
                </span>
                <span className="text-[10px] text-slate-400">AA &amp; Regional Chains</span>
              </div>

              {/* Addis Ababa (AA) Department Managers */}
              <div className="space-y-2">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <span>Addis Ababa (AA) Chain</span>
                  <span className="text-amber-600 font-mono text-[9px]">(Reports to Corporate HR)</span>
                </div>

                <div className="space-y-2">
                  {aaDeptManagers.map((dept) => {
                    const emps = getSubordinates(dept.id);
                    const isSelected = selectedMemberId === dept.id;

                    return (
                      <div key={dept.id} className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedMemberId(dept.id)}
                          className={`w-38 h-12 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all text-center p-1.5 shadow-xs bg-white ${
                            isSelected
                              ? 'ring-2 ring-amber-500 shadow-amber-500/20 bg-amber-50/60'
                              : 'hover:bg-slate-50'
                          }`}
                          style={{ border: '2.5px solid #f09b58' }}
                        >
                          <span className="font-extrabold text-xs text-slate-900 leading-tight">
                            {dept.title}
                          </span>
                          <span className="text-[10px] text-slate-600 truncate max-w-full">
                            {dept.name}
                          </span>
                        </button>

                        <div className="flex items-center text-slate-700">
                          <ArrowLeftRight className="w-4 h-4 text-slate-800 shrink-0" />
                        </div>

                        {/* Associated Employees */}
                        {emps.length > 0 ? (
                          emps.map((emp) => (
                            <button
                              key={emp.id}
                              type="button"
                              onClick={() => setSelectedMemberId(emp.id)}
                              className={`w-34 h-12 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all text-center p-1.5 shadow-xs ${
                                selectedMemberId === emp.id
                                  ? 'ring-2 ring-emerald-600 shadow-emerald-500/20'
                                  : 'hover:opacity-90'
                              }`}
                              style={{
                                background: 'linear-gradient(180deg, #e4f5aa 0%, #cceb88 50%, #b3dc66 100%)',
                                border: '2px solid #82b036'
                              }}
                            >
                              <span className="font-extrabold text-xs text-slate-950 leading-tight">
                                {emp.title}
                              </span>
                              <span className="text-[10px] text-slate-800 truncate max-w-full">
                                {emp.name}
                              </span>
                            </button>
                          ))
                        ) : (
                          <div
                            className="w-34 h-12 rounded-xl flex flex-col items-center justify-center text-center p-1.5 shadow-xs"
                            style={{
                              background: 'linear-gradient(180deg, #e4f5aa 0%, #cceb88 50%, #b3dc66 100%)',
                              border: '2px solid #82b036'
                            }}
                          >
                            <span className="font-extrabold text-xs text-slate-950">employees</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Regional HRs & Chains */}
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                  <span>Regional Chain of Command</span>
                  <span className="text-teal-700 font-mono text-[9px]">(Reg. HR reports to Corporate HR)</span>
                </div>

                <div className="space-y-2">
                  {regionalHrs.map((rhr) => {
                    const regionalDeptManagers = getSubordinates(rhr.id);
                    const isSelected = selectedMemberId === rhr.id;

                    return (
                      <div key={rhr.id} className="flex items-center gap-3">
                        {/* Regional HR */}
                        <button
                          type="button"
                          onClick={() => setSelectedMemberId(rhr.id)}
                          className={`w-36 h-12 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all text-center p-1.5 shadow-xs bg-white ${
                            isSelected
                              ? 'ring-2 ring-cyan-600 shadow-cyan-500/20 bg-cyan-50/60'
                              : 'hover:bg-slate-50'
                          }`}
                          style={{ border: '2.5px solid #2ea3c4' }}
                        >
                          <span className="font-extrabold text-xs text-slate-900 leading-tight">
                            {rhr.title}
                          </span>
                          <span className="text-[10px] text-slate-600 truncate max-w-full">
                            {rhr.name}
                          </span>
                        </button>

                        <div className="flex items-center text-slate-700">
                          <ArrowLeftRight className="w-4 h-4 text-slate-800 shrink-0" />
                        </div>

                        {/* Regional Department Manager & Regular Employees */}
                        {regionalDeptManagers.map((rdm) => {
                          const rEmps = getSubordinates(rdm.id);
                          return (
                            <React.Fragment key={rdm.id}>
                              <button
                                type="button"
                                onClick={() => setSelectedMemberId(rdm.id)}
                                className={`w-36 h-12 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all text-center p-1.5 shadow-xs bg-white ${
                                  selectedMemberId === rdm.id
                                    ? 'ring-2 ring-amber-500 shadow-amber-500/20 bg-amber-50/60'
                                    : 'hover:bg-slate-50'
                                }`}
                                style={{ border: '2.5px solid #f09b58' }}
                              >
                                <span className="font-extrabold text-xs text-slate-900 leading-tight">
                                  {rdm.title}
                                </span>
                                <span className="text-[10px] text-slate-600 truncate max-w-full">
                                  {rdm.name}
                                </span>
                              </button>

                              <div className="flex items-center text-slate-700">
                                <ArrowLeftRight className="w-4 h-4 text-slate-800 shrink-0" />
                              </div>

                              {rEmps.map((remp) => (
                                <button
                                  key={remp.id}
                                  type="button"
                                  onClick={() => setSelectedMemberId(remp.id)}
                                  className={`w-32 h-12 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all text-center p-1.5 shadow-xs ${
                                    selectedMemberId === remp.id
                                      ? 'ring-2 ring-emerald-600 shadow-emerald-500/20'
                                      : 'hover:opacity-90'
                                  }`}
                                  style={{
                                    background: 'linear-gradient(180deg, #e4f5aa 0%, #cceb88 50%, #b3dc66 100%)',
                                    border: '2px solid #82b036'
                                  }}
                                >
                                  <span className="font-extrabold text-xs text-slate-950 leading-tight">
                                    {remp.title}
                                  </span>
                                  <span className="text-[10px] text-slate-800 truncate max-w-full">
                                    {remp.name}
                                  </span>
                                </button>
                              ))}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom: IT Manager Interconnected with All Employees Box (Exact from picture) */}
            <div className="pt-4 border-t-2 border-dashed border-slate-300">
              <div className="flex items-center gap-3">
                <div className="flex items-center text-slate-800">
                  <ArrowLeftRight className="w-5 h-5 text-slate-900 shrink-0" />
                </div>

                <div
                  className="flex-1 p-3 rounded-2xl flex flex-col items-center justify-center text-center shadow-md cursor-pointer hover:shadow-lg transition-all"
                  style={{
                    background: 'linear-gradient(180deg, #e4f5aa 0%, #cceb88 50%, #b3dc66 100%)',
                    border: '2.5px solid #82b036'
                  }}
                  onClick={() => setSelectedMemberId('IT_MANAGER')}
                >
                  <span className="font-extrabold text-sm text-slate-950 font-sans">
                    interconnected with all employees
                  </span>
                  <span className="text-[10px] text-slate-800 mt-0.5 font-medium">
                    Manages access, fixes issues &amp; adjusts system settings based on position
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Selected Node Inspector Dossier Card */}
      {selectedMember && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4 animate-in fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-700 text-lg shrink-0">
                <User className="w-6 h-6 text-slate-600" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-lg text-slate-900">{selectedMember.title}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-800 border border-slate-200">
                    {selectedMember.chainType.replace('_', ' ')}
                  </span>
                </div>
                <div className="text-xs text-slate-500 font-medium mt-0.5">
                  Assigned Officer: <strong className="text-slate-800">{selectedMember.name}</strong> · {selectedMember.department}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {canEditStructure ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleOpenEditModal(selectedMember)}
                    className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit Position (HR / IT)</span>
                  </button>

                  {selectedMember.id !== 'CEO' && selectedMember.id !== 'CHRO' && selectedMember.id !== 'IT_MANAGER' && (
                    <button
                      type="button"
                      onClick={() => handleDeleteNode(selectedMember.id)}
                      className="px-3.5 py-2 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </>
              ) : (
                <span className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-slate-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-700" />
                  <span>Visible to All Employees</span>
                </span>
              )}
            </div>
          </div>

          {/* Chain of command path */}
          <div>
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block mb-1.5">
              Command Hierarchy Pathway (Reporting Line):
            </span>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {getChainOfCommand(selectedMember).map((step, idx, arr) => (
                <React.Fragment key={step.id}>
                  <div
                    onClick={() => setSelectedMemberId(step.id)}
                    className={`px-3 py-1.5 rounded-xl border font-bold flex items-center gap-1.5 cursor-pointer transition ${
                      step.id === selectedMember.id
                        ? 'bg-blue-900 text-white border-blue-900 shadow-2xs'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span>{step.title}</span>
                    <span className="text-[10px] opacity-75 font-normal">({step.name.split(' ')[0]})</span>
                  </div>
                  {idx < arr.length - 1 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Officer Details & Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
            <div>
              <span className="text-slate-400 text-[10px] block uppercase font-mono">Location / Hub</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{selectedMember.location}</span>
              </span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] block uppercase font-mono">Official Email</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5 truncate font-mono text-[11px]">
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{selectedMember.email}</span>
              </span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] block uppercase font-mono">Direct Telephone</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5 font-mono text-[11px]">
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{selectedMember.phone}</span>
              </span>
            </div>

            <div>
              <span className="text-slate-400 text-[10px] block uppercase font-mono">System Adjusting Rights</span>
              <span className={`font-bold mt-0.5 flex items-center gap-1 text-[11px] ${
                selectedMember.nodeType === 'IT_MANAGER' ? 'text-emerald-700' : 'text-slate-600'
              }`}>
                {selectedMember.nodeType === 'IT_MANAGER' ? (
                  <>
                    <Unlock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Full Adjusting Rights</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Read-Only Visibility</span>
                  </>
                )}
              </span>
            </div>
          </div>

          {selectedMember.notes && (
            <div className="text-xs text-slate-600 bg-blue-50/50 p-3 rounded-xl border border-blue-100 flex items-start gap-2">
              <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>{selectedMember.notes}</span>
            </div>
          )}
        </div>
      )}

      {/* =========================================================================
          MODAL: ADD NEW POSITION / HIERARCHY NODE
          Requirement: "make an access to add any new information and update"
          ========================================================================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Plus className="w-5 h-5 text-blue-700" />
                  <span>Add New Hierarchy Position</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Expand or adapt the corporate organization command tree.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAdd} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Position / Node Title</label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="e.g. Department Manager AA, Regional HR"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Assignee Officer Name</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Selamawit Tadesse"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Chain of Command</label>
                  <select
                    value={formChainType}
                    onChange={(e) => setFormChainType(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-semibold"
                  >
                    <option value="AA_CHAIN">Addis Ababa (AA) Chain</option>
                    <option value="REGIONAL_CHAIN">Regional Chain of Command</option>
                    <option value="IT_ADMIN">IT Administrator (Interconnected)</option>
                    <option value="TOP_LEADERSHIP">Top Leadership (Executive)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Reports Directly To</label>
                  <select
                    value={formParentId}
                    onChange={(e) => setFormParentId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-semibold"
                  >
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.title} ({m.name})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Department</label>
                  <input
                    type="text"
                    value={formDepartment}
                    onChange={(e) => setFormDepartment(e.target.value)}
                    placeholder="e.g. Operations & Engineering"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Branch / Location</label>
                  <input
                    type="text"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    placeholder="e.g. Addis Ababa Hub, Hawassa Hub"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Official Email</label>
                  <input
                    type="email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="officer@getasewinvestment.com"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Telephone</label>
                  <input
                    type="tel"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="+251 91 000 0000"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Role Description &amp; Notes</label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Operational responsibilities and command scope..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add to Hierarchy</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: EDIT EXISTING HIERARCHY NODE
          ========================================================= */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Edit2 className="w-5 h-5 text-blue-700" />
                  <span>Update Hierarchy Position</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Update title, assignee, and reporting supervisor.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Position / Node Title</label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Assignee Officer Name</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Chain of Command</label>
                  <select
                    value={formChainType}
                    onChange={(e) => setFormChainType(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-semibold"
                  >
                    <option value="AA_CHAIN">Addis Ababa (AA) Chain</option>
                    <option value="REGIONAL_CHAIN">Regional Chain of Command</option>
                    <option value="IT_ADMIN">IT Administrator (Interconnected)</option>
                    <option value="TOP_LEADERSHIP">Top Leadership (Executive)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Reports Directly To</label>
                  <select
                    value={formParentId}
                    onChange={(e) => setFormParentId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-semibold"
                  >
                    <option value="">None (Top Root)</option>
                    {members
                      .filter((m) => m.id !== formId)
                      .map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.title} ({m.name})
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Department</label>
                  <input
                    type="text"
                    value={formDepartment}
                    onChange={(e) => setFormDepartment(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Branch / Location</label>
                  <input
                    type="text"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Official Email</label>
                  <input
                    type="email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Telephone</label>
                  <input
                    type="tel"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Role Description &amp; Notes</label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
