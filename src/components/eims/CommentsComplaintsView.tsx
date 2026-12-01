import React, { useState } from 'react';
import { INITIAL_GRIEVANCES, INITIAL_EMPLOYEE_SURVEYS } from '../../data/mockData';
import { FeedbackGrievance, UserProfile, EmployeeSurvey } from '../../types';
import {
  MessageSquareWarning,
  Paperclip,
  Send,
  CheckCircle,
  EyeOff,
  Shield,
  ClipboardCheck,
  BarChart3,
  Plus,
  X,
  Lock,
  CheckCircle2,
  MessageSquare
} from 'lucide-react';

interface CommentsComplaintsViewProps {
  currentUser: UserProfile;
  isAdmin?: boolean;
  feedbacks?: FeedbackGrievance[];
  onUpdateFeedbacks?: (feedbacks: FeedbackGrievance[]) => void;
}

export const CommentsComplaintsView: React.FC<CommentsComplaintsViewProps> = ({
  currentUser,
  isAdmin = false,
  feedbacks: externalFeedbacks,
  onUpdateFeedbacks,
}) => {
  const [activeTab, setActiveTab] = useState<'FEEDBACK' | 'SURVEYS'>('FEEDBACK');
  const [internalFeedbacks, setInternalFeedbacks] = useState<FeedbackGrievance[]>(INITIAL_GRIEVANCES);
  const feedbacks = externalFeedbacks ?? internalFeedbacks;
  const updateFeedbacks = (
    updater: FeedbackGrievance[] | ((prev: FeedbackGrievance[]) => FeedbackGrievance[])
  ) => {
    const next = typeof updater === 'function' ? updater(feedbacks) : updater;
    setInternalFeedbacks(next);
    if (onUpdateFeedbacks) {
      onUpdateFeedbacks(next);
    }
  };
  const [surveys, setSurveys] = useState<EmployeeSurvey[]>(INITIAL_EMPLOYEE_SURVEYS);

  // Comment & Complaint Form (Page 8 format)
  const [type, setType] = useState<'Comment' | 'Complaint'>('Comment');
  const [category, setCategory] = useState<FeedbackGrievance['category']>('Operations');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [identity, setIdentity] = useState<'Named' | 'Anonymous'>('Named');
  const [attachmentName, setAttachmentName] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // HR / Management response draft map
  const [responseDrafts, setResponseDrafts] = useState<Record<string, string>>({});

  // Survey selection map: { [surveyId]: { [questionId]: optionId } }
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, Record<string, string>>>({});
  const [surveySuccessId, setSurveySuccessId] = useState<string | null>(null);

  // Create Survey Modal (HR/Admin)
  const [isCreateSurveyOpen, setIsCreateSurveyOpen] = useState(false);
  const [newSurveyTitle, setNewSurveyTitle] = useState('');
  const [newSurveyCategory, setNewSurveyCategory] =
    useState<EmployeeSurvey['category']>('Workplace Culture');
  const [newSurveyDesc, setNewSurveyDesc] = useState('');
  const [newSurveyClosesAt, setNewSurveyClosesAt] = useState('2026-11-30');
  const [newSurveyAnonymous, setNewSurveyAnonymous] = useState(true);
  const [newQuestionPrompt, setNewQuestionPrompt] = useState('');
  const [newOptionsText, setNewOptionsText] = useState(
    'Strongly Agree\nAgree\nNeutral\nNeeds Improvement'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;

    const newFeedback: FeedbackGrievance = {
      id: `FB-${Date.now().toString().slice(-4)}`,
      type,
      category,
      subject,
      message,
      isAnonymous: identity === 'Anonymous',
      submitterName: identity === 'Named' ? currentUser.fullName : undefined,
      submitterDepartment: identity === 'Named' ? currentUser.department : undefined,
      attachmentName: attachmentName || undefined,
      submittedAt: new Date().toLocaleString() + ' EAT',
      status: 'Under Review',
      managementResponse: 'Acknowledged. Routed to Corporate Governance Board.',
    };

    updateFeedbacks([newFeedback, ...feedbacks]);
    setSubmittedSuccess(true);
    setSubject('');
    setMessage('');
    setAttachmentName('');
    setTimeout(() => setSubmittedSuccess(false), 5000);
  };

  const handleSaveManagementResponse = (fbId: string) => {
    const draft = (responseDrafts[fbId] || '').trim();
    if (!draft) return;
    updateFeedbacks((prev) =>
      prev.map((fb) =>
        fb.id === fbId
          ? {
              ...fb,
              status: 'Action Taken',
              managementResponse: `${draft} — (${currentUser.fullName})`,
            }
          : fb
      )
    );
    setResponseDrafts((prev) => ({ ...prev, [fbId]: '' }));
  };

  const handleSelectOption = (surveyId: string, questionId: string, optionId: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [surveyId]: {
        ...(prev[surveyId] || {}),
        [questionId]: optionId,
      },
    }));
  };

  const handleSubmitSurvey = (survey: EmployeeSurvey) => {
    const answersForSurvey = selectedAnswers[survey.id] || {};
    const allAnswered = survey.questions.every((q) => Boolean(answersForSurvey[q.id]));
    if (!allAnswered) return;

    setSurveys((prev) =>
      prev.map((s) => {
        if (s.id !== survey.id) return s;
        return {
          ...s,
          totalResponses: s.totalResponses + 1,
          respondedEmployeeIds: [...s.respondedEmployeeIds, currentUser.id],
          questions: s.questions.map((q) => {
            const chosenOptId = answersForSurvey[q.id];
            return {
              ...q,
              options: q.options.map((opt) =>
                opt.id === chosenOptId ? { ...opt, votes: opt.votes + 1 } : opt
              ),
            };
          }),
        };
      })
    );
    setSurveySuccessId(survey.id);
    setTimeout(() => setSurveySuccessId(null), 5000);
  };

  const handleToggleSurveyStatus = (surveyId: string) => {
    setSurveys((prev) =>
      prev.map((s) =>
        s.id === surveyId ? { ...s, status: s.status === 'Active' ? 'Closed' : 'Active' } : s
      )
    );
  };

  const handleCreateSurvey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSurveyTitle.trim() || !newQuestionPrompt.trim()) return;
    const optionLabels = newOptionsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    if (optionLabels.length < 2) return;

    const created: EmployeeSurvey = {
      id: `SRV-2026-${(surveys.length + 1).toString().padStart(2, '0')}`,
      title: newSurveyTitle.trim(),
      category: newSurveyCategory,
      description:
        newSurveyDesc.trim() ||
        'Group-wide engagement pulse survey to guide Corporate HR & Executive policy improvements.',
      publishedAt: new Date().toISOString().split('T')[0],
      closesAt: newSurveyClosesAt,
      targetAudience: 'All Permanent & Contract Staff',
      anonymous: newSurveyAnonymous,
      status: 'Active',
      totalResponses: 0,
      respondedEmployeeIds: [],
      questions: [
        {
          id: `Q-${Date.now()}`,
          prompt: newQuestionPrompt.trim(),
          options: optionLabels.map((lbl, idx) => ({
            id: `OPT-${Date.now()}-${idx}`,
            label: lbl,
            votes: 0,
          })),
        },
      ],
    };

    setSurveys((prev) => [created, ...prev]);
    setIsCreateSurveyOpen(false);
    setNewSurveyTitle('');
    setNewSurveyDesc('');
    setNewQuestionPrompt('');
  };

  const activeSurveysCount = surveys.filter((s) => s.status === 'Active').length;

  return (
    <div className="space-y-6">
      {/* Header & Segmented Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Employee Engagement & Feedback
          </span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            Comments, Complaints &amp; Employee Surveys
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Confidential whistleblower channel to Top Management plus structured employee satisfaction &amp; pulse surveys
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab('FEEDBACK')}
              className={`px-3.5 py-2 rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'FEEDBACK'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageSquareWarning className="w-3.5 h-3.5" />
              <span>Comments &amp; Complaints ({feedbacks.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('SURVEYS')}
              className={`px-3.5 py-2 rounded-lg font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                activeTab === 'SURVEYS'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>Employee Surveys ({activeSurveysCount} Active)</span>
            </button>
          </div>

          {isAdmin && activeTab === 'SURVEYS' && (
            <button
              type="button"
              onClick={() => setIsCreateSurveyOpen(true)}
              className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Survey</span>
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: COMMENTS & COMPLAINTS */}
      {activeTab === 'FEEDBACK' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form: Page 8 Form */}
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="font-bold font-display text-base text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-700" />
                <span>Submit a Comment or Complaint</span>
              </h2>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                <span>Whistleblower Protected</span>
              </span>
            </div>

            {submittedSuccess && (
              <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Feedback successfully registered and transmitted to Top Management.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1.5">Type:</label>
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="feedbackType"
                      checked={type === 'Comment'}
                      onChange={() => setType('Comment')}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-medium text-slate-800">Comment / Suggestion</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="feedbackType"
                      checked={type === 'Complaint'}
                      onChange={() => setType('Complaint')}
                      className="text-red-600 focus:ring-red-500"
                    />
                    <span className="font-medium text-slate-800">Formal Complaint / Grievance</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Category:</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as FeedbackGrievance['category'])}
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 bg-white"
                >
                  <option value="Operations">Operations &amp; Plant Management</option>
                  <option value="Human Resources">Human Resources &amp; Policy</option>
                  <option value="Facilities & Logistics">Facilities &amp; Logistics (Kality / Bole)</option>
                  <option value="IT & Systems">IT &amp; Systems Infrastructure</option>
                  <option value="Compensation & Welfare">Compensation &amp; Welfare</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Subject:</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief summary of comment or issue..."
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 focus:outline-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Message:</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your suggestion or complaint with factual details..."
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 focus:outline-blue-600"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Attachment (Optional):</label>
                <div className="flex items-center gap-2">
                  <label className="px-3 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg cursor-pointer flex items-center gap-1.5 font-medium">
                    <Paperclip className="w-3.5 h-3.5" />
                    <span>Choose Attachment</span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files?.[0]) setAttachmentName(e.target.files[0].name);
                      }}
                    />
                  </label>
                  {attachmentName && (
                    <span className="text-slate-600 font-mono text-[11px] truncate max-w-[200px]">
                      {attachmentName}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <label className="block font-semibold text-slate-700 mb-1.5">Identity:</label>
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="identityChoice"
                      checked={identity === 'Named'}
                      onChange={() => setIdentity('Named')}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-medium text-slate-800">
                      Named ({currentUser.fullName})
                    </span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="identityChoice"
                      checked={identity === 'Anonymous'}
                      onChange={() => setIdentity('Anonymous')}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="font-medium text-slate-800 flex items-center gap-1">
                      <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                      <span>Anonymous</span>
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setSubject('');
                    setMessage('');
                    setAttachmentName('');
                  }}
                  className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Feedback</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Historical Feedback & Management Responses */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold font-display text-base text-slate-900">
                  Recent Submissions &amp; Top Management Responses
                </h3>
                <span className="text-xs font-mono text-slate-500">{feedbacks.length} Records</span>
              </div>

              <div className="space-y-4">
                {feedbacks.map((fb) => (
                  <div
                    key={fb.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-blue-700 font-semibold">{fb.id}</span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            fb.type === 'Complaint'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {fb.type}
                        </span>
                        <span className="text-slate-500">[{fb.category}]</span>
                      </div>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                          fb.status === 'Action Taken'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {fb.status}
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm">{fb.subject}</h4>
                    <p className="text-slate-600 leading-relaxed">{fb.message}</p>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                      <span>
                        Identity: {fb.isAnonymous ? 'Anonymous' : fb.submitterName || 'Named Staff'}
                      </span>
                      <span className="font-mono">{fb.submittedAt}</span>
                    </div>

                    {fb.managementResponse && (
                      <div className="mt-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900">
                        <span className="font-bold block text-[11px]">
                          Executive Management Resolution:
                        </span>
                        <p className="mt-0.5 text-slate-700">{fb.managementResponse}</p>
                      </div>
                    )}

                    {isAdmin && (
                      <div className="pt-2 border-t border-slate-200/80 flex items-center gap-2">
                        <input
                          type="text"
                          value={responseDrafts[fb.id] || ''}
                          onChange={(e) =>
                            setResponseDrafts((prev) => ({ ...prev, [fb.id]: e.target.value }))
                          }
                          placeholder="Post official HR / Executive resolution..."
                          className="flex-1 border border-slate-300 bg-white rounded-lg px-2.5 py-1.5 text-xs text-slate-800"
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveManagementResponse(fb.id)}
                          className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[11px] font-semibold cursor-pointer shrink-0"
                        >
                          Resolve
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EMPLOYEE SURVEYS */}
      {activeTab === 'SURVEYS' && (
        <div className="space-y-6">
          {/* Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
              <div className="text-[11px] text-slate-500 font-medium">Active Surveys</div>
              <div className="text-2xl font-bold font-display text-slate-900 font-mono tabular-nums mt-1">
                {activeSurveysCount}
              </div>
              <div className="text-[11px] text-emerald-700 font-medium mt-0.5">
                Open for employee participation
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
              <div className="text-[11px] text-slate-500 font-medium">Total Group Responses</div>
              <div className="text-2xl font-bold font-display text-blue-800 font-mono tabular-nums mt-1">
                {surveys.reduce((acc, s) => acc + s.totalResponses, 0)}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Across HQ &amp; Regional Hubs
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
              <div className="text-[11px] text-slate-500 font-medium">Your Completed Surveys</div>
              <div className="text-2xl font-bold font-display text-emerald-700 font-mono tabular-nums mt-1">
                {surveys.filter((s) => s.respondedEmployeeIds.includes(currentUser.id)).length} /{' '}
                {surveys.length}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Confidential engagement records
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {surveys.map((survey) => {
              const hasResponded = survey.respondedEmployeeIds.includes(currentUser.id);
              const currentSelection = selectedAnswers[survey.id] || {};
              const allQuestionsAnswered = survey.questions.every((q) =>
                Boolean(currentSelection[q.id])
              );

              return (
                <div
                  key={survey.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-5 text-xs"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                          {survey.id}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                          {survey.category}
                        </span>
                        {survey.anonymous && (
                          <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">
                            <Lock className="w-3 h-3" />
                            <span>Anonymous</span>
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold font-display text-base text-slate-900 pt-1">
                        {survey.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed">{survey.description}</p>
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono pt-1">
                        <span>Published: {survey.publishedAt}</span>
                        <span>·</span>
                        <span>Closes: {survey.closesAt}</span>
                        <span>·</span>
                        <span className="text-slate-700 font-semibold">
                          {survey.totalResponses} responses
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span
                        className={`px-2.5 py-1 rounded-lg font-bold text-[10px] ${
                          survey.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {survey.status}
                      </span>
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => handleToggleSurveyStatus(survey.id)}
                          className="text-[11px] font-semibold text-blue-700 hover:underline cursor-pointer"
                        >
                          {survey.status === 'Active' ? 'Close Survey' : 'Reopen'}
                        </button>
                      )}
                    </div>
                  </div>

                  {surveySuccessId === survey.id && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Your response has been recorded. Live aggregated totals updated.</span>
                    </div>
                  )}

                  <div className="space-y-5">
                    {survey.questions.map((q, qIdx) => {
                      const totalVotes = q.options.reduce((sum, o) => sum + o.votes, 0);
                      return (
                        <div key={q.id} className="space-y-2.5">
                          <div className="font-bold text-slate-900 text-xs">
                            {qIdx + 1}. {q.prompt}
                          </div>

                          <div className="space-y-2">
                            {q.options.map((opt) => {
                              const pct =
                                totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                              const isChosen = currentSelection[q.id] === opt.id;
                              const showResults = hasResponded || survey.status === 'Closed' || isAdmin;

                              return (
                                <label
                                  key={opt.id}
                                  className={`block p-2.5 rounded-xl border transition-colors ${
                                    hasResponded || survey.status === 'Closed'
                                      ? 'cursor-default border-slate-200 bg-slate-50/70'
                                      : isChosen
                                      ? 'cursor-pointer border-blue-600 bg-blue-50/60'
                                      : 'cursor-pointer border-slate-200 hover:border-slate-300 bg-white'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                      {!hasResponded && survey.status === 'Active' && (
                                        <input
                                          type="radio"
                                          name={`survey-${survey.id}-q-${q.id}`}
                                          checked={isChosen}
                                          onChange={() =>
                                            handleSelectOption(survey.id, q.id, opt.id)
                                          }
                                          className="text-blue-700 focus:ring-blue-600"
                                        />
                                      )}
                                      <span className="font-medium text-slate-800">{opt.label}</span>
                                    </div>
                                    {showResults && (
                                      <span className="font-mono tabular-nums font-bold text-slate-700 text-[11px]">
                                        {pct}% ({opt.votes})
                                      </span>
                                    )}
                                  </div>

                                  {showResults && (
                                    <div className="mt-2 h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                                      <div
                                        className={`h-full rounded-full ${
                                          isChosen ? 'bg-blue-700' : 'bg-slate-600'
                                        }`}
                                        style={{ width: `${pct}%` }}
                                      />
                                    </div>
                                  )}
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <BarChart3 className="w-3.5 h-3.5 text-blue-700" />
                      <span>Target: {survey.targetAudience}</span>
                    </span>

                    {hasResponded ? (
                      <span className="px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Survey Submitted</span>
                      </span>
                    ) : survey.status === 'Active' ? (
                      <button
                        type="button"
                        disabled={!allQuestionsAnswered}
                        onClick={() => handleSubmitSurvey(survey)}
                        className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-1.5 transition-colors ${
                          allQuestionsAnswered
                            ? 'bg-blue-900 hover:bg-blue-800 text-white cursor-pointer'
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Survey Response</span>
                      </button>
                    ) : (
                      <span className="text-slate-400 font-semibold">Survey Closed</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Create New Survey Modal (Admin/HR) */}
      {isCreateSurveyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-xs my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  HR Engagement Tool
                </span>
                <h3 className="font-bold text-slate-900 text-base">Launch New Employee Survey</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateSurveyOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSurvey} className="space-y-3.5">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Survey Title</label>
                <input
                  type="text"
                  required
                  value={newSurveyTitle}
                  onChange={(e) => setNewSurveyTitle(e.target.value)}
                  placeholder="e.g. Annual Commuter Shuttle & Canteen Feedback"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={newSurveyCategory}
                    onChange={(e) =>
                      setNewSurveyCategory(e.target.value as EmployeeSurvey['category'])
                    }
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 bg-white"
                  >
                    <option value="Workplace Culture">Workplace Culture</option>
                    <option value="Benefits & Welfare">Benefits &amp; Welfare</option>
                    <option value="EIMS & IT Systems">EIMS &amp; IT Systems</option>
                    <option value="Training & Growth">Training &amp; Growth</option>
                    <option value="Health & Safety">Health &amp; Safety</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Closing Date</label>
                  <input
                    type="date"
                    required
                    value={newSurveyClosesAt}
                    onChange={(e) => setNewSurveyClosesAt(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newSurveyDesc}
                  onChange={(e) => setNewSurveyDesc(e.target.value)}
                  placeholder="Purpose of this survey..."
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Poll Question</label>
                <input
                  type="text"
                  required
                  value={newQuestionPrompt}
                  onChange={(e) => setNewQuestionPrompt(e.target.value)}
                  placeholder="Enter main survey question..."
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Answer Options (One per line)
                </label>
                <textarea
                  rows={4}
                  required
                  value={newOptionsText}
                  onChange={(e) => setNewOptionsText(e.target.value)}
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800 font-mono"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={newSurveyAnonymous}
                  onChange={(e) => setNewSurveyAnonymous(e.target.checked)}
                />
                <span className="font-medium text-slate-700">
                  Collect responses anonymously (Identity shielded)
                </span>
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateSurveyOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold cursor-pointer"
                >
                  Publish Survey
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
