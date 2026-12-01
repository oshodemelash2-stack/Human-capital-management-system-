import React, { useState } from 'react';
import { INITIAL_REPORTS } from '../../data/mockData';
import { WorkReport, UserProfile } from '../../types';
import {
  ClipboardList,
  Plus,
  Bell,
  CheckCircle2,
  Send,
  Eye,
  BarChart3,
  CalendarDays,
  Check,
  X
} from 'lucide-react';

interface ReportSubmissionViewProps {
  currentUser: UserProfile;
  isAdmin?: boolean;
  reports?: WorkReport[];
  onUpdateReports?: (reports: WorkReport[]) => void;
}

type ReportFilterTab = 'ALL' | 'Daily' | 'Weekly' | 'Monthly' | 'ANALYTICS';

export const ReportSubmissionView: React.FC<ReportSubmissionViewProps> = ({
  currentUser,
  isAdmin = false,
  reports: externalReports,
  onUpdateReports,
}) => {
  const [internalReports, setInternalReports] = useState<WorkReport[]>(INITIAL_REPORTS);
  const reports = externalReports ?? internalReports;
  const updateReports = (updater: WorkReport[] | ((prev: WorkReport[]) => WorkReport[])) => {
    const next = typeof updater === 'function' ? updater(reports) : updater;
    setInternalReports(next);
    if (onUpdateReports) {
      onUpdateReports(next);
    }
  };
  const [activeFilterTab, setActiveFilterTab] = useState<ReportFilterTab>('ALL');
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [selectedReportView, setSelectedReportView] = useState<WorkReport | null>(null);
  const [reviewCommentDraft, setReviewCommentDraft] = useState('');

  // Form State
  const [reportType, setReportType] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Quarterly Project'>('Weekly');
  const [periodDate, setPeriodDate] = useState('Week Ending October 18, 2026');
  const [executiveSummary, setExecutiveSummary] = useState('');
  const [achievementsText, setAchievementsText] = useState('');
  const [challenges, setChallenges] = useState('');
  const [nextPlan, setNextPlan] = useState('');

  // Reminder toggle
  const [remainderEnabled, setRemainderEnabled] = useState(true);

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!executiveSummary.trim()) return;

    const achievementsList = achievementsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const newReport: WorkReport = {
      id: `REP-${Date.now().toString().slice(-5)}`,
      employeeId: currentUser.id,
      employeeName: currentUser.fullName,
      department: currentUser.department,
      reportType,
      periodDate,
      executiveSummary,
      keyAchievements:
        achievementsList.length > 0 ? achievementsList : ['Routine operational duties executed.'],
      challengesEncountered: challenges || 'None encountered during this reporting window.',
      planForNextPeriod: nextPlan || 'Continue standard operational schedule.',
      submittedAt: new Date().toLocaleString() + ' EAT',
      status: 'Submitted',
      managerComments: 'Awaiting Department Manager review.',
    };

    updateReports([newReport, ...reports]);
    setIsSubmitModalOpen(false);
    setExecutiveSummary('');
    setAchievementsText('');
    setChallenges('');
    setNextPlan('');
  };

  const handleApproveReview = (repId: string) => {
    const comment = reviewCommentDraft.trim() || `Reviewed and endorsed by ${currentUser.fullName}.`;
    updateReports((prev) =>
      prev.map((r) =>
        r.id === repId
          ? {
              ...r,
              status: 'Reviewed',
              managerComments: comment,
            }
          : r
      )
    );
    if (selectedReportView?.id === repId) {
      setSelectedReportView((prev) =>
        prev ? { ...prev, status: 'Reviewed', managerComments: comment } : null
      );
    }
    setReviewCommentDraft('');
  };

  const dailyCount = reports.filter((r) => r.reportType === 'Daily').length;
  const weeklyCount = reports.filter((r) => r.reportType === 'Weekly').length;
  const monthlyCount = reports.filter((r) => r.reportType === 'Monthly').length;
  const reviewedCount = reports.filter((r) => r.status === 'Reviewed').length;
  const complianceRate = reports.length > 0 ? Math.round((reviewedCount / reports.length) * 100) : 0;

  const filteredReports =
    activeFilterTab === 'ALL' || activeFilterTab === 'ANALYTICS'
      ? reports
      : reports.filter((r) => r.reportType === activeFilterTab);

  // Aggregate by department for Analytics view
  const departmentBreakdown = Array.from(
    reports.reduce((map, r) => {
      const existing = map.get(r.department) || { total: 0, reviewed: 0, daily: 0, weekly: 0, monthly: 0 };
      existing.total += 1;
      if (r.status === 'Reviewed') existing.reviewed += 1;
      if (r.reportType === 'Daily') existing.daily += 1;
      if (r.reportType === 'Weekly') existing.weekly += 1;
      if (r.reportType === 'Monthly') existing.monthly += 1;
      map.set(r.department, existing);
      return map;
    }, new Map<string, { total: number; reviewed: number; daily: number; weekly: number; monthly: number }>())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Reports &amp; Analytics · Operational Accountability
          </span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            Daily, Weekly &amp; Monthly Work Reports
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Official periodic reporting workflows with automated cutoff reminders and management analytics
          </p>
        </div>

        <button
          onClick={() => {
            if (activeFilterTab === 'Daily' || activeFilterTab === 'Weekly' || activeFilterTab === 'Monthly') {
              setReportType(activeFilterTab);
            }
            setIsSubmitModalOpen(true);
          }}
          className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Submit Work Report</span>
        </button>
      </div>

      {/* Reminder Notification Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-white/10 rounded-xl shrink-0 mt-0.5">
            <Bell className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                Automated Report Reminder Schedule
              </span>
              <span className="text-[10px] bg-amber-400 text-slate-950 px-2 py-0.5 rounded font-bold">
                Due in 48 Hours
              </span>
            </div>
            <p className="text-xs text-slate-200 mt-1">
              Daily activity logs close at <strong>5:00 PM</strong>, Weekly reports on{' '}
              <strong>Friday 5:30 PM</strong>, and Monthly executive summaries on the{' '}
              <strong>28th of each month</strong>.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
            <input
              type="checkbox"
              checked={remainderEnabled}
              onChange={(e) => setRemainderEnabled(e.target.checked)}
              className="rounded"
            />
            <span>SMS/Email Reminders: {remainderEnabled ? 'ON' : 'OFF'}</span>
          </label>
        </div>
      </div>

      {/* Cadence & Analytics Tab Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
          {(
            [
              { id: 'ALL', label: `All Reports (${reports.length})` },
              { id: 'Daily', label: `Daily Reports (${dailyCount})` },
              { id: 'Weekly', label: `Weekly Reports (${weeklyCount})` },
              { id: 'Monthly', label: `Monthly Reports (${monthlyCount})` },
              { id: 'ANALYTICS', label: 'Analytics & Compliance' },
            ] as { id: ReportFilterTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilterTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeFilterTab === tab.id
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.id === 'ANALYTICS' && <BarChart3 className="w-3.5 h-3.5" />}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="text-xs text-slate-500 font-mono tabular-nums">
          Reviewed Rate: <strong className="text-emerald-700">{complianceRate}%</strong> ({reviewedCount}/{reports.length})
        </div>
      </div>

      {/* ANALYTICS VIEW */}
      {activeFilterTab === 'ANALYTICS' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
              <div className="text-xs text-slate-500">Total Reports Filed</div>
              <div className="text-3xl font-extrabold font-display text-slate-900 font-mono tabular-nums mt-1">
                {reports.length}
              </div>
              <div className="text-[11px] text-blue-700 font-medium mt-1">Active Cycle 2026</div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
              <div className="text-xs text-slate-500">Manager Review Rate</div>
              <div className="text-3xl font-extrabold font-display text-emerald-700 font-mono tabular-nums mt-1">
                {complianceRate}%
              </div>
              <div className="text-[11px] text-emerald-700 font-medium mt-1">
                {reviewedCount} formally endorsed
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
              <div className="text-xs text-slate-500">Daily &amp; Weekly Logs</div>
              <div className="text-3xl font-extrabold font-display text-slate-900 font-mono tabular-nums mt-1">
                {dailyCount + weeklyCount}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {dailyCount} Daily · {weeklyCount} Weekly
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
              <div className="text-xs text-slate-500">Monthly &amp; Quarterly</div>
              <div className="text-3xl font-extrabold font-display text-amber-700 font-mono tabular-nums mt-1">
                {reports.length - (dailyCount + weeklyCount)}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Executive milestone dossiers</div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-bold font-display text-base text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-700" />
                <span>Department Reporting Compliance Matrix</span>
              </h2>
              <span className="text-xs text-slate-500">Grouped by Directorate</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-mono text-[10px] tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">Department</th>
                    <th className="py-2.5 px-3 text-center">Daily</th>
                    <th className="py-2.5 px-3 text-center">Weekly</th>
                    <th className="py-2.5 px-3 text-center">Monthly</th>
                    <th className="py-2.5 px-3 text-center">Total Filed</th>
                    <th className="py-2.5 px-3 text-center">Reviewed</th>
                    <th className="py-2.5 px-3 text-right">Compliance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {departmentBreakdown.map(([dept, stats]) => {
                    const pct = Math.round((stats.reviewed / stats.total) * 100);
                    return (
                      <tr key={dept} className="hover:bg-slate-50">
                        <td className="py-3 px-3 font-bold text-slate-900">{dept}</td>
                        <td className="py-3 px-3 text-center font-mono tabular-nums">{stats.daily}</td>
                        <td className="py-3 px-3 text-center font-mono tabular-nums">{stats.weekly}</td>
                        <td className="py-3 px-3 text-center font-mono tabular-nums">{stats.monthly}</td>
                        <td className="py-3 px-3 text-center font-mono tabular-nums font-bold">{stats.total}</td>
                        <td className="py-3 px-3 text-center font-mono tabular-nums text-emerald-700 font-semibold">
                          {stats.reviewed}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <span className="font-mono tabular-nums font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {pct}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* REPORTS ARCHIVE LIST */
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold font-display text-base text-slate-900 flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-blue-700" />
              <span>
                {activeFilterTab === 'ALL' ? 'Submitted Reports Dossier' : `${activeFilterTab} Reports`} (
                {filteredReports.length})
              </span>
            </h2>
            <span className="text-xs text-slate-500">Official GIG Archival Records</span>
          </div>

          {filteredReports.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-500">
              <CalendarDays className="w-7 h-7 text-slate-300 mx-auto mb-2" />
              No {activeFilterTab.toLowerCase()} work reports submitted yet. Click &ldquo;Submit Work Report&rdquo; to file one.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredReports.map((rep) => (
                <div
                  key={rep.id}
                  className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/60 p-2 rounded-xl transition-colors"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 text-xs flex-wrap">
                      <span className="font-mono font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {rep.id}
                      </span>
                      <span className="font-semibold text-slate-900">{rep.reportType} Report</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-600 font-medium">{rep.periodDate}</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-500">{rep.employeeName}</span>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 max-w-3xl">
                      {rep.executiveSummary}
                    </p>

                    <div className="flex items-center gap-4 text-[11px] text-slate-400">
                      <span>Submitted: {rep.submittedAt}</span>
                      {rep.managerComments && (
                        <span className="text-emerald-700 font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Manager Feedback Available</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span
                      className={`text-xs px-2.5 py-1 rounded font-semibold ${
                        rep.status === 'Reviewed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {rep.status}
                    </span>

                    {isAdmin && rep.status !== 'Reviewed' && (
                      <button
                        type="button"
                        onClick={() => handleApproveReview(rep.id)}
                        className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Mark Reviewed</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedReportView(rep);
                        setReviewCommentDraft(rep.managerComments || '');
                      }}
                      className="px-3 py-1.5 border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Full Format</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Submission Modal: Full Report Format */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-4 text-xs my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-semibold text-blue-700">Official Format</span>
                <h3 className="font-bold text-slate-900 text-base">
                  Periodic Work Report Submission Form
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSubmitModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReport} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Report Cadence</label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value as WorkReport['reportType'])}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 bg-white"
                  >
                    <option value="Daily">Daily Activity Log</option>
                    <option value="Weekly">Weekly Progress Report</option>
                    <option value="Monthly">Monthly Comprehensive Report</option>
                    <option value="Quarterly Project">Quarterly Project Milestone</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Period Ending / Date
                  </label>
                  <input
                    type="text"
                    required
                    value={periodDate}
                    onChange={(e) => setPeriodDate(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  1. Executive Summary
                </label>
                <textarea
                  rows={3}
                  required
                  value={executiveSummary}
                  onChange={(e) => setExecutiveSummary(e.target.value)}
                  placeholder="High-level overview of work executed and milestones achieved..."
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 focus:outline-blue-600"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  2. Key Achievements (One item per line)
                </label>
                <textarea
                  rows={3}
                  required
                  value={achievementsText}
                  onChange={(e) => setAchievementsText(e.target.value)}
                  placeholder="e.g. Completed Kality ERP network failover test&#10;Synchronized sesame export customs clearance documentation&#10;Configured two-factor authentication for 50 logistics users"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 focus:outline-blue-600"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  3. Challenges Encountered &amp; Mitigation
                </label>
                <textarea
                  rows={2}
                  value={challenges}
                  onChange={(e) => setChallenges(e.target.value)}
                  placeholder="Any operational bottlenecks, spare part delays, or technical hurdles..."
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 focus:outline-blue-600"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  4. Plan for the Next Reporting Period
                </label>
                <textarea
                  rows={2}
                  value={nextPlan}
                  onChange={(e) => setNextPlan(e.target.value)}
                  placeholder="Key priorities and targets for the upcoming cycle..."
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 focus:outline-blue-600"
                ></textarea>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-[11px] text-slate-500">
                  Auto-routed to {currentUser.department} Department Manager
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsSubmitModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Formal Report</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Full Report Details Modal */}
      {selectedReportView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-4 text-xs my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-mono font-semibold text-blue-700">
                  {selectedReportView.id}
                </span>
                <h3 className="font-bold text-slate-900 text-base">
                  {selectedReportView.reportType} Work Report
                </h3>
                <div className="text-[11px] text-slate-500">
                  {selectedReportView.employeeName} · {selectedReportView.periodDate}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReportView(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <span className="font-bold text-slate-900 uppercase block mb-1">
                  Executive Summary
                </span>
                <p className="p-3 bg-slate-50 rounded-xl text-slate-700 leading-relaxed border border-slate-100">
                  {selectedReportView.executiveSummary}
                </p>
              </div>

              <div>
                <span className="font-bold text-slate-900 uppercase block mb-1">
                  Key Achievements
                </span>
                <ul className="space-y-1.5 list-disc pl-5 text-slate-700">
                  {selectedReportView.keyAchievements.map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-bold text-slate-900 uppercase block mb-1">
                  Challenges &amp; Mitigation
                </span>
                <p className="text-slate-600">{selectedReportView.challengesEncountered}</p>
              </div>

              <div>
                <span className="font-bold text-slate-900 uppercase block mb-1">
                  Next Period Roadmap
                </span>
                <p className="text-slate-600">{selectedReportView.planForNextPeriod}</p>
              </div>

              {selectedReportView.managerComments && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <span className="font-bold text-emerald-900 block mb-0.5">
                    Manager Endorsement Note:
                  </span>
                  <p className="text-emerald-800">{selectedReportView.managerComments}</p>
                </div>
              )}

              {isAdmin && (
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <label className="font-bold text-slate-900 block">
                    HR / Department Manager Review Endorsement
                  </label>
                  <textarea
                    rows={2}
                    value={reviewCommentDraft}
                    onChange={(e) => setReviewCommentDraft(e.target.value)}
                    placeholder="Add endorsement comment..."
                    className="w-full border border-slate-300 bg-white rounded-lg p-2 text-slate-800"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleApproveReview(selectedReportView.id)}
                      className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save &amp; Mark Reviewed</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => setSelectedReportView(null)}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
