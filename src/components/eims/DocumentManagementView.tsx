import React, { useState, useMemo } from 'react';
import { INITIAL_DOCUMENT_ITEMS, REGIONAL_STAFF_DATABASE } from '../../data/mockData';
import { DocumentItem, DocumentCategoryType, UserProfile } from '../../types';
import {
  FolderArchive,
  FileText,
  Upload,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  Eye,
  ShieldCheck,
  Plus,
  X,
  Building2,
  Users,
  Calendar,
  Lock,
  Tag,
  Sparkles,
  FileCheck,
  CheckSquare,
  FileSpreadsheet
} from 'lucide-react';

interface DocumentManagementViewProps {
  currentUser: UserProfile;
  isAdmin?: boolean;
}

export const DocumentManagementView: React.FC<DocumentManagementViewProps> = ({
  currentUser,
  isAdmin = false
}) => {
  const [documents, setDocuments] = useState<DocumentItem[]>(INITIAL_DOCUMENT_ITEMS);
  const [selectedTimingFilter, setSelectedTimingFilter] = useState<'ALL' | 'At Joining' | 'Submitted Later'>('ALL');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('ALL');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('ALL');
  const [selectedEmployeeFilter, setSelectedEmployeeFilter] = useState<string>(isAdmin ? 'ALL' : currentUser.id);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  // Upload Document Modal
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [targetEmployeeId, setTargetEmployeeId] = useState(currentUser.id);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState<DocumentCategoryType>('Educational Degree');
  const [uploadTiming, setUploadTiming] = useState<'At Joining' | 'Submitted Later'>('Submitted Later');
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadDocNumber, setUploadDocNumber] = useState('');
  const [uploadExpiry, setUploadExpiry] = useState('');
  const [uploadNotes, setUploadNotes] = useState('');

  // Preview Modal
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null);

  const categoriesList: DocumentCategoryType[] = [
    'National ID',
    'Employment Contract',
    'Educational Degree',
    'CV / Resume',
    'Medical Clearance',
    'Police Clearance',
    'Guarantor Form',
    'Certifications',
    'Performance Appraisal',
    'Promotion Letter',
    'Disciplinary Clearance',
    'Tax & Pension Form',
    'Training Certificate'
  ];

  // Filtered documents
  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      if (selectedEmployeeFilter !== 'ALL' && doc.employeeId !== selectedEmployeeFilter) {
        return false;
      }
      if (selectedTimingFilter !== 'ALL' && doc.submissionTiming !== selectedTimingFilter) {
        return false;
      }
      if (selectedCategoryFilter !== 'ALL' && doc.category !== selectedCategoryFilter) {
        return false;
      }
      if (selectedStatusFilter !== 'ALL' && doc.status !== selectedStatusFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const mTitle = doc.title.toLowerCase().includes(q);
        const mName = doc.employeeName.toLowerCase().includes(q);
        const mCat = doc.category.toLowerCase().includes(q);
        const mFile = doc.fileName.toLowerCase().includes(q);
        const mDocNum = (doc.documentNumber || '').toLowerCase().includes(q);
        return mTitle || mName || mCat || mFile || mDocNum;
      }
      return true;
    });
  }, [
    documents,
    selectedEmployeeFilter,
    selectedTimingFilter,
    selectedCategoryFilter,
    selectedStatusFilter,
    searchQuery
  ]);

  const atJoiningCount = documents.filter((d) => d.submissionTiming === 'At Joining').length;
  const submittedLaterCount = documents.filter((d) => d.submissionTiming === 'Submitted Later').length;
  const verifiedCount = documents.filter((d) => d.status === 'Verified').length;

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadTitle.trim()) return;

    const staff = REGIONAL_STAFF_DATABASE.find((s) => s.id === targetEmployeeId) || {
      fullName: currentUser.fullName,
      department: currentUser.department
    };

    const newDoc: DocumentItem = {
      id: `DOC-ITEM-${Date.now().toString().slice(-4)}`,
      employeeId: targetEmployeeId,
      employeeName: staff.fullName,
      department: staff.department,
      title: uploadTitle,
      category: uploadCategory,
      submissionTiming: uploadTiming,
      fileName: uploadFileName || `${uploadTitle.replace(/\s+/g, '_')}.pdf`,
      fileSize: '1.5 MB',
      fileFormat: 'PDF',
      uploadedAt: new Date().toISOString().split('T')[0],
      status: isAdmin ? 'Verified' : 'Pending Verification',
      verifiedBy: isAdmin ? 'Corporate HR Document Desk' : undefined,
      verifiedAt: isAdmin ? new Date().toISOString().split('T')[0] : undefined,
      documentNumber: uploadDocNumber || `DOC-GIG-${Date.now().toString().slice(-4)}`,
      expiryDate: uploadExpiry || undefined,
      notes: uploadNotes || 'Submitted to centralized Employee Document Management System.'
    };

    setDocuments([newDoc, ...documents]);
    setIsUploadModalOpen(false);
    setUploadTitle('');
    setUploadDocNumber('');
    setUploadNotes('');
    setFeedbackNotice(`Document "${uploadTitle}" successfully added to centralized Employee Document System!`);
    setTimeout(() => setFeedbackNotice(null), 5000);
  };

  const handleVerifyDocument = (docId: string) => {
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id === docId) {
          return {
            ...d,
            status: 'Verified',
            verifiedBy: 'Corporate HR Document Desk',
            verifiedAt: new Date().toISOString().split('T')[0]
          };
        }
        return d;
      })
    );
    setFeedbackNotice('Document verified and officially stamped by Corporate HR!');
    setTimeout(() => setFeedbackNotice(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 font-mono">
              Centralized Employee Dossier &amp; DMS
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold font-mono">
              Files &amp; Documents Management
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5 flex items-center gap-2.5">
            <FolderArchive className="w-6 h-6 text-blue-700" />
            <span>Document Management System</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            The Documents section shows us the documents submitted by an employee to the organization at the time of joining or later related to the employee. It allows HR to organize, store, and keep track of all employee files and documents efficiently and compliantly in one place.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
          >
            <Upload className="w-4 h-4" />
            <span>Upload New Document</span>
          </button>
        </div>
      </div>

      {feedbackNotice && (
        <div className="p-3.5 bg-emerald-50 text-emerald-900 rounded-2xl text-xs flex items-center gap-2.5 border border-emerald-200 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{feedbackNotice}</span>
        </div>
      )}

      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">All Employee Files</span>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono mt-1">
            {documents.length}
          </div>
          <span className="text-[10px] text-slate-400">Stored at one place</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">At Time of Joining</span>
          <div className="text-2xl font-bold font-display text-blue-900 font-mono mt-1">
            {atJoiningCount}
          </div>
          <span className="text-[10px] text-slate-400">Contracts, IDs, Medical &amp; Degrees</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Submitted Later</span>
          <div className="text-2xl font-bold font-display text-purple-700 font-mono mt-1">
            {submittedLaterCount}
          </div>
          <span className="text-[10px] text-slate-400">Promotions, Certs &amp; Tax Forms</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <span className="text-xs text-slate-500 font-medium">Verified &amp; Compliant</span>
          <div className="text-2xl font-bold font-display text-emerald-700 font-mono mt-1">
            {verifiedCount} / {documents.length}
          </div>
          <span className="text-[10px] text-slate-400">Proc. 1156/2019 verified</span>
        </div>
      </div>

      {/* Timing Quick Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setSelectedTimingFilter('ALL')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            selectedTimingFilter === 'ALL'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          All Stored Documents ({documents.length})
        </button>

        <button
          onClick={() => setSelectedTimingFilter('At Joining')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            selectedTimingFilter === 'At Joining'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          📁 Submitted at Joining ({atJoiningCount})
        </button>

        <button
          onClick={() => setSelectedTimingFilter('Submitted Later')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            selectedTimingFilter === 'Submitted Later'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          📄 Submitted Later During Employment ({submittedLaterCount})
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search files by document title, employee name, document number, or category..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500 font-medium"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAdmin && (
              <select
                value={selectedEmployeeFilter}
                onChange={(e) => setSelectedEmployeeFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 cursor-pointer"
              >
                <option value="ALL">All Employees</option>
                <option value="GIG-EMP-2089">Amanuel Demelash</option>
                <option value="GIG-EMP-1044">Selamawit Tadesse</option>
                <option value="GIG-HR-0021">Dawit Bekele</option>
              </select>
            )}

            <select
              value={selectedCategoryFilter}
              onChange={(e) => setSelectedCategoryFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <option value="ALL">All Categories</option>
              {categoriesList.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <option value="ALL">All Statuses</option>
              <option value="Verified">Verified</option>
              <option value="Pending Verification">Pending Verification</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Grid / Table */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="font-bold font-display text-base text-slate-900 flex items-center gap-2">
              <span>Employee Files &amp; Documents Repository</span>
              <span className="text-xs font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
                {filteredDocs.length} Documents
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Organized records submitted at time of joining or later during tenure.
            </p>
          </div>

          <span className="text-[11px] text-slate-400 font-mono">
            Digital Archive · Sealed PDF
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-bold text-slate-900">Document Title &amp; Number</th>
                <th className="py-3 px-3 font-bold text-slate-900">Employee</th>
                <th className="py-3 px-3 font-bold text-slate-900">Category</th>
                <th className="py-3 px-3 font-bold text-slate-900">Submission Timing</th>
                <th className="py-3 px-3 font-bold text-slate-900">File Details</th>
                <th className="py-3 px-3 font-bold text-slate-900">Verification Status</th>
                <th className="py-3 px-4 font-bold text-slate-900 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredDocs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    No documents found matching the selected filter criteria.
                  </td>
                </tr>
              ) : (
                filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/60 transition-colors">
                    {/* Title */}
                    <td className="py-3.5 px-4 font-medium text-slate-900">
                      <div className="flex items-start gap-2.5">
                        <FileText className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-xs text-slate-900 block">{doc.title}</span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {doc.documentNumber || doc.id}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Employee */}
                    <td className="py-3.5 px-3">
                      <span className="font-bold text-slate-900 block">{doc.employeeName}</span>
                      <span className="text-[10px] text-slate-500">{doc.department}</span>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-800 border border-slate-200">
                        {doc.category}
                      </span>
                    </td>

                    {/* Submission Timing */}
                    <td className="py-3.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          doc.submissionTiming === 'At Joining'
                            ? 'bg-blue-50 text-blue-800 border-blue-200'
                            : 'bg-purple-50 text-purple-800 border-purple-200'
                        }`}
                      >
                        {doc.submissionTiming}
                      </span>
                    </td>

                    {/* File Details */}
                    <td className="py-3.5 px-3 font-mono text-[11px] text-slate-600">
                      <div>{doc.fileName}</div>
                      <span className="text-[10px] text-slate-400">{doc.fileSize} · {doc.uploadedAt}</span>
                    </td>

                    {/* Verification Status */}
                    <td className="py-3.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 border ${
                          doc.status === 'Verified'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : doc.status === 'Pending Verification'
                            ? 'bg-amber-50 text-amber-800 border-amber-300'
                            : 'bg-rose-50 text-rose-800 border-rose-300'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>{doc.status}</span>
                      </span>
                      {doc.verifiedBy && (
                        <span className="text-[9px] text-slate-400 block mt-0.5">
                          {doc.verifiedBy}
                        </span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setPreviewDoc(doc)}
                          className="p-1.5 hover:bg-blue-50 text-blue-700 rounded-lg transition-colors cursor-pointer"
                          title="Preview Document"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => {
                            setFeedbackNotice(`Downloading ${doc.fileName}...`);
                            setTimeout(() => setFeedbackNotice(null), 3000);
                          }}
                          className="p-1.5 hover:bg-slate-100 text-slate-600 rounded-lg transition-colors cursor-pointer"
                          title="Download Document"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>

                        {isAdmin && doc.status === 'Pending Verification' && (
                          <button
                            onClick={() => handleVerifyDocument(doc.id)}
                            className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold transition-colors cursor-pointer"
                          >
                            Verify &amp; Stamp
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

      {/* Upload Document Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Upload className="w-5 h-5 text-blue-700" />
                <h3 className="font-bold text-slate-900 text-base font-display">
                  Upload Employee File / Document
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-4 text-xs">
              {isAdmin && (
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Target Employee *</label>
                  <select
                    value={targetEmployeeId}
                    onChange={(e) => setTargetEmployeeId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-medium text-slate-800"
                  >
                    {REGIONAL_STAFF_DATABASE.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.fullName} ({s.id}) · {s.department}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Document Title *</label>
                <input
                  type="text"
                  required
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="e.g. Master Degree in Business Administration, Renewed Passport, etc."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Document Category *</label>
                  <select
                    value={uploadCategory}
                    onChange={(e) => setUploadCategory(e.target.value as DocumentCategoryType)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-medium text-slate-800"
                  >
                    {categoriesList.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Submission Timing *</label>
                  <select
                    value={uploadTiming}
                    onChange={(e) => setUploadTiming(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-medium text-slate-800"
                  >
                    <option value="At Joining">At Time of Joining</option>
                    <option value="Submitted Later">Submitted Later (During Employment)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Document Number / Ref</label>
                  <input
                    type="text"
                    value={uploadDocNumber}
                    onChange={(e) => setUploadDocNumber(e.target.value)}
                    placeholder="e.g. ETH-ID-2026-88"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Expiry Date (If Any)</label>
                  <input
                    type="date"
                    value={uploadExpiry}
                    onChange={(e) => setUploadExpiry(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Choose File (.PDF, .DOCX, .JPG) *</label>
                <input
                  type="file"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setUploadFileName(file.name);
                  }}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2 text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-900 file:text-white hover:file:bg-blue-800 cursor-pointer"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Compliance Notes &amp; Verification Remarks</label>
                <textarea
                  rows={2}
                  value={uploadNotes}
                  onChange={(e) => setUploadNotes(e.target.value)}
                  placeholder="Additional context or verification instructions..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold transition-colors cursor-pointer"
                >
                  Upload &amp; Store File
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-blue-700" />
                <h3 className="font-bold text-slate-900 text-base font-display">
                  Official Document Preview
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3 text-xs">
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Document Title</span>
                <span className="font-bold text-slate-900 text-sm">{previewDoc.title}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-slate-700">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Employee</span>
                  <span className="font-medium text-slate-800">{previewDoc.employeeName}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Department</span>
                  <span className="font-medium text-slate-800">{previewDoc.department}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Category</span>
                  <span className="font-medium text-slate-800">{previewDoc.category}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Submission Timing</span>
                  <span className="font-medium text-blue-800">{previewDoc.submissionTiming}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Document Ref</span>
                  <span className="font-mono text-slate-800">{previewDoc.documentNumber || previewDoc.id}</span>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Upload Date</span>
                  <span className="font-mono text-slate-800">{previewDoc.uploadedAt}</span>
                </div>
              </div>

              {previewDoc.notes && (
                <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold block">Verification Notes</span>
                  <p className="text-slate-700 italic mt-0.5">{previewDoc.notes}</p>
                </div>
              )}

              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-2 text-emerald-900">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-bold">
                  Status: {previewDoc.status} {previewDoc.verifiedBy ? `by ${previewDoc.verifiedBy}` : ''}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold text-xs"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setFeedbackNotice(`Downloading ${previewDoc.fileName}...`);
                  setPreviewDoc(null);
                  setTimeout(() => setFeedbackNotice(null), 3000);
                }}
                className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Sealed Copy</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
