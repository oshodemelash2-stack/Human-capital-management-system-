import React, { useState } from 'react';
import {
  RegionalRecruitmentVacancy,
  InternshipOpportunity,
  HRManagerProfile,
} from '../../types';
import { INITIAL_INTERNSHIP_OPPORTUNITIES } from '../../data/mockData';
import {
  Briefcase,
  MapPin,
  Plus,
  CheckCircle2,
  ArrowRight,
  GraduationCap,
  X,
  Award,
} from 'lucide-react';

interface HRRecruitmentPipelineViewProps {
  currentHRManager: HRManagerProfile;
  vacancies: RegionalRecruitmentVacancy[];
  onUpdateVacancies: (vacancies: RegionalRecruitmentVacancy[]) => void;
  selectedRegionFilter: string;
  isAdmin?: boolean;
}

export const HRRecruitmentPipelineView: React.FC<HRRecruitmentPipelineViewProps> = ({
  currentHRManager,
  vacancies,
  onUpdateVacancies,
  isAdmin = true,
}) => {
  const [activeTab, setActiveTab] = useState<'vacancies' | 'internships'>('vacancies');
  const [internships, setInternships] = useState<InternshipOpportunity[]>(
    INITIAL_INTERNSHIP_OPPORTUNITIES
  );
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('Getasew Ayalew Import and Export');
  const [newBranch, setNewBranch] = useState('Bahir Dar 40,000 M² Complex');
  const [newOpenings, setNewOpenings] = useState(2);
  const [newGrade, setNewGrade] = useState('Grade VI');
  const [notice, setNotice] = useState<string | null>(null);

  // Internship Modal
  const [isInternshipModalOpen, setIsInternshipModalOpen] = useState(false);
  const [intTitle, setIntTitle] = useState('');
  const [intDept, setIntDept] = useState('Information Technology & Systems');
  const [intCompany, setIntCompany] = useState('Getasew Investment Group Corporate');
  const [intBranch, setIntBranch] = useState('Corporate HQ Tower, Addis Ababa');
  const [intDuration, setIntDuration] = useState(6);
  const [intStipend, setIntStipend] = useState(6500);
  const [intSlots, setIntSlots] = useState(2);
  const [intUniversities, setIntUniversities] = useState(
    'Addis Ababa University (AAU), AASTU'
  );
  const [intDescription, setIntDescription] = useState('');

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 4000);
  };

  const handleAdvanceStatus = (vacancyId: string) => {
    const updated = vacancies.map((v) => {
      if (v.id === vacancyId) {
        let nextStatus: RegionalRecruitmentVacancy['status'] = 'Shortlisting';
        if (v.status === 'Open') nextStatus = 'Shortlisting';
        else if (v.status === 'Shortlisting') nextStatus = 'Regional Interviews';
        else if (v.status === 'Regional Interviews') nextStatus = 'Corporate Offer Clearance';
        else if (v.status === 'Corporate Offer Clearance') nextStatus = 'Closed';

        return { ...v, status: nextStatus };
      }
      return v;
    });

    onUpdateVacancies(updated);
    showNotice('Recruitment stage updated!');
  };

  const handleCreateVacancy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created: RegionalRecruitmentVacancy = {
      id: `VAC-2026-${Math.floor(100 + Math.random() * 900)}`,
      title: newTitle,
      sisterCompany: newCompany,
      branchLocation: newBranch,
      department: 'Operations & Technical',
      openingsCount: Number(newOpenings),
      applicantsCount: 0,
      postedDate: new Date().toISOString().split('T')[0],
      deadline: '2026-11-15',
      salaryGrade: newGrade,
      status: 'Open',
      regionalLead: `${currentHRManager.fullName} (${currentHRManager.position})`,
    };

    onUpdateVacancies([created, ...vacancies]);
    setIsModalOpen(false);
    setNewTitle('');
    showNotice('Regional job requisition posted successfully!');
  };

  const handleCreateInternship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!intTitle.trim()) return;

    const created: InternshipOpportunity = {
      id: `INT-2026-${Math.floor(10 + Math.random() * 89)}`,
      title: intTitle.trim(),
      department: intDept,
      sisterCompany: intCompany,
      branchLocation: intBranch,
      durationMonths: Number(intDuration) || 4,
      monthlyStipendETB: Number(intStipend) || 5000,
      slotsAvailable: Number(intSlots) || 2,
      applicantsCount: 0,
      targetUniversities: intUniversities
        .split(',')
        .map((u) => u.trim())
        .filter(Boolean),
      mentorName: currentHRManager.fullName,
      deadline: '2026-12-15',
      status: 'Open for Applications',
      certificateEligible: true,
      description:
        intDescription.trim() ||
        'Structured university industrial attachment with formal mentorship and completion certification.',
    };

    setInternships([created, ...internships]);
    setIsInternshipModalOpen(false);
    setIntTitle('');
    setIntDescription('');
    showNotice(`Internship track "${created.title}" published!`);
  };

  const handleApplyOrRefer = (id: string, title: string) => {
    if (appliedIds.includes(id)) return;
    setAppliedIds((prev) => [...prev, id]);
    setInternships((prev) =>
      prev.map((i) => (i.id === id ? { ...i, applicantsCount: i.applicantsCount + 1 } : i))
    );
    showNotice(`Referral / internal application submitted for "${title}".`);
  };

  return (
    <div className="space-y-6">
      {notice && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-emerald-500/50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-semibold">{notice}</span>
        </div>
      )}

      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
              Recruitment &amp; Career Opportunities
            </span>
            <span className="text-xs font-mono text-slate-500">
              {vacancies.length} Vacancies · {internships.length} Internship Tracks
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-1">
            Job Vacancies &amp; Internship Opportunities
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Coordinate regional hiring requisitions, internal referrals, and university internship placements across GIG hubs.
          </p>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsInternshipModalOpen(true)}
              className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4 text-amber-400" />
              <span>Post Internship</span>
            </button>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Vacancy</span>
            </button>
          </div>
        )}
      </div>

      {/* Segmented Switcher */}
      <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('vacancies')}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
            activeTab === 'vacancies'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Recruitment &amp; Job Vacancies ({vacancies.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('internships')}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
            activeTab === 'internships'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Internship Opportunities ({internships.length})</span>
        </button>
      </div>

      {/* TAB 1: JOB VACANCIES */}
      {activeTab === 'vacancies' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {vacancies.map((v) => (
            <div
              key={v.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4 hover:border-slate-300 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="font-mono text-xs text-slate-400 font-bold">{v.id}</span>
                  <h3 className="font-bold text-base text-slate-900 leading-snug">{v.title}</h3>
                  <span className="text-xs text-slate-500 font-medium block">
                    {v.sisterCompany} · {v.department}
                  </span>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                    v.status === 'Open'
                      ? 'bg-blue-100 text-blue-800'
                      : v.status === 'Shortlisting'
                      ? 'bg-purple-100 text-purple-800'
                      : v.status === 'Regional Interviews'
                      ? 'bg-amber-100 text-amber-800'
                      : v.status === 'Corporate Offer Clearance'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {v.status}
                </span>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-600" />
                    <span>Location:</span>
                  </span>
                  <span className="font-semibold text-slate-800">{v.branchLocation}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Openings:</span>
                  <span className="font-bold text-slate-900 font-mono">{v.openingsCount} Positions</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Candidate Pipeline:</span>
                  <span className="font-bold text-blue-700 font-mono">{v.applicantsCount} Applicants</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Salary Grade:</span>
                  <span className="font-mono text-slate-800">{v.salaryGrade}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Application Deadline:</span>
                  <span className="font-mono text-red-600 font-semibold">{v.deadline}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                <span className="text-slate-400 text-[11px]">
                  Regional Lead: <strong className="text-slate-700">{v.regionalLead}</strong>
                </span>

                {isAdmin ? (
                  v.status !== 'Closed' && (
                    <button
                      type="button"
                      onClick={() => handleAdvanceStatus(v.id)}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <span>Advance Pipeline</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    disabled={appliedIds.includes(v.id)}
                    onClick={() => handleApplyOrRefer(v.id, v.title)}
                    className="px-3 py-1.5 rounded-xl bg-blue-900 hover:bg-blue-800 disabled:bg-emerald-600 text-white font-bold text-xs cursor-pointer"
                  >
                    {appliedIds.includes(v.id) ? 'Applied / Referred' : 'Apply / Refer Candidate'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: INTERNSHIP OPPORTUNITIES */}
      {activeTab === 'internships' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {internships.map((intern) => (
            <div
              key={intern.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-blue-700">
                      {intern.id}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 leading-snug mt-0.5">
                      {intern.title}
                    </h3>
                    <span className="text-xs text-slate-500 block mt-0.5">
                      {intern.sisterCompany} · {intern.department}
                    </span>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                      intern.status === 'Open for Applications'
                        ? 'bg-emerald-100 text-emerald-800'
                        : intern.status === 'Interviewing'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {intern.status}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{intern.description}</p>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Hub Location:</span>
                    <span className="font-semibold text-slate-800 text-right">{intern.branchLocation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Duration &amp; Slots:</span>
                    <span className="font-mono font-bold text-slate-900">
                      {intern.durationMonths} Months · {intern.slotsAvailable} Slots
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Monthly Stipend:</span>
                    <span className="font-mono font-bold text-emerald-700 tabular-nums">
                      ETB {intern.monthlyStipendETB.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Applicants / Deadline:</span>
                    <span className="font-mono text-slate-800">
                      {intern.applicantsCount} · {intern.deadline}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {intern.targetUniversities.map((u) => (
                    <span
                      key={u}
                      className="text-[10px] font-medium bg-blue-50 text-blue-900 border border-blue-200 px-2 py-0.5 rounded-lg"
                    >
                      {u}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-amber-600" />
                  <span>{intern.certificateEligible ? 'Certificate Eligible' : 'No Cert'}</span>
                </span>
                <button
                  type="button"
                  disabled={appliedIds.includes(intern.id)}
                  onClick={() => handleApplyOrRefer(intern.id, intern.title)}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 disabled:bg-emerald-600 text-white rounded-xl font-bold text-xs cursor-pointer"
                >
                  {appliedIds.includes(intern.id) ? 'Candidate Referred' : 'Refer / Apply'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Vacancy Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">
                Post New Regional Job Requisition
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateVacancy} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Job Title</label>
                <input
                  required
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Regional Quality Inspector or Heavy Equipment Driver"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Sister Company</label>
                <select
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
                >
                  <option value="Getasew Ayalew Import and Export">Getasew Ayalew Import and Export</option>
                  <option value="Weynut Trading PLC">Weynut Trading PLC</option>
                  <option value="PGM Sustainable Harvest Marketing PLC">PGM Sustainable Harvest Marketing PLC</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Branch Location</label>
                  <select
                    value={newBranch}
                    onChange={(e) => setNewBranch(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
                  >
                    <option value="Bahir Dar 40,000 M² Complex">Bahir Dar Hub (Amhara)</option>
                    <option value="Hawassa Regional Office, Sidama">Hawassa Hub (Sidama)</option>
                    <option value="Kality Edible Oil Refinery">Kality Plants (Oromia/AA)</option>
                    <option value="Corporate HQ Tower, Addis Ababa">Corporate HQ (Addis Ababa)</option>
                    <option value="Modjo Cargo Depot / Galafi Corridor">Modjo Cargo Depot</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Number of Openings</label>
                  <input
                    type="number"
                    min={1}
                    value={newOpenings}
                    onChange={(e) => setNewOpenings(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Salary Grade</label>
                <input
                  type="text"
                  value={newGrade}
                  onChange={(e) => setNewGrade(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm"
                >
                  Publish Regional Requisition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* New Internship Modal */}
      {isInternshipModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">
                Post Internship Opportunity
              </h3>
              <button
                type="button"
                onClick={() => setIsInternshipModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateInternship} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Internship Track Title *</label>
                <input
                  required
                  type="text"
                  value={intTitle}
                  onChange={(e) => setIntTitle(e.target.value)}
                  placeholder="e.g. Industrial Refinery Automation Internship"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Department</label>
                  <input
                    type="text"
                    value={intDept}
                    onChange={(e) => setIntDept(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Sister Company</label>
                  <input
                    type="text"
                    value={intCompany}
                    onChange={(e) => setIntCompany(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Duration (Months)</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={intDuration}
                    onChange={(e) => setIntDuration(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Stipend (ETB)</label>
                  <input
                    type="number"
                    min={0}
                    value={intStipend}
                    onChange={(e) => setIntStipend(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Slots</label>
                  <input
                    type="number"
                    min={1}
                    value={intSlots}
                    onChange={(e) => setIntSlots(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Target Universities (Comma-separated)</label>
                <input
                  type="text"
                  value={intUniversities}
                  onChange={(e) => setIntUniversities(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Program Scope &amp; Learning Outcomes</label>
                <textarea
                  rows={2}
                  value={intDescription}
                  onChange={(e) => setIntDescription(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsInternshipModalOpen(false)}
                  className="px-4 py-2 text-slate-600 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl cursor-pointer"
                >
                  Publish Internship
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

