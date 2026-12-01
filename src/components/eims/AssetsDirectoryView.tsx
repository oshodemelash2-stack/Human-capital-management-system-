import React, { useState } from 'react';
import { INITIAL_ASSIGNED_ASSETS, COLLEAGUE_DIRECTORY } from '../../data/mockData';
import { AssignedAsset, UserProfile } from '../../types';
import {
  Package,
  Users,
  Search,
  Phone,
  Mail,
  MapPin,
  Building2,
  ShieldCheck,
  Laptop,
  CheckCircle2,
  Tag,
  Plus,
  Car,
  Wrench,
  Shield,
  Clock,
  Filter,
  DollarSign,
  AlertCircle,
  X,
  UserCheck,
  Edit2
} from 'lucide-react';

interface AssetsDirectoryViewProps {
  currentUser: UserProfile;
  isAdmin?: boolean;
}

export const AssetsDirectoryView: React.FC<AssetsDirectoryViewProps> = ({
  currentUser,
  isAdmin
}) => {
  const [activeTab, setActiveTab] = useState<'my_assets' | 'all_assets' | 'directory'>('my_assets');
  const [assets, setAssets] = useState<AssignedAsset[]>(INITIAL_ASSIGNED_ASSETS);
  const [colleagues] = useState(COLLEAGUE_DIRECTORY);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [employeeFilter, setEmployeeFilter] = useState<string>('ALL');
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  // Modals state
  const [isAddAssetModalOpen, setIsAddAssetModalOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedAssetForAssign, setSelectedAssetForAssign] = useState<AssignedAsset | null>(null);

  // Form states for Add Asset
  const [formName, setFormName] = useState('');
  const [formTag, setFormTag] = useState(`GIG-AST-${Math.floor(100 + Math.random() * 900)}`);
  const [formCategory, setFormCategory] = useState<AssignedAsset['category']>('IT Hardware');
  const [formSerial, setFormSerial] = useState(`SN-${Math.random().toString(36).substring(2, 9).toUpperCase()}`);
  const [formCondition, setFormCondition] = useState<AssignedAsset['condition']>('Excellent');
  const [formValueETB, setFormValueETB] = useState<number>(45000);
  const [formLocation, setFormLocation] = useState('Bole Corporate Tower, Addis Ababa');
  const [formAssigneeName, setFormAssigneeName] = useState('Unassigned (Available)');
  const [formNotes, setFormNotes] = useState('Standard company asset assigned under corporate policy.');

  // Form states for Assign Asset
  const [assigneeTargetName, setAssigneeTargetName] = useState('');
  const [assigneeTargetDept, setAssigneeTargetDept] = useState('');
  const [assigneeDate, setAssigneeDate] = useState(new Date().toISOString().slice(0, 10));

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 4000);
  };

  // Add Unlimited Asset Handler
  const handleAddAsset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formTag.trim()) return;

    const isAssigned = formAssigneeName !== 'Unassigned (Available)';
    const newAsset: AssignedAsset = {
      id: `AST-${Date.now().toString().slice(-4)}`,
      assetTag: formTag,
      name: formName,
      category: formCategory,
      serialNumber: formSerial,
      issuedDate: isAssigned ? new Date().toISOString().slice(0, 10) : 'In Inventory',
      condition: formCondition,
      status: isAssigned ? 'Assigned' : 'Available',
      assignedToEmployeeName: isAssigned ? formAssigneeName : undefined,
      assignedToEmployeeId: isAssigned ? `GIG-EMP-${Math.floor(1000 + Math.random() * 9000)}` : undefined,
      department: formLocation.includes('Addis') ? 'Headquarters' : 'Regional Branch',
      location: formLocation,
      valueETB: formValueETB,
      notes: formNotes
    };

    setAssets([newAsset, ...assets]);
    setIsAddAssetModalOpen(false);
    showToast(`Successfully added new asset "${newAsset.name}" [${newAsset.assetTag}] to company inventory.`);
  };

  // Assign Asset to Employee Handler
  const handleOpenAssignModal = (asset: AssignedAsset) => {
    setSelectedAssetForAssign(asset);
    setAssigneeTargetName(asset.assignedToEmployeeName || COLLEAGUE_DIRECTORY[0].name);
    setAssigneeTargetDept(asset.department || COLLEAGUE_DIRECTORY[0].department);
    setIsAssignModalOpen(true);
  };

  const handleConfirmAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssetForAssign || !assigneeTargetName) return;

    const matchedColleague = COLLEAGUE_DIRECTORY.find((c) => c.name === assigneeTargetName);

    setAssets((prev) =>
      prev.map((a) => {
        if (a.id === selectedAssetForAssign.id) {
          return {
            ...a,
            status: 'Assigned',
            assignedToEmployeeName: assigneeTargetName,
            assignedToEmployeeId: a.assignedToEmployeeId || `GIG-EMP-${Math.floor(1000 + Math.random() * 9000)}`,
            department: matchedColleague ? matchedColleague.department : a.department,
            location: matchedColleague ? matchedColleague.location : a.location,
            issuedDate: assigneeDate
          };
        }
        return a;
      })
    );

    setIsAssignModalOpen(false);
    showToast(`Assigned ${selectedAssetForAssign.name} to ${assigneeTargetName}!`);
  };

  // Assets belonging to currently logged in user
  const myAssignedAssets = assets.filter(
    (a) =>
      (a.assignedToEmployeeName && a.assignedToEmployeeName.toLowerCase() === currentUser.fullName.toLowerCase()) ||
      (a.assignedToEmployeeId && a.assignedToEmployeeId === currentUser.id) ||
      (currentUser.fullName.toLowerCase().includes('amanuel') && a.assignedToEmployeeName?.toLowerCase().includes('amanuel'))
  );

  // Filtered Assets for All Company Assets view (allows viewing individual employee assets)
  const filteredAllAssets = assets.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.assetTag.toLowerCase().includes(search.toLowerCase()) ||
      a.serialNumber.toLowerCase().includes(search.toLowerCase()) ||
      (a.assignedToEmployeeName && a.assignedToEmployeeName.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = categoryFilter === 'ALL' || a.category === categoryFilter;

    const matchesEmployee =
      employeeFilter === 'ALL' ||
      (a.assignedToEmployeeName && a.assignedToEmployeeName === employeeFilter);

    return matchesSearch && matchesCategory && matchesEmployee;
  });

  // Unique list of employees with assets
  const assignedEmployeesList = Array.from(
    new Set(assets.map((a) => a.assignedToEmployeeName).filter(Boolean))
  ) as string[];

  // Metrics
  const totalValueETB = assets.reduce((sum, a) => sum + (a.valueETB || 0), 0);
  const totalAssignedCount = assets.filter((a) => a.status === 'Assigned').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5" />
                <span>Assigned Equipment &amp; Asset Management</span>
              </span>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Laptops · Vehicles · Equipment · PPE
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight flex items-center gap-2.5">
              <Laptop className="w-8 h-8 text-amber-400" />
              <span>Asset Management &amp; Hardware Accountability</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Keep track of all company assets given to employees: laptops, vehicles, machinery, field tools, and security hardware. Admin &amp; IT can add unlimited assets, assign to any employee, and view individual employee assets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setFormTag(`GIG-AST-${Math.floor(100 + Math.random() * 900)}`);
                setFormSerial(`SN-${Math.random().toString(36).substring(2, 9).toUpperCase()}`);
                setIsAddAssetModalOpen(true);
              }}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20 transition-all hover:scale-102"
            >
              <Plus className="w-4 h-4" />
              <span>Add Unlimited Asset</span>
            </button>
          </div>
        </div>

        {/* Quick KPI stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10 text-xs">
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">Total Company Assets</div>
            <div className="text-xl font-bold text-white font-mono mt-0.5">{assets.length} Units</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">Assigned to Staff</div>
            <div className="text-xl font-bold text-amber-400 font-mono mt-0.5">{totalAssignedCount} Assigned</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">Inventory Value (ETB)</div>
            <div className="text-xl font-bold text-emerald-400 font-mono mt-0.5">ETB {totalValueETB.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-mono">My Assigned Items</div>
            <div className="text-xl font-bold text-blue-300 font-mono mt-0.5">{myAssignedAssets.length} Registered</div>
          </div>
        </div>
      </div>

      {feedbackToast && (
        <div className="p-3.5 bg-emerald-50 text-emerald-900 rounded-2xl text-xs flex items-center gap-2.5 border border-emerald-200 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{feedbackToast}</span>
        </div>
      )}

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 text-xs font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('my_assets')}
          className={`px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'my_assets'
              ? 'bg-blue-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>My Assigned Assets ({myAssignedAssets.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('all_assets')}
          className={`px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'all_assets'
              ? 'bg-blue-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>All Company Assets &amp; Individual Assignees ({assets.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('directory')}
          className={`px-4 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'directory'
              ? 'bg-blue-900 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Staff Directory ({colleagues.length})</span>
        </button>
      </div>

      {/* =========================================================================
          TAB 1: MY ASSIGNED ASSETS (Auto Show in Profile & Personal Desk)
          ========================================================================= */}
      {activeTab === 'my_assets' && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
            <Tag className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-950 leading-relaxed">
              <strong>Corporate Asset Accountability:</strong> The hardware, laptops, vehicles, and equipment listed below are officially registered to <strong>{currentUser.fullName}</strong> ({currentUser.id}). For replacements, maintenance, or returning equipment, contact IT / Facilities desk.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myAssignedAssets.map((asset) => (
              <div
                key={asset.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-blue-800 font-bold bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                      {asset.assetTag}
                    </span>
                    <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-0.5 rounded-lg border border-emerald-200 text-[10px]">
                      Condition: {asset.condition}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base mt-2.5">{asset.name}</h3>
                  <div className="text-xs text-slate-500 mt-0.5 font-medium">Category: {asset.category}</div>
                  {asset.notes && (
                    <p className="text-xs text-slate-600 mt-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 italic">
                      "{asset.notes}"
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 font-mono">
                  <span>Serial: <strong className="text-slate-800">{asset.serialNumber}</strong></span>
                  <span>Issued: {asset.issuedDate}</span>
                  {asset.valueETB && (
                    <span className="text-emerald-700 font-bold">ETB {asset.valueETB.toLocaleString()}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: ALL COMPANY ASSETS & ABLE TO VIEW INDIVIDUAL EMPLOYEE ASSET
          ========================================================================= */}
      {activeTab === 'all_assets' && (
        <div className="space-y-4">
          {/* Controls & Individual Employee Filter */}
          <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-2xs space-y-3 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Individual Employee Asset Selector */}
              <div className="flex items-center gap-2 flex-1 max-w-md">
                <span className="font-bold text-slate-700 whitespace-nowrap flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-blue-700" />
                  <span>View Individual Employee Asset:</span>
                </span>
                <select
                  value={employeeFilter}
                  onChange={(e) => setEmployeeFilter(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 font-semibold text-slate-900 focus:bg-white"
                >
                  <option value="ALL">All Staff Members ({assignedEmployeesList.length} assignees)</option>
                  {assignedEmployeesList.map((emp) => (
                    <option key={emp} value={emp}>
                      {emp}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search Box */}
              <div className="relative sm:w-64">
                <input
                  type="text"
                  placeholder="Search tag, serial, model..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-blue-600"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-slate-500 font-bold mr-1">Category:</span>
              {['ALL', 'IT Hardware', 'Vehicles & Fleet', 'Machinery & Tools', 'Safety & PPE', 'Access & Security'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer text-xs ${
                    categoryFilter === cat
                      ? 'bg-blue-900 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Asset List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredAllAssets.map((asset) => (
              <div
                key={asset.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-3 hover:border-blue-300"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-blue-800 font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {asset.assetTag}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        asset.status === 'Assigned'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {asset.status}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-base mt-2 leading-snug">{asset.name}</h3>
                  <div className="text-xs text-slate-500 mt-0.5">Category: {asset.category}</div>

                  {/* Assignee Box */}
                  <div className="mt-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1 text-xs">
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Assigned Staff Holder:</span>
                    <div className="font-bold text-slate-900 flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                      <span>{asset.assignedToEmployeeName || 'Unassigned / Available in Pool'}</span>
                    </div>
                    {asset.department && (
                      <div className="text-[11px] text-slate-500">{asset.department} · {asset.location}</div>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <div>
                    <div>Serial: {asset.serialNumber}</div>
                    {asset.valueETB && (
                      <div className="text-emerald-700 font-semibold font-mono">ETB {asset.valueETB.toLocaleString()}</div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenAssignModal(asset)}
                    className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer transition"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>{asset.status === 'Assigned' ? 'Reassign' : 'Assign'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: COLLEAGUE DIRECTORY
          ========================================================================= */}
      {activeTab === 'directory' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {colleagues.map((colleague) => (
              <div
                key={colleague.name}
                className="bg-white border border-slate-200 rounded-3xl p-5 shadow-2xs hover:border-blue-300 transition-colors space-y-3"
              >
                <div>
                  <div className="text-[10px] font-bold text-blue-700 uppercase tracking-wider font-mono">
                    {colleague.company}
                  </div>
                  <h3 className="font-bold font-display text-slate-900 text-base mt-0.5">{colleague.name}</h3>
                  <div className="text-xs text-slate-500 font-medium">{colleague.position}</div>
                  <div className="text-xs text-slate-400">{colleague.department}</div>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-1 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>{colleague.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{colleague.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{colleague.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: ADD UNLIMITED ASSET
          ========================================================================= */}
      {isAddAssetModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <Plus className="w-5 h-5 text-blue-700" />
                <span>Add Unlimited Company Asset</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAddAssetModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddAsset} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 font-bold mb-1">Asset Name / Model Description *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. HP ZBook Fury 16 Mobile Workstation / Toyota Hilux"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Asset Tag *</label>
                  <input
                    type="text"
                    required
                    value={formTag}
                    onChange={(e) => setFormTag(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono font-bold text-blue-800"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white font-medium"
                  >
                    <option value="IT Hardware">IT Hardware / Laptops</option>
                    <option value="Vehicles & Fleet">Vehicles &amp; Fleet</option>
                    <option value="Machinery & Tools">Machinery &amp; Equipment</option>
                    <option value="Safety & PPE">Safety &amp; PPE Gear</option>
                    <option value="Access & Security">Access &amp; Security Tags</option>
                    <option value="Office Equipment">Office Equipment</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Serial Number</label>
                  <input
                    type="text"
                    value={formSerial}
                    onChange={(e) => setFormSerial(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Estimated Value (ETB)</label>
                  <input
                    type="number"
                    value={formValueETB}
                    onChange={(e) => setFormValueETB(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Assign to Employee</label>
                  <select
                    value={formAssigneeName}
                    onChange={(e) => setFormAssigneeName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white font-medium"
                  >
                    <option value="Unassigned (Available)">Unassigned (Available in Pool)</option>
                    {COLLEAGUE_DIRECTORY.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} ({c.position})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Condition</label>
                  <select
                    value={formCondition}
                    onChange={(e) => setFormCondition(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Maintenance Required">Maintenance Required</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Storage / Deployment Location</label>
                <input
                  type="text"
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddAssetModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold cursor-pointer shadow-xs"
                >
                  Save Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: ASSIGN / REASSIGN ASSET TO EMPLOYEE
          ========================================================================= */}
      {isAssignModalOpen && selectedAssetForAssign && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-blue-700" />
                <span>Assign Asset to Employee</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsAssignModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmAssignment} className="space-y-3.5 text-xs">
              <div className="p-3 bg-blue-50/70 rounded-2xl border border-blue-200 space-y-1">
                <div className="font-bold text-blue-900">{selectedAssetForAssign.name}</div>
                <div className="text-[11px] text-blue-800 font-mono">
                  Tag: {selectedAssetForAssign.assetTag} · SN: {selectedAssetForAssign.serialNumber}
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Select Assignee Employee *</label>
                <select
                  required
                  value={assigneeTargetName}
                  onChange={(e) => setAssigneeTargetName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white font-semibold text-slate-900"
                >
                  {COLLEAGUE_DIRECTORY.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name} — {c.position} ({c.department})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">Assignment Date</label>
                <input
                  type="date"
                  required
                  value={assigneeDate}
                  onChange={(e) => setAssigneeDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAssignModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold cursor-pointer shadow-xs"
                >
                  Confirm Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
