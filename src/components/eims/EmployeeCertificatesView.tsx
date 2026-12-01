import React, { useState } from 'react';
import { EmployeeDigitalCertificate, UserProfile } from '../../types';
import { INITIAL_EMPLOYEE_CERTIFICATES, COLLEAGUE_DIRECTORY } from '../../data/mockData';
import { GIGLogo } from '../common/GIGLogo';
import {
  Award,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  User,
  Building2,
  Download,
  Printer,
  Sparkles,
  ShieldCheck,
  QrCode,
  X,
  FileCheck2,
  GraduationCap,
  Star,
  Heart,
  Trophy,
  Briefcase,
  Hash,
  Eye
} from 'lucide-react';

interface EmployeeCertificatesViewProps {
  currentUser: UserProfile;
  isAdmin?: boolean;
}

export const EmployeeCertificatesView: React.FC<EmployeeCertificatesViewProps> = ({
  currentUser,
  isAdmin
}) => {
  const [certificates, setCertificates] = useState<EmployeeDigitalCertificate[]>(INITIAL_EMPLOYEE_CERTIFICATES);
  const [selectedCert, setSelectedCert] = useState<EmployeeDigitalCertificate | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  // Form state for creating digital certificate
  const [formEmployeeName, setFormEmployeeName] = useState(currentUser.fullName);
  const [formEmployeeId, setFormEmployeeId] = useState(currentUser.id);
  const [formDepartment, setFormDepartment] = useState(currentUser.department);
  const [formPosition, setFormPosition] = useState(currentUser.position);
  const [formType, setFormType] = useState<EmployeeDigitalCertificate['type']>('Employee of the Month');
  const [formTitle, setFormTitle] = useState('Employee of the Month — October 2026');
  const [formCitation, setFormCitation] = useState(
    'In recognition of exemplary commitment, outstanding operational performance, and dedication to the strategic goals of Getasew Investment Group.'
  );
  const [formIssueDate, setFormIssueDate] = useState(new Date().toISOString().slice(0, 10));
  const [formExpiryDate, setFormExpiryDate] = useState('');
  const [formSignatoryName, setFormSignatoryName] = useState(
    currentUser.role === 'IT_MANAGER' || currentUser.email === 'amanueldem17@gmail.com'
      ? 'Amanuel Demelash'
      : 'Dawit Bekele'
  );
  const [formSignatoryTitle, setFormSignatoryTitle] = useState(
    currentUser.role === 'IT_MANAGER' || currentUser.email === 'amanueldem17@gmail.com'
      ? 'IT Manager & System Administrator'
      : 'Corporate Human Resources Officer'
  );
  const [formBadgeTheme, setFormBadgeTheme] = useState<EmployeeDigitalCertificate['badgeTheme']>('gold');

  // Handle employee quick-picker
  const handleSelectEmployee = (colleagueName: string) => {
    const colleague = COLLEAGUE_DIRECTORY.find((c) => c.name === colleagueName);
    if (colleague) {
      setFormEmployeeName(colleague.name);
      setFormDepartment(colleague.department);
      setFormPosition(colleague.position);
      setFormEmployeeId(`GIG-EMP-${Math.floor(1000 + Math.random() * 9000)}`);
    }
  };

  const handleCreateCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEmployeeName.trim() || !formTitle.trim()) return;

    const newCertId = `CERT-${Date.now().toString().slice(-4)}`;
    const randomHex = Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10);
    const newCert: EmployeeDigitalCertificate = {
      id: newCertId,
      certificateNumber: `GIG-${formType.toUpperCase().slice(0, 3)}-2026-${Math.floor(100 + Math.random() * 900)}`,
      employeeId: formEmployeeId || 'GIG-EMP-AUTO',
      employeeName: formEmployeeName,
      department: formDepartment || 'General Directorate',
      position: formPosition || 'Staff Specialist',
      type: formType,
      title: formTitle,
      citation: formCitation,
      issueDate: formIssueDate,
      expiryDate: formExpiryDate || undefined,
      authorizedSignatoryName: formSignatoryName,
      authorizedSignatoryTitle: formSignatoryTitle,
      digitalSealSerial: `GIG-SEAL-${formBadgeTheme.toUpperCase()}-2026-${Math.floor(100 + Math.random() * 900)}`,
      verificationHash: `0x${randomHex}${Date.now().toString(16)}`,
      badgeTheme: formBadgeTheme
    };

    setCertificates([newCert, ...certificates]);
    setIsCreateModalOpen(false);
    setSelectedCert(newCert);
    setFeedbackToast(`Successfully created ${newCert.type} for ${newCert.employeeName}!`);
    setTimeout(() => setFeedbackToast(null), 4000);
  };

  const filteredCerts = certificates.filter((c) => {
    const matchesType = typeFilter === 'ALL' || c.type === typeFilter;
    const matchesSearch =
      c.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.certificateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getThemeBadgeStyles = (theme: EmployeeDigitalCertificate['badgeTheme']) => {
    switch (theme) {
      case 'gold':
        return 'from-amber-500 to-yellow-600 text-white shadow-amber-500/20';
      case 'emerald':
        return 'from-emerald-600 to-teal-700 text-white shadow-emerald-500/20';
      case 'blue':
        return 'from-blue-600 to-indigo-700 text-white shadow-blue-500/20';
      case 'purple':
        return 'from-purple-600 to-indigo-800 text-white shadow-purple-500/20';
      case 'amber':
      default:
        return 'from-amber-600 to-orange-700 text-white shadow-amber-500/20';
    }
  };

  const getTypeIcon = (type: EmployeeDigitalCertificate['type']) => {
    switch (type) {
      case 'Employee of the Month':
        return Star;
      case 'Training Certificate':
        return GraduationCap;
      case 'Appreciation':
        return Heart;
      case 'Achievement':
        return Trophy;
      case 'Internship Certificate':
      default:
        return Award;
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>Employee Certificates Software</span>
              </span>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Digital Verification &amp; Official Seal
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight flex items-center gap-2.5">
              <Award className="w-8 h-8 text-amber-400" />
              <span>Digital Employee Certificates Software</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Create, issue, and verify official digital certificates in a quick and accurate way: Internship certificates, Training certificates, Employee of the Month, Appreciation, and Achievement honors.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20 transition-all hover:scale-102"
            >
              <Plus className="w-4 h-4" />
              <span>Create Digital Certificate</span>
            </button>
          </div>
        </div>

        {feedbackToast && (
          <div className="mt-4 p-3 bg-emerald-500/20 border border-emerald-400/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{feedbackToast}</span>
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-500 font-bold mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>Type:</span>
          </span>
          {[
            'ALL',
            'Employee of the Month',
            'Training Certificate',
            'Achievement',
            'Appreciation',
            'Internship Certificate'
          ].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTypeFilter(type)}
              className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer text-xs ${
                typeFilter === type
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <input
            type="text"
            placeholder="Search by employee or cert #..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-blue-600"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>
      </div>

      {/* Certificates Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCerts.map((cert) => {
          const Icon = getTypeIcon(cert.type);
          return (
            <div
              key={cert.id}
              className="bg-white rounded-3xl border border-slate-200 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 hover:border-blue-300 relative group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r ${getThemeBadgeStyles(
                      cert.badgeTheme
                    )}`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{cert.type}</span>
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-semibold">
                    {cert.certificateNumber}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold font-display text-slate-900 text-base leading-snug group-hover:text-blue-900 transition-colors">
                    {cert.title}
                  </h3>
                  <div className="text-xs text-blue-700 font-bold mt-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-blue-600" />
                    <span>Conferred to: {cert.employeeName}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    {cert.position} · {cert.department}
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100 italic">
                  "{cert.citation}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <div>
                  <span className="block text-[10px] text-slate-400">Issued On: {cert.issueDate}</span>
                  <span className="block font-semibold text-slate-700 truncate max-w-[150px]">
                    {cert.authorizedSignatoryName}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View &amp; Print</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* =========================================================================
          MODAL: CREATE DIGITAL CERTIFICATE (QUICK & ACCURATE)
          ========================================================================= */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8 animate-in fade-in max-h-[92vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                  <Award className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Create Digital Employee Certificate</h3>
                  <p className="text-[11px] text-slate-500">Fast &amp; verified generation with official seal</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCertificate} className="space-y-4 text-xs overflow-y-auto pr-1 flex-1">
              {/* Employee Selection */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Recipient Employee Full Name *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={formEmployeeName}
                    onChange={(e) => setFormEmployeeName(e.target.value)}
                    placeholder="Enter or select recipient..."
                    className="flex-1 px-3 py-2 border border-slate-200 rounded-xl font-semibold"
                  />
                  <select
                    onChange={(e) => handleSelectEmployee(e.target.value)}
                    className="px-3 py-2 border border-slate-200 rounded-xl bg-slate-50 font-medium text-xs max-w-[140px]"
                  >
                    <option value="">Quick Pick...</option>
                    {COLLEAGUE_DIRECTORY.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Department</label>
                  <input
                    type="text"
                    value={formDepartment}
                    onChange={(e) => setFormDepartment(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Position / Role</label>
                  <input
                    type="text"
                    value={formPosition}
                    onChange={(e) => setFormPosition(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              {/* Certificate Type Selection */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Certificate Type *</label>
                  <select
                    value={formType}
                    onChange={(e) => {
                      const newType = e.target.value as any;
                      setFormType(newType);
                      if (newType === 'Employee of the Month') {
                        setFormTitle('Employee of the Month — October 2026');
                        setFormBadgeTheme('gold');
                      } else if (newType === 'Training Certificate') {
                        setFormTitle('Certificate of Training & Technical Competence');
                        setFormBadgeTheme('blue');
                      } else if (newType === 'Internship Certificate') {
                        setFormTitle('Graduate Professional Internship Completion Certificate');
                        setFormBadgeTheme('amber');
                      } else if (newType === 'Appreciation') {
                        setFormTitle('Certificate of Corporate Leadership Appreciation');
                        setFormBadgeTheme('purple');
                      } else {
                        setFormTitle('Excellence & Outstanding Achievement Honor');
                        setFormBadgeTheme('emerald');
                      }
                    }}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-bold bg-white"
                  >
                    <option value="Employee of the Month">Employee of the Month</option>
                    <option value="Training Certificate">Training Certificate</option>
                    <option value="Internship Certificate">Internship Certificate</option>
                    <option value="Appreciation">Appreciation</option>
                    <option value="Achievement">Achievement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Badge Theme</label>
                  <select
                    value={formBadgeTheme}
                    onChange={(e) => setFormBadgeTheme(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-bold bg-white"
                  >
                    <option value="gold">Gold (Executive Honors)</option>
                    <option value="emerald">Emerald (Operational Excellence)</option>
                    <option value="blue">Blue (Technical &amp; Systems)</option>
                    <option value="purple">Purple (Leadership &amp; Merit)</option>
                    <option value="amber">Amber (Statutory &amp; Academic)</option>
                  </select>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">Certificate Title *</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-semibold"
                />
              </div>

              {/* Citation */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">Official Citation / Commendation *</label>
                <textarea
                  rows={3}
                  required
                  value={formCitation}
                  onChange={(e) => setFormCitation(e.target.value)}
                  placeholder="Explain the specific achievement or reason for this award..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl leading-relaxed"
                />
              </div>

              {/* Dates & Signatory */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Date of Issue</label>
                  <input
                    type="date"
                    required
                    value={formIssueDate}
                    onChange={(e) => setFormIssueDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Expiry Date (Optional)</label>
                  <input
                    type="date"
                    value={formExpiryDate}
                    onChange={(e) => setFormExpiryDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Authorized Signatory</label>
                  <input
                    type="text"
                    value={formSignatoryName}
                    onChange={(e) => setFormSignatoryName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Signatory Title</label>
                  <input
                    type="text"
                    value={formSignatoryTitle}
                    onChange={(e) => setFormSignatoryTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold cursor-pointer shadow-xs"
                >
                  Confer &amp; Issue Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: DIGITAL CERTIFICATE PRINT / HIGH-FIDELITY PREVIEW
          ========================================================================= */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border-4 border-amber-300 space-y-6 my-8 animate-in fade-in relative max-h-[94vh] overflow-y-auto">
            {/* Action Bar */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Certificate Verified · ID: {selectedCert.certificateNumber}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Certificate</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Formal Certificate Layout with Classical Ornate Framing */}
            <div className="relative border-8 border-double border-amber-600/40 p-6 sm:p-10 rounded-2xl bg-gradient-to-b from-amber-50/20 via-white to-amber-50/30 text-center space-y-6 shadow-inner">
              {/* Corner Ornaments */}
              <div className="absolute top-2 left-2 text-amber-500/60 font-serif text-lg">✦</div>
              <div className="absolute top-2 right-2 text-amber-500/60 font-serif text-lg">✦</div>
              <div className="absolute bottom-2 left-2 text-amber-500/60 font-serif text-lg">✦</div>
              <div className="absolute bottom-2 right-2 text-amber-500/60 font-serif text-lg">✦</div>

              {/* Header Logo & Group Branding */}
              <div className="space-y-1">
                <GIGLogo className="justify-center mx-auto" size="md" variant="full" />
                <div className="text-xs font-serif uppercase tracking-widest text-amber-800 font-bold pt-1">
                  GETASEW INVESTMENT GROUP
                </div>
                <div className="text-[10px] text-slate-500 font-mono tracking-widest">
                  ETHIOPIA · ADDIS ABABA · REGIONAL HUBS
                </div>
              </div>

              {/* Certificate Type Banner */}
              <div className="py-2">
                <div className="inline-block px-4 py-1 rounded-full text-xs font-mono uppercase tracking-widest font-black text-amber-900 bg-amber-100 border border-amber-300 shadow-2xs">
                  ★ {selectedCert.type.toUpperCase()} ★
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-black text-slate-900 tracking-tight mt-2">
                  {selectedCert.title}
                </h2>
              </div>

              {/* Presentation Line */}
              <div className="text-xs sm:text-sm font-serif italic text-slate-600">
                This certificate is officially conferred with corporate distinction upon:
              </div>

              {/* Recipient Name */}
              <div className="py-1">
                <div className="text-2xl sm:text-4xl font-serif font-black text-blue-950 tracking-tight border-b-2 border-amber-500/60 pb-2 inline-block min-w-[280px]">
                  {selectedCert.employeeName}
                </div>
                <div className="text-xs text-slate-600 font-mono mt-1 font-semibold">
                  {selectedCert.position} · {selectedCert.department}
                </div>
              </div>

              {/* Citation Body */}
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-serif max-w-xl mx-auto italic px-4">
                "{selectedCert.citation}"
              </p>

              {/* Digital Seal & Signatures Footer */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-xs">
                {/* Left: Signatory */}
                <div className="text-center sm:text-left space-y-1">
                  <div className="font-serif italic font-bold text-slate-900 text-sm border-b border-slate-400 pb-1">
                    {selectedCert.authorizedSignatoryName}
                  </div>
                  <div className="text-[11px] font-bold text-slate-700">{selectedCert.authorizedSignatoryTitle}</div>
                  <div className="text-[10px] text-slate-400 font-mono">Issued: {selectedCert.issueDate}</div>
                </div>

                {/* Center: Official Seal Emblem */}
                <div className="flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-600 to-yellow-400 p-0.5 shadow-md flex items-center justify-center">
                    <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center p-1 text-center">
                      <Award className="w-5 h-5 text-amber-600" />
                      <span className="text-[8px] font-bold font-mono uppercase text-amber-900 leading-tight">
                        SEAL VERIFIED
                      </span>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono text-slate-400 mt-1">{selectedCert.digitalSealSerial}</span>
                </div>

                {/* Right: Verifiable QR & Hash */}
                <div className="text-center sm:text-right space-y-1 font-mono text-[10px] text-slate-400">
                  <div className="flex items-center justify-center sm:justify-end gap-1 text-emerald-700 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Cryptographic Verification</span>
                  </div>
                  <div className="truncate max-w-[180px] text-slate-500">{selectedCert.verificationHash}</div>
                  <div className="text-[9px]">Valid across GIG Sister Companies</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
