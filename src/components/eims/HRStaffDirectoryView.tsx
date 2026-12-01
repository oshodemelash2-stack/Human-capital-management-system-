import React, { useState, useMemo } from 'react';
import { RegionalStaffRecord, HRManagerProfile, UserProfile } from '../../types';
import { CreateEmployeeFirstAccountModal } from './CreateEmployeeFirstAccountModal';
import {
  Users,
  Search,
  Filter,
  Building2,
  MapPin,
  Calendar,
  CreditCard,
  FileText,
  Shield,
  Phone,
  Mail,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  UserPlus,
  Download,
  X,
  ExternalLink,
  ChevronDown,
  Clock,
  Sparkles,
  Coins,
  Receipt,
  TrendingUp,
  CalendarDays,
  FileCheck2,
  Lock,
  User
} from 'lucide-react';

interface HRStaffDirectoryViewProps {
  currentHRManager: HRManagerProfile;
  staffDatabase: RegionalStaffRecord[];
  onUpdateStaff: (staff: RegionalStaffRecord[]) => void;
  onInitiateTransfer?: (staff: RegionalStaffRecord) => void;
  selectedRegionFilter: string;
  onAddDynamicUser?: (user: UserProfile) => void;
}

export const HRStaffDirectoryView: React.FC<HRStaffDirectoryViewProps> = ({
  currentHRManager,
  staffDatabase,
  onUpdateStaff,
  onInitiateTransfer,
  selectedRegionFilter,
  onAddDynamicUser
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [companyFilter, setCompanyFilter] = useState('ALL');
  const [contractTypeFilter, setContractTypeFilter] = useState('ALL');
  const [selectedStaff, setSelectedStaff] = useState<RegionalStaffRecord | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreateAccountModalOpen, setIsCreateAccountModalOpen] = useState(false);
  const [actionSuccessNotice, setActionSuccessNotice] = useState<string | null>(null);

  const [editGrade, setEditGrade] = useState('');
  const [editHardship, setEditHardship] = useState(0);
  const [editStatus, setEditStatus] = useState<RegionalStaffRecord['status']>('Active');
  const [staffDossierTab, setStaffDossierTab] = useState<
    'placement' | 'personal' | 'documents' | 'login' | 'attendance' | 'leave' | 'performance' | 'loans' | 'reimbursements'
  >('placement');

  const filteredStaff = useMemo(() => {
    return staffDatabase.filter((s) => {
      // Filter by selected region filter if not ALL
      if (selectedRegionFilter !== 'ALL') {
        const matchesRegion =
          s.region.toLowerCase().includes(selectedRegionFilter.toLowerCase()) ||
          s.branchLocation.toLowerCase().includes(selectedRegionFilter.toLowerCase());
        if (!matchesRegion) return false;
      }

      // If viewing as Regional HR and not viewing all, highlight their managed region
      if (currentHRManager.deskScope === 'REGIONAL') {
        // Allow Regional HR to view all, but defaults or filter can highlight
      }

      // Sister Company filter
      if (companyFilter !== 'ALL' && !s.sisterCompany.toLowerCase().includes(companyFilter.toLowerCase())) {
        return false;
      }

      // Contract type filter
      if (contractTypeFilter !== 'ALL' && s.contractType !== contractTypeFilter) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = s.fullName.toLowerCase().includes(q);
        const matchId = s.id.toLowerCase().includes(q);
        const matchPos = s.position.toLowerCase().includes(q);
        const matchDept = s.department.toLowerCase().includes(q);
        const matchBranch = s.branchLocation.toLowerCase().includes(q);
        return matchName || matchId || matchPos || matchDept || matchBranch;
      }

      return true;
    });
  }, [staffDatabase, selectedRegionFilter, companyFilter, contractTypeFilter, searchQuery, currentHRManager]);

  const handleOpenDossier = (staff: RegionalStaffRecord) => {
    setSelectedStaff(staff);
    setEditGrade(staff.salaryGrade);
    setEditHardship(staff.regionalHardshipAllowanceETB);
    setEditStatus(staff.status);
    setIsEditModalOpen(true);
  };

  const handleSaveStaffChanges = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStaff) return;

    const updated = staffDatabase.map((s) => {
      if (s.id === selectedStaff.id) {
        return {
          ...s,
          salaryGrade: editGrade,
          regionalHardshipAllowanceETB: Number(editHardship),
          status: editStatus,
        };
      }
      return s;
    });

    onUpdateStaff(updated);
    setSelectedStaff({
      ...selectedStaff,
      salaryGrade: editGrade,
      regionalHardshipAllowanceETB: Number(editHardship),
      status: editStatus,
    });
    setIsEditModalOpen(false);
    showNotice(`Successfully updated records for ${selectedStaff.fullName}!`);
  };

  const showNotice = (msg: string) => {
    setActionSuccessNotice(msg);
    setTimeout(() => setActionSuccessNotice(null), 4000);
  };

  return (
    <div className="space-y-6">
      {actionSuccessNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-emerald-500/50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold">{actionSuccessNotice}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
              Cross-Group Manpower Master
            </span>
            <span className="text-xs font-mono text-slate-500">
              {filteredStaff.length} / {staffDatabase.length} Personnel
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-1">
            Master Staff Directory & Regional Dossiers
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Comprehensive human resource registry across Addis Ababa HQ, Hawassa, Bahir Dar, Kality, and Modjo Logistics facilities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsCreateAccountModalOpen(true)}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 hover:from-blue-800 hover:to-indigo-950 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md hover:shadow-lg cursor-pointer transition-all"
          >
            <UserPlus className="w-4 h-4 text-blue-200" />
            <span>+ Add New Employee Account (IT / Admin Setup)</span>
          </button>

          <div className="bg-slate-100 text-slate-700 text-xs px-3 py-2 rounded-xl border border-slate-200 flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-amber-600" />
            <span>Scope: <strong className="text-slate-900">{selectedRegionFilter === 'ALL' ? 'All Group Regions' : selectedRegionFilter}</strong></span>
          </div>
        </div>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by staff name, ID (e.g. GIG-EMP-2089), title, department..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-blue-600 text-slate-900 placeholder:text-slate-400 transition-all"
            />
          </div>

          {/* Sister Company Filter */}
          <div className="md:col-span-4">
            <select
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-blue-600 text-slate-800"
            >
              <option value="ALL">All Group Companies</option>
              <option value="Getasew Ayalew">Getasew Ayalew Import & Export</option>
              <option value="Weynut">Weynut Trading PLC</option>
              <option value="PGM">PGM Sustainable Harvest PLC</option>
              <option value="Corporate">GIG Corporate HQ</option>
            </select>
          </div>

          {/* Contract Type Filter */}
          <div className="md:col-span-3">
            <select
              value={contractTypeFilter}
              onChange={(e) => setContractTypeFilter(e.target.value)}
              className="w-full text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-blue-600 text-slate-800"
            >
              <option value="ALL">All Contract Types</option>
              <option value="Permanent">Permanent Staff</option>
              <option value="Contract">Fixed-Term Contract</option>
            </select>
          </div>
        </div>
      </div>

      {/* Staff Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-200 uppercase font-mono text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Employee Dossier</th>
                <th className="py-3 px-4">Sister Company</th>
                <th className="py-3 px-4">Branch & Region</th>
                <th className="py-3 px-4">Contract & Terms</th>
                <th className="py-3 px-4">Grade & Hardship</th>
                <th className="py-3 px-4">Onboarding & Extended Info</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">HR Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStaff.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-slate-400">
                    <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-600">No personnel records match the filter.</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">Try clearing the search or changing region scope.</p>
                  </td>
                </tr>
              ) : (
                filteredStaff.map((staff) => (
                  <tr
                    key={staff.id}
                    onClick={() => handleOpenDossier(staff)}
                    className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                  >
                    {/* Employee Dossier */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                          <img
                            src={staff.avatarUrl}
                            alt={staff.fullName}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block leading-tight hover:text-blue-700">
                            {staff.fullName}
                          </span>
                          <span className="text-[11px] text-slate-500 block leading-tight">
                            {staff.position}
                          </span>
                          <span className="text-[10px] text-blue-700 font-mono mt-0.5 block">
                            {staff.id} · {staff.department}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Sister Company */}
                    <td className="py-3 px-4">
                      <span className="font-medium text-slate-800 block">
                        {staff.sisterCompany}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        Bio ID: {staff.biometricId}
                      </span>
                    </td>

                    {/* Branch & Region */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5 text-slate-800 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{staff.branchLocation}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 ml-5 block font-mono">
                        Region: {staff.region}
                      </span>
                    </td>

                    {/* Contract & Terms */}
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                          staff.contractType === 'Permanent'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {staff.contractType}
                      </span>
                      {staff.contractExpiryDate && (
                        <span className="text-[10px] text-red-600 block mt-0.5 font-mono">
                          Expires: {staff.contractExpiryDate}
                        </span>
                      )}
                      <span className="text-[10px] text-slate-400 block font-mono">
                        Since: {staff.hireDate}
                      </span>
                    </td>

                    {/* Grade & Hardship Allowance */}
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900 block font-mono">
                        {staff.salaryGrade}
                      </span>
                      <span className="text-[10px] text-slate-500 block">
                        Base: {staff.baseSalaryETB.toLocaleString()} ETB
                      </span>
                      {staff.regionalHardshipAllowanceETB > 0 && (
                        <span className="text-[10px] text-amber-700 font-semibold block">
                          +{staff.regionalHardshipAllowanceETB.toLocaleString()} ETB Hardship
                        </span>
                      )}
                    </td>

                    {/* Onboarding & Extended Info */}
                    <td className="py-3 px-4">
                      <div className="space-y-1">
                        {staff.extendedInfoStatus === 'Pending Employee Submission' ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200 font-mono">
                            <Clock className="w-3 h-3 text-amber-600" />
                            <span>Extended Info Pending</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Extended Info Complete</span>
                          </span>
                        )}
                        <span className="text-[10px] text-slate-400 block font-mono">
                          Setup: {staff.initialAccountCreatedBy || 'IT Department'}
                        </span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          staff.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : staff.status === 'On Leave'
                            ? 'bg-blue-100 text-blue-800'
                            : staff.status === 'Transfer Pending'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                        {staff.status}
                      </span>
                    </td>

                    {/* HR Action */}
                    <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenDossier(staff)}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-[11px] transition-colors cursor-pointer"
                        >
                          Dossier
                        </button>
                        {onInitiateTransfer && (
                          <button
                            onClick={() => onInitiateTransfer(staff)}
                            className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium text-[11px] transition-colors cursor-pointer"
                            title="Initiate Inter-Regional Staff Transfer"
                          >
                            Transfer
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Employee 360 Full Dossier Modal (All 9 Categories) */}
      {isEditModalOpen && selectedStaff && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-8 max-h-[92vh] flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                  <img
                    src={selectedStaff.avatarUrl}
                    alt={selectedStaff.fullName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold font-display text-slate-900">
                      {selectedStaff.fullName}
                    </h2>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {selectedStaff.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    {selectedStaff.position} · {selectedStaff.sisterCompany}
                  </p>
                  <span className="text-[10px] font-mono text-blue-700">
                    ID: {selectedStaff.id} · Biometric: {selectedStaff.biometricId} · Grade: {selectedStaff.salaryGrade}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsEditModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-800 rounded-xl hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 9 Category Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 pb-2 shrink-0 scrollbar-none text-xs font-semibold">
              {[
                { id: 'placement', label: '1. Placement & HR', icon: Building2 },
                { id: 'personal', label: '2. Personal Details', icon: User },
                { id: 'documents', label: '3. Documents', icon: FileCheck2 },
                { id: 'login', label: '4. Login Credentials', icon: Lock },
                { id: 'attendance', label: '5. Attendance Records', icon: Clock },
                { id: 'leave', label: '6. Leave Data', icon: CalendarDays },
                { id: 'performance', label: '7. Evaluations', icon: TrendingUp },
                { id: 'loans', label: '8. Loan Info', icon: Coins },
                { id: 'reimbursements', label: '9. Reimbursements', icon: Receipt }
              ].map((tab) => {
                const TabIcon = tab.icon;
                const isActive = staffDossierTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStaffDossierTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl whitespace-nowrap transition cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <TabIcon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Form & Tab Contents */}
            <form onSubmit={handleSaveStaffChanges} className="flex-1 overflow-y-auto space-y-4 text-xs pr-1">
              {/* TAB 1: PLACEMENT & COMPENSATION */}
              {staffDossierTab === 'placement' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Sister Company</span>
                      <span className="font-semibold text-slate-800">{selectedStaff.sisterCompany}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Department</span>
                      <span className="font-semibold text-slate-800">{selectedStaff.department}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Branch Location</span>
                      <span className="font-semibold text-slate-800">{selectedStaff.branchLocation} ({selectedStaff.region})</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Date of Hire</span>
                      <span className="font-semibold text-slate-800">{selectedStaff.hireDate}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Base Salary (ETB)</span>
                      <span className="font-bold text-slate-900 font-mono">ETB {selectedStaff.baseSalaryETB.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Contract Type</span>
                      <span className="font-semibold text-slate-800">{selectedStaff.contractType}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Probation Status</span>
                      <span className="font-semibold text-emerald-700">{selectedStaff.probationStatus}</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Direct Supervisor</span>
                      <span className="font-semibold text-slate-800">{selectedStaff.directSupervisor || 'Dawit Bekele (Corporate HR Officer)'}</span>
                    </div>
                  </div>

                  {/* Editable Fields by HR */}
                  <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-3">
                    <div className="text-[11px] font-bold text-indigo-950 uppercase tracking-wider font-mono">
                      HR Administration Parameters:
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-slate-600 mb-1 font-medium">Salary Grade</label>
                        <select
                          value={editGrade}
                          onChange={(e) => setEditGrade(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-mono font-semibold"
                        >
                          <option value="Grade III">Grade III</option>
                          <option value="Grade IV">Grade IV</option>
                          <option value="Grade V">Grade V</option>
                          <option value="Grade VI">Grade VI</option>
                          <option value="Grade VII">Grade VII</option>
                          <option value="Grade VIII">Grade VIII</option>
                          <option value="Grade IX">Grade IX</option>
                          <option value="Grade X">Grade X</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-slate-600 mb-1 font-medium">Regional Hardship (ETB)</label>
                        <input
                          type="number"
                          value={editHardship}
                          onChange={(e) => setEditHardship(Number(e.target.value))}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-600 mb-1 font-medium">Duty Status</label>
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value as any)}
                          className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold"
                        >
                          <option value="Active">Active</option>
                          <option value="On Leave">On Leave</option>
                          <option value="Transfer Pending">Transfer Pending</option>
                          <option value="Suspended">Suspended</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PERSONAL DETAILS */}
              {staffDossierTab === 'personal' && (
                <div className="space-y-4">
                  {/* Privacy Mandate Banner */}
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-xs text-amber-950">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-amber-700 shrink-0" />
                      <span className="font-semibold">
                        Personal Information Privacy Mandate: Nobody can edit someone's personal information except the account owner of the personal user. HR and Managers have read-only visibility into personal demographics.
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-mono text-[10px] font-bold shrink-0">
                      Owner-Editable Only
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">National ID / Kebele</span>
                      <span className="font-semibold text-slate-800 font-mono">
                        {selectedStaff.extendedDetails?.nationalIdNumber || 'ETH-ID-99281044'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Date of Birth</span>
                      <span className="font-semibold text-slate-800">
                        {selectedStaff.extendedDetails?.dateOfBirth || '1995-04-18'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Gender & Marital</span>
                      <span className="font-semibold text-slate-800">
                        {selectedStaff.extendedDetails?.gender || 'Male'} · {selectedStaff.extendedDetails?.maritalStatus || 'Single'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Blood Group</span>
                      <span className="font-semibold text-slate-800 font-mono">
                        {selectedStaff.extendedDetails?.bloodGroup || 'O+'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Mother's Name</span>
                      <span className="font-semibold text-slate-800">
                        {selectedStaff.extendedDetails?.motherName || 'Almaz Tadesse'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Personal Phone</span>
                      <span className="font-semibold text-slate-800">{selectedStaff.telephone}</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Residential Address</span>
                      <span className="font-semibold text-slate-800">
                        {selectedStaff.extendedDetails?.residentialCity || 'Addis Ababa'}, {selectedStaff.extendedDetails?.subCity || 'Bole Sub-City'}, {selectedStaff.extendedDetails?.woreda || 'Woreda 03'}, {selectedStaff.extendedDetails?.houseNumber || 'House No. 412/B'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Emergency Contact</span>
                      <span className="font-semibold text-slate-800">
                        {selectedStaff.extendedDetails?.primaryEmergencyName || 'Bethlehem Demelash'} ({selectedStaff.extendedDetails?.primaryEmergencyPhone || '+251 92 344 8109'})
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: EMPLOYEE DOCUMENTS */}
              {staffDossierTab === 'documents' && (
                <div className="space-y-3">
                  <div className="text-[11px] font-bold text-slate-700 flex items-center justify-between">
                    <span>Verified Compliance Document Repository:</span>
                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      {selectedStaff.documents?.length || 6} Files Attached
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(selectedStaff.documents || [
                      { id: '1', title: 'National Kebele Digital ID Card', category: 'National ID', fileName: 'National_ID_Copy.pdf', fileSize: '1.2 MB', status: 'Verified', verifiedBy: 'Dawit Bekele' },
                      { id: '2', title: 'Permanent Employment Contract', category: 'Employment Contract', fileName: 'GIG_Permanent_Contract.pdf', fileSize: '3.4 MB', status: 'Verified', verifiedBy: 'Corporate HR' },
                      { id: '3', title: 'University Degree Transcript', category: 'Educational Degree', fileName: 'Academic_Degree_AAU.pdf', fileSize: '2.8 MB', status: 'Verified', verifiedBy: 'Dawit Bekele' },
                      { id: '4', title: 'Pre-Employment Medical Clearance', category: 'Medical Clearance', fileName: 'Medical_Clearance.pdf', fileSize: '950 KB', status: 'Verified', verifiedBy: 'Staff Medical' },
                      { id: '5', title: 'Federal Police Forensic Clearance', category: 'Police Clearance', fileName: 'Federal_Police_Good_Conduct.pdf', fileSize: '820 KB', status: 'Verified', verifiedBy: 'Security Dept' },
                      { id: '6', title: 'Fidelity Guarantor Commitment Bond', category: 'Guarantor Form', fileName: 'Guarantor_Bond.pdf', fileSize: '1.6 MB', status: 'Verified', verifiedBy: 'Corporate Legal' }
                    ]).map((doc) => (
                      <div key={doc.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                        <div>
                          <span className="font-bold text-slate-800 block text-xs">{doc.title}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{doc.fileName} · {doc.fileSize}</span>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                          {doc.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: ACCOUNT LOGIN INFORMATION */}
              {staffDossierTab === 'login' && (
                <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Corporate Work Email</span>
                      <span className="font-semibold text-indigo-700 font-mono text-sm">{selectedStaff.email}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Username</span>
                      <span className="font-semibold text-slate-800 font-mono text-sm">{selectedStaff.email.split('@')[0]}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Temporary / Reset Password</span>
                      <span className="font-semibold text-slate-800 font-mono">{selectedStaff.initialPassword || 'gig@secure2026'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Access Level & 2FA</span>
                      <span className="font-bold text-emerald-700">Enforced & Active (Corporate OTP)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: ATTENDANCE RECORDS */}
              {staffDossierTab === 'attendance' && (
                <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Biometric Terminal ID</span>
                      <span className="font-bold text-indigo-700 font-mono">{selectedStaff.biometricId}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Assigned Shift</span>
                      <span className="font-semibold text-slate-800">
                        {selectedStaff.attendanceProfile?.assignedShift || 'Standard Day Shift (08:30 - 17:30 EAT)'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Working Days</span>
                      <span className="font-semibold text-slate-800">
                        {selectedStaff.attendanceProfile?.workingDays || 'Mon - Fri (Full), Sat (Half)'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Monthly Present Days</span>
                      <span className="font-bold text-emerald-700 text-sm">
                        {selectedStaff.attendanceProfile?.monthlyPresentDays || 22} Days
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Monthly Late Minutes</span>
                      <span className="font-semibold text-slate-800">
                        {selectedStaff.attendanceProfile?.monthlyLateMinutes || 0} Minutes
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Overtime Eligibility</span>
                      <span className="font-bold text-blue-700">Eligible (2.0x holiday rate)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: LEAVE DATA */}
              {staffDossierTab === 'leave' && (
                <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="p-3 bg-white rounded-xl border border-amber-200">
                      <span className="text-slate-400 text-[10px] uppercase block font-bold">Annual Quota</span>
                      <span className="text-lg font-black text-amber-900 font-mono">
                        {selectedStaff.leaveData?.annualLeaveQuota || 20} Days
                      </span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-emerald-200">
                      <span className="text-slate-400 text-[10px] uppercase block font-bold">Available Balance</span>
                      <span className="text-lg font-black text-emerald-700 font-mono">
                        {selectedStaff.leaveData?.annualLeaveBalance || 14} Days
                      </span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-blue-200">
                      <span className="text-slate-400 text-[10px] uppercase block font-bold">Sick Entitlement</span>
                      <span className="text-lg font-black text-blue-700 font-mono">
                        {selectedStaff.leaveData?.sickLeaveEntitlement || 180} Days
                      </span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-purple-200">
                      <span className="text-slate-400 text-[10px] uppercase block font-bold">Used This Year</span>
                      <span className="text-lg font-black text-purple-700 font-mono">
                        {selectedStaff.leaveData?.usedLeaveDays || 6} Days
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 7: PERFORMANCE EVALUATIONS */}
              {staffDossierTab === 'performance' && (
                <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Probation Rating</span>
                      <span className="font-bold text-emerald-700 text-sm">
                        {selectedStaff.performanceEvaluation?.initialProbationRating || 94} / 100
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">KPI Target Code</span>
                      <span className="font-semibold text-slate-800 font-mono">
                        {selectedStaff.performanceEvaluation?.kpiTargetCode || 'KPI-IT-2026-Q1'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Performance Grade</span>
                      <span className="font-bold text-indigo-700">
                        {selectedStaff.performanceEvaluation?.performanceGrade || 'A - Outstanding'}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Probationary Milestone Goal</span>
                      <span className="font-medium text-slate-800">
                        {selectedStaff.performanceEvaluation?.probationGoal || 'ERP infrastructure consolidation & regional VPN network stability'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Next Review Date</span>
                      <span className="font-semibold text-slate-800">
                        {selectedStaff.performanceEvaluation?.nextReviewDate || '2026-06-30'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 8: LOAN INFORMATION */}
              {staffDossierTab === 'loans' && (
                <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Active Facility</span>
                      <span className="font-semibold text-slate-800">
                        {selectedStaff.loanInformation?.loanType || 'Emergency Staff Loan'}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Principal Disbursed</span>
                      <span className="font-bold text-slate-900 font-mono">
                        ETB {(selectedStaff.loanInformation?.principalAmountETB || 35000).toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Monthly Payroll Deduction</span>
                      <span className="font-bold text-indigo-700 font-mono">
                        ETB {(selectedStaff.loanInformation?.monthlyDeductionETB || 3500).toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[10px] block uppercase font-mono">Remaining Balance</span>
                      <span className="font-bold text-rose-700 font-mono">
                        ETB {(selectedStaff.loanInformation?.remainingBalanceETB || 21000).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 9: REIMBURSEMENT RECORDS */}
              {staffDossierTab === 'reimbursements' && (
                <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 bg-white rounded-xl border border-slate-200">
                      <span className="text-slate-400 text-[10px] uppercase block font-bold">Approved YTD</span>
                      <span className="text-base font-bold text-emerald-700 font-mono">
                        ETB {(selectedStaff.reimbursementRecords?.totalApprovedYTD_ETB || 18500).toLocaleString()}
                      </span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-slate-200">
                      <span className="text-slate-400 text-[10px] uppercase block font-bold">Current Credit Balance</span>
                      <span className="text-base font-bold text-blue-700 font-mono">
                        ETB {(selectedStaff.reimbursementRecords?.currentBalanceETB || 4850).toLocaleString()}
                      </span>
                    </div>
                    <div className="p-3 bg-white rounded-xl border border-slate-200">
                      <span className="text-slate-400 text-[10px] uppercase block font-bold">Pending Claims</span>
                      <span className="text-base font-bold text-amber-700 font-mono">
                        {selectedStaff.reimbursementRecords?.pendingClaimsCount || 1} Claim
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 shrink-0">
                {onInitiateTransfer && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditModalOpen(false);
                      onInitiateTransfer(selectedStaff);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Initiate Regional Relocation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer shadow-sm transition-colors"
                  >
                    Save Dossier Updates
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create New Employee First Account Modal (IT Department / Admin Setup) */}
      {isCreateAccountModalOpen && (
        <CreateEmployeeFirstAccountModal
          isOpen={isCreateAccountModalOpen}
          onClose={() => setIsCreateAccountModalOpen(false)}
          onAccountCreated={(newStaff, newUser) => {
            onUpdateStaff([newStaff, ...staffDatabase]);
            if (onAddDynamicUser) onAddDynamicUser(newUser);
            showNotice(`First account for ${newStaff.fullName} successfully initialized by IT Department! Login credentials issued.`);
          }}
        />
      )}
    </div>
  );
};
