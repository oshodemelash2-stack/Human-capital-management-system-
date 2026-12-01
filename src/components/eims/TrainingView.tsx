import React, { useState } from 'react';
import { TRAINING_COURSES, INITIAL_TRAINING_REQUESTS } from '../../data/mockData';
import {
  TrainingCourse,
  TrainingRequestRecord,
  UserProfile,
  EmployeeDigitalCertificate
} from '../../types';
import {
  GraduationCap,
  Award,
  BookOpen,
  Clock,
  Users,
  Download,
  ArrowRight,
  Plus,
  Search,
  Filter,
  ShieldCheck,
  Cpu,
  UserCheck,
  Play,
  CheckCircle2,
  X,
  FileCheck2,
  Sparkles,
  HelpCircle,
  Volume2,
  VolumeX,
  ChevronRight,
  ExternalLink,
  Laptop,
  Scale,
  RotateCcw
} from 'lucide-react';

interface TrainingViewProps {
  currentUser?: UserProfile;
  isAdmin?: boolean;
  courses?: TrainingCourse[];
  onUpdateCourses?: (courses: TrainingCourse[]) => void;
  trainingRequests?: TrainingRequestRecord[];
  onUpdateTrainingRequests?: (requests: TrainingRequestRecord[]) => void;
  onAwardCertificate?: (certificate: EmployeeDigitalCertificate) => void;
  onNavigateToTab?: (tabId: string) => void;
}

const CORE_TRAINING_TEMPLATES: Array<{
  title: string;
  category: string;
  insertedBy: 'IT_MANAGER' | 'CORPORATE_HR';
  hours: number;
  description: string;
  syllabus: string;
}> = [
  {
    title: 'Project Management',
    category: 'Leadership & Project Delivery',
    insertedBy: 'CORPORATE_HR',
    hours: 16,
    description: 'Plan project scope, milestones, budgets, risks, and team accountability from kickoff to delivery.',
    syllabus: 'Module 1: Project Charter & Scope Definition\nModule 2: Work Breakdown, Scheduling & Milestones\nModule 3: Budget Tracking & Risk Management\nModule 4: Stakeholder Updates & Project Handover'
  },
  {
    title: 'Time Management and Prioritization',
    category: 'Personal Effectiveness & Productivity',
    insertedBy: 'CORPORATE_HR',
    hours: 8,
    description: 'Prioritize high-impact work, structure your workday, manage deadlines, and reduce distractions.',
    syllabus: 'Module 1: Urgent vs. Important Task Matrix\nModule 2: Weekly Time Blocking & Deep Work\nModule 3: Managing Interruptions & Meeting Discipline\nModule 4: Daily Review & Deadline Tracking'
  },
  {
    title: 'Business Writing and Communication',
    category: 'Communication & Workplace Skills',
    insertedBy: 'CORPORATE_HR',
    hours: 10,
    description: 'Write clear, professional emails, proposals, reports, and memos that drive fast action.',
    syllabus: 'Module 1: Clear & Concise Workplace Writing\nModule 2: Structuring Executive Summaries & Reports\nModule 3: Professional Email & Memo Etiquette\nModule 4: Presenting Ideas Clearly to Management'
  },
  {
    title: 'Leadership & Interpersonal Skills',
    category: 'Leadership & People Management',
    insertedBy: 'CORPORATE_HR',
    hours: 14,
    description: 'Build trust, motivate teams, give constructive feedback, and resolve workplace disagreements fairly.',
    syllabus: 'Module 1: Emotional Intelligence & Active Listening\nModule 2: Coaching, Delegation & Team Motivation\nModule 3: Giving Clear Feedback & Accountability\nModule 4: Navigating Difficult Conversations'
  },
  {
    title: 'Cybersecurity and Data Privacy Awareness',
    category: 'IT & Digital Security',
    insertedBy: 'IT_MANAGER',
    hours: 10,
    description: 'Protect company accounts and sensitive staff records from phishing, password theft, and data leaks.',
    syllabus: 'Module 1: Spotting Phishing & Social Engineering\nModule 2: Strong Passwords, 2FA & Device Locking\nModule 3: Protecting Employee & Financial Data\nModule 4: Reporting Security Incidents Fast'
  },
  {
    title: 'Data Literacy and Spreadsheet Skills',
    category: 'Data & Digital Tools',
    insertedBy: 'IT_MANAGER',
    hours: 12,
    description: 'Clean data, build reliable formulas, pivot tables, and clear charts for confident operational decisions.',
    syllabus: 'Module 1: Clean Tables & Spreadsheet Structure\nModule 2: Essential Formulas (SUMIFS, XLOOKUP, IF)\nModule 3: Pivot Tables & Monthly KPI Summaries\nModule 4: Clear Charts & Error Checking'
  },
  {
    title: 'Workplace Ethics and Compliance',
    category: 'Corporate Governance & Labour Law',
    insertedBy: 'CORPORATE_HR',
    hours: 8,
    description: 'Uphold integrity, prevent conflicts of interest, respect colleagues, and follow Ethiopian labour standards.',
    syllabus: 'Module 1: Integrity & Anti-Bribery Standards\nModule 2: Conflict of Interest & Fair Dealing\nModule 3: Workplace Respect & Anti-Harassment\nModule 4: Reporting Concerns Safely'
  }
];

export const TrainingView: React.FC<TrainingViewProps> = ({
  currentUser = {
    id: 'GIG-EMP-2089',
    fullName: 'Amanuel Demelash',
    email: 'amanueldem17@gmail.com',
    role: 'IT_MANAGER',
    department: 'Information Technology & Systems',
    position: 'IT Manager & System Administrator'
  } as UserProfile,
  isAdmin = false,
  courses: externalCourses,
  onUpdateCourses,
  trainingRequests: externalTrainingRequests,
  onUpdateTrainingRequests,
  onAwardCertificate,
  onNavigateToTab
}) => {
  const [activeTrainingTab, setActiveTrainingTab] = useState<'catalog' | 'requests'>('catalog');
  const [courses, setCourses] = useState<TrainingCourse[]>(externalCourses || TRAINING_COURSES);
  const [internalRequests, setInternalRequests] = useState<TrainingRequestRecord[]>(INITIAL_TRAINING_REQUESTS);
  const trainingRequests = externalTrainingRequests ?? internalRequests;
  const updateTrainingRequests = (
    updater: TrainingRequestRecord[] | ((prev: TrainingRequestRecord[]) => TrainingRequestRecord[])
  ) => {
    const next = typeof updater === 'function' ? updater(trainingRequests) : updater;
    setInternalRequests(next);
    if (onUpdateTrainingRequests) {
      onUpdateTrainingRequests(next);
    }
  };
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [reqTitle, setReqTitle] = useState('');
  const [reqProvider, setReqProvider] = useState('Ethiopian Management Institute / GIG Academy');
  const [reqType, setReqType] = useState<TrainingRequestRecord['trainingType']>('Technical Workshop');
  const [reqHours, setReqHours] = useState(16);
  const [reqCostETB, setReqCostETB] = useState(8500);
  const [reqStartDate, setReqStartDate] = useState('2026-11-20');
  const [reqJustification, setReqJustification] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  // Active Training Course Player State ("Start Training for Employees")
  const [activePlayerCourse, setActivePlayerCourse] = useState<TrainingCourse | null>(null);
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [completedChapters, setCompletedChapters] = useState<{ [courseId: string]: number[] }>({
    'TRN-IT-01': [0, 1],
    'TRN-IT-03': [0, 1, 2, 3],
    'TRN-HR-01': [0, 1, 2, 3]
  });
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioProgress, setAudioProgress] = useState(38);

  // Quiz Assessment State
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<{ [qIndex: number]: number }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [conferredCertificate, setConferredCertificate] = useState<EmployeeDigitalCertificate | null>(null);

  // "Insert Training" Modal State (For IT Manager and Corporate HR)
  const [isInsertModalOpen, setIsInsertModalOpen] = useState(false);
  const [formInsertedBy, setFormInsertedBy] = useState<'IT_MANAGER' | 'CORPORATE_HR'>('IT_MANAGER');
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('IT & Digital Security');
  const [formInstructor, setFormInstructor] = useState('Amanuel Demelash');
  const [formInstructorTitle, setFormInstructorTitle] = useState('IT Manager & System Administrator');
  const [formHours, setFormHours] = useState(14);
  const [formDescription, setFormDescription] = useState('');
  const [formSyllabusRaw, setFormSyllabusRaw] = useState(
    'Module 1: Architecture & Compliance\nModule 2: Practical Controls & Procedures\nModule 3: Verification, Audit & Incident Escalation'
  );
  const [formObjectivesRaw, setFormObjectivesRaw] = useState(
    'Understand organizational standards\nImplement approved operating workflows\nPass digital proficiency assessment'
  );

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 4500);
  };

  const handleUpdateCourseList = (newList: TrainingCourse[]) => {
    setCourses(newList);
    if (onUpdateCourses) {
      onUpdateCourses(newList);
    }
  };

  // Insert Training by IT Manager or Corporate HR
  const handleInsertTraining = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    const syllabusItems = formSyllabusRaw
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const objectiveItems = formObjectivesRaw
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const newCourse: TrainingCourse = {
      id: `TRN-${formInsertedBy === 'IT_MANAGER' ? 'IT' : 'HR'}-${Date.now().toString().slice(-4)}`,
      title: formTitle,
      instructor: formInstructor,
      instructorTitle: formInstructorTitle,
      insertedBy: formInsertedBy,
      category: formCategory,
      hours: Number(formHours) || 12,
      enrollmentCount: 1,
      progressPercent: 0,
      status: 'Available',
      description: formDescription || 'Official training curriculum approved for Getasew Investment Group workforce.',
      syllabus: syllabusItems.length > 0 ? syllabusItems : ['Module 1: Foundational Principles', 'Module 2: Operational Execution'],
      learningObjectives: objectiveItems.length > 0 ? objectiveItems : ['Master official protocols', 'Earn certified completion credential']
    };

    const updated = [newCourse, ...courses];
    handleUpdateCourseList(updated);
    setIsInsertModalOpen(false);

    // Reset fields
    setFormTitle('');
    setFormDescription('');
    showToast(
      `Successfully inserted training module "${newCourse.title}" under ${
        formInsertedBy === 'IT_MANAGER' ? 'IT Manager Mandate' : 'Corporate HR Policy'
      }!`
    );
  };

  // Open Training Player ("Start Training for Employees")
  const handleStartTraining = (course: TrainingCourse) => {
    setActivePlayerCourse(course);
    setCurrentChapterIndex(0);
    setQuizSubmitted(false);
    setSelectedQuizAnswers({});
    setQuizScore(null);
    setConferredCertificate(null);

    // If available, mark enrolled
    if (course.status === 'Available') {
      const updated = courses.map((c) =>
        c.id === course.id ? { ...c, status: 'Enrolled' as const, progressPercent: Math.max(c.progressPercent, 15) } : c
      );
      handleUpdateCourseList(updated);
    }
  };

  // Mark Chapter Done in Active Player
  const handleMarkChapterDone = (courseId: string, chapIdx: number, totalChapters: number) => {
    const existing = completedChapters[courseId] || [];
    const updatedChaps = Array.from(new Set([...existing, chapIdx]));
    setCompletedChapters({
      ...completedChapters,
      [courseId]: updatedChaps
    });

    const newProgress = Math.min(100, Math.round((updatedChaps.length / totalChapters) * 100));

    const updated = courses.map((c) => {
      if (c.id === courseId) {
        return {
          ...c,
          progressPercent: newProgress,
          status: newProgress === 100 ? ('Completed' as const) : ('Enrolled' as const)
        };
      }
      return c;
    });
    handleUpdateCourseList(updated);

    if (chapIdx < totalChapters - 1) {
      setCurrentChapterIndex(chapIdx + 1);
    }
  };

  // Interactive Quiz Submission & Digital Certificate Confee
  const handleCompleteTrainingAndClaimCert = (course: TrainingCourse) => {
    const certCode = `GIG-TRN-2026-${Math.floor(100 + Math.random() * 900)}`;
    const randomHex = Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10);

    const newCert: EmployeeDigitalCertificate = {
      id: `CERT-${Date.now().toString().slice(-4)}`,
      certificateNumber: certCode,
      employeeId: currentUser.id || 'GIG-EMP-2089',
      employeeName: currentUser.fullName,
      department: currentUser.department || 'Operations Directorate',
      position: currentUser.position || 'Staff Specialist',
      type: 'Training Certificate',
      title: `Certificate of Training Competence: ${course.title}`,
      citation: `Successfully completed all ${course.hours} lecture hours, interactive modules, and operational assessment under the formal instruction of ${course.instructor} (${course.instructorTitle || 'Official Instructor'}).`,
      issueDate: new Date().toISOString().slice(0, 10),
      authorizedSignatoryName: course.instructor,
      authorizedSignatoryTitle: course.instructorTitle || 'Course Director & Examiner',
      digitalSealSerial: `GIG-SEAL-TRN-${Math.floor(1000 + Math.random() * 9000)}`,
      verificationHash: `0x${randomHex}${Date.now().toString(16)}`,
      badgeTheme: course.insertedBy === 'IT_MANAGER' ? 'blue' : 'emerald'
    };

    // Update course status to completed with certificate code
    const updated = courses.map((c) =>
      c.id === course.id ? { ...c, status: 'Completed' as const, progressPercent: 100, certificateCode: certCode } : c
    );
    handleUpdateCourseList(updated);

    // Call external callback or local toast
    if (onAwardCertificate) {
      onAwardCertificate(newCert);
    }
    setConferredCertificate(newCert);
    showToast(`Congratulations! Official Training Certificate ${certCode} conferred for "${course.title}"!`);
  };

  // Filtered Courses
  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filterType === 'ALL') return true;
    if (filterType === 'IT_MANAGER') return c.insertedBy === 'IT_MANAGER';
    if (filterType === 'CORPORATE_HR') return c.insertedBy === 'CORPORATE_HR';
    if (filterType === 'IN_PROGRESS') return c.status === 'Enrolled';
    if (filterType === 'COMPLETED') return c.status === 'Completed';
    return true;
  });

  const totalCompletedCount = courses.filter((c) => c.status === 'Completed').length;
  const itManagerCount = courses.filter((c) => c.insertedBy === 'IT_MANAGER').length;
  const corporateHrCount = courses.filter((c) => c.insertedBy === 'CORPORATE_HR').length;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-blue-500/10 to-transparent pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 flex items-center gap-1.5 font-mono">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>GIG Academy &amp; Capacity Building</span>
              </span>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Curated by IT Manager &amp; Corporate HR
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight flex items-center gap-2.5">
              <GraduationCap className="w-8 h-8 text-amber-400" />
              <span>Professional Training &amp; Employee Certification</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Official workplace training programs added by the <strong>IT Manager</strong> and <strong>Corporate HR</strong> — including Project Management, Time Management, Business Writing, Leadership, Cybersecurity, Data Literacy, and Workplace Ethics. Start courses anytime and earn official certificates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* Insert Training Button */}
            <button
              type="button"
              onClick={() => {
                setFormInstructor(
                  currentUser.role === 'IT_MANAGER' || currentUser.email === 'amanueldem17@gmail.com'
                    ? 'Amanuel Demelash'
                    : 'Dawit Bekele'
                );
                setFormInstructorTitle(
                  currentUser.role === 'IT_MANAGER' || currentUser.email === 'amanueldem17@gmail.com'
                    ? 'IT Manager & System Administrator'
                    : 'Corporate Human Resources Officer'
                );
                setFormInsertedBy(
                  currentUser.role === 'IT_MANAGER' || currentUser.email === 'amanueldem17@gmail.com'
                    ? 'IT_MANAGER'
                    : 'CORPORATE_HR'
                );
                setIsInsertModalOpen(true);
              }}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20 transition-all hover:scale-102"
            >
              <Plus className="w-4 h-4" />
              <span>Insert Training Module</span>
            </button>

            {onNavigateToTab && (
              <button
                type="button"
                onClick={() => onNavigateToTab('certificates')}
                className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Award className="w-4 h-4 text-amber-400" />
                <span>Employee Certificates</span>
              </button>
            )}
          </div>
        </div>

        {/* Quick KPI Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10 text-xs">
          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase font-mono">Total Academy Courses</div>
            <div className="text-xl font-bold text-white font-mono mt-0.5">{courses.length} Modules</div>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <div className="text-[10px] text-cyan-300 uppercase font-mono flex items-center gap-1">
              <Cpu className="w-3 h-3" />
              <span>Inserted by IT Manager</span>
            </div>
            <div className="text-xl font-bold text-cyan-400 font-mono mt-0.5">{itManagerCount} Tracks</div>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <div className="text-[10px] text-amber-300 uppercase font-mono flex items-center gap-1">
              <UserCheck className="w-3 h-3" />
              <span>Inserted by Corporate HR</span>
            </div>
            <div className="text-xl font-bold text-amber-400 font-mono mt-0.5">{corporateHrCount} Tracks</div>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <div className="text-[10px] text-emerald-300 uppercase font-mono flex items-center gap-1">
              <Award className="w-3 h-3" />
              <span>Conferred Certificates</span>
            </div>
            <div className="text-xl font-bold text-emerald-400 font-mono mt-0.5">{totalCompletedCount} Conferred</div>
          </div>
        </div>

        {feedbackToast && (
          <div className="mt-4 p-3.5 bg-emerald-500/20 border border-emerald-400/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-semibold">{feedbackToast}</span>
          </div>
        )}
      </div>

      {/* Segmented Switcher: Training Catalog vs Training Request Management */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 w-fit">
          <button
            type="button"
            onClick={() => setActiveTrainingTab('catalog')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeTrainingTab === 'catalog'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Training Catalog &amp; Player ({courses.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTrainingTab('requests')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeTrainingTab === 'requests'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>Training Request Management ({trainingRequests.length})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsRequestModalOpen(true)}
          className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Request Training Sponsorship</span>
        </button>
      </div>

      {activeTrainingTab === 'requests' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {trainingRequests.map((req) => (
            <div
              key={req.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] font-bold text-blue-700">
                    {req.id} · {req.trainingType}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 mt-0.5">{req.courseTitle}</h3>
                  <span className="text-xs text-slate-500">
                    {req.employeeName} · {req.department}
                  </span>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold shrink-0 ${
                    req.status === 'Approved & Scheduled' || req.status === 'Completed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : req.status === 'Declined'
                      ? 'bg-rose-100 text-rose-800'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {req.status}
                </span>
              </div>

              <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                {req.justification}
              </p>

              <div className="grid grid-cols-3 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div>
                  <span className="text-[10px] text-slate-500 block">Provider</span>
                  <strong className="text-slate-900 line-clamp-1">{req.provider}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Duration / Start</span>
                  <strong className="font-mono text-slate-900">
                    {req.requestedHours}h · {req.preferredStartDate}
                  </strong>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Estimated Cost</span>
                  <strong className="font-mono text-emerald-700 tabular-nums">
                    {req.estimatedCostETB === 0
                      ? 'Internal (ETB 0)'
                      : `ETB ${req.estimatedCostETB.toLocaleString()}`}
                  </strong>
                </div>
              </div>

              {req.reviewNotes && (
                <div className="text-[11px] text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                  <strong>HR / IT Review:</strong> {req.reviewNotes}
                </div>
              )}

              {(isAdmin || currentUser.role === 'IT_MANAGER') &&
                (req.status === 'Pending Supervisor' || req.status === 'Pending HR & IT Approval') && (
                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        updateTrainingRequests((prev) =>
                          prev.map((r) =>
                            r.id === req.id
                              ? {
                                  ...r,
                                  status: 'Declined',
                                  reviewedBy: currentUser.fullName,
                                  reviewNotes: 'Deferred to next quarterly training budget window.',
                                }
                              : r
                          )
                        );
                        showToast(`Training request ${req.id} declined.`);
                      }}
                      className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 rounded-xl text-xs font-bold cursor-pointer"
                    >
                      Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateTrainingRequests((prev) =>
                          prev.map((r) =>
                            r.id === req.id
                              ? {
                                  ...r,
                                  status: 'Approved & Scheduled',
                                  reviewedBy: currentUser.fullName,
                                  reviewNotes: `Approved & scheduled by ${currentUser.fullName}.`,
                                }
                              : r
                          )
                        );
                        showToast(`Training request ${req.id} approved and scheduled!`);
                      }}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                    >
                      Approve &amp; Schedule
                    </button>
                  </div>
                )}
            </div>
          ))}
        </div>
      ) : (
        <>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-500 font-bold mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>Filter:</span>
          </span>
          {[
            { id: 'ALL', label: `All Modules (${courses.length})` },
            { id: 'IT_MANAGER', label: `IT Manager Curated (${itManagerCount})` },
            { id: 'CORPORATE_HR', label: `Corporate HR Curated (${corporateHrCount})` },
            { id: 'IN_PROGRESS', label: 'In Progress' },
            { id: 'COMPLETED', label: `Completed (${totalCompletedCount})` }
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterType(f.id)}
              className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer text-xs ${
                filterType === f.id
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <input
            type="text"
            placeholder="Search training or instructor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-blue-600"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>
      </div>

      {/* Training Courses Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredCourses.map((course) => {
          const isDone = course.status === 'Completed';
          const isEnrolled = course.status === 'Enrolled';
          const isIT = course.insertedBy === 'IT_MANAGER';

          return (
            <div
              key={course.id}
              className={`bg-white rounded-3xl border ${
                isDone
                  ? 'border-emerald-300 ring-1 ring-emerald-200/50'
                  : isIT
                  ? 'border-blue-200 hover:border-blue-400'
                  : 'border-slate-200 hover:border-indigo-400'
              } p-6 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4`}
            >
              <div className="space-y-3">
                {/* Header row: category badge + insertedBy badge + status badge */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-bold text-xs px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                      {course.category}
                    </span>

                    {course.insertedBy && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${
                          isIT
                            ? 'bg-cyan-50 text-cyan-800 border-cyan-200'
                            : 'bg-purple-50 text-purple-800 border-purple-200'
                        }`}
                      >
                        {isIT ? <Cpu className="w-3 h-3 text-cyan-700" /> : <UserCheck className="w-3 h-3 text-purple-700" />}
                        <span>{isIT ? 'Inserted by IT Manager' : 'Inserted by Corporate HR'}</span>
                      </span>
                    )}
                  </div>

                  <span
                    className={`font-bold text-xs px-2.5 py-0.5 rounded-full ${
                      isDone
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : isEnrolled
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {course.status}
                  </span>
                </div>

                {/* Course Title */}
                <div>
                  <h3 className="font-bold text-slate-900 font-display text-lg leading-snug">{course.title}</h3>
                  <div className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                    <span className="font-semibold text-slate-800">{course.instructor}</span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-500 font-mono text-[11px]">{course.instructorTitle || 'Official Faculty'}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  {course.description}
                </p>

                {/* Lecture Hours & Enrollment stats */}
                <div className="flex items-center gap-4 text-xs text-slate-600 pt-1">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{course.hours} Lecture Hours</span>
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span>{course.enrollmentCount} Staff Enrolled</span>
                  </span>
                  {course.syllabus && (
                    <span className="flex items-center gap-1.5 font-medium">
                      <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                      <span>{course.syllabus.length} Chapters</span>
                    </span>
                  )}
                </div>

                {/* Progress bar */}
                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-[11px] text-slate-600 font-medium">
                    <span>Curriculum Completion Progress</span>
                    <span className="font-mono font-bold text-slate-900">{course.progressPercent}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        isDone ? 'bg-emerald-600' : isIT ? 'bg-cyan-600' : 'bg-blue-600'
                      }`}
                      style={{ width: `${course.progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* If completed, show certificate code badge */}
                {course.certificateCode && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs animate-in fade-in">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-emerald-700 shrink-0" />
                      <div>
                        <span className="font-bold text-emerald-950 block">Official Digital Certificate Conferred</span>
                        <span className="font-mono text-[11px] text-emerald-800 font-bold">{course.certificateCode}</span>
                      </div>
                    </div>
                    {onNavigateToTab && (
                      <button
                        type="button"
                        onClick={() => onNavigateToTab('certificates')}
                        className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-[11px] cursor-pointer"
                      >
                        View in Certificates
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Actions Row */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">
                  Module Ref: {course.id}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStartTraining(course)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all shadow-xs ${
                      isDone
                        ? 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                        : isEnrolled
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : 'bg-blue-900 hover:bg-blue-800 text-white'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>
                      {isDone ? 'Review Course Material' : isEnrolled ? 'Resume Training' : 'Start Training'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
        </>
      )}

      {/* MODAL: SUBMIT TRAINING REQUEST */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base font-display">
                Submit Training Request
              </h3>
              <button
                type="button"
                onClick={() => setIsRequestModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!reqTitle.trim() || !reqJustification.trim()) return;
                const newReq: TrainingRequestRecord = {
                  id: `TRQ-2026-${Math.floor(200 + Math.random() * 799)}`,
                  employeeId: currentUser.id,
                  employeeName: currentUser.fullName,
                  department: currentUser.department,
                  courseTitle: reqTitle.trim(),
                  provider: reqProvider.trim(),
                  trainingType: reqType,
                  requestedHours: Number(reqHours) || 16,
                  estimatedCostETB: Number(reqCostETB) || 0,
                  preferredStartDate: reqStartDate,
                  justification: reqJustification.trim(),
                  submittedDate: new Date().toISOString().slice(0, 10),
                  status: 'Pending HR & IT Approval',
                };
                updateTrainingRequests([newReq, ...trainingRequests]);
                setIsRequestModalOpen(false);
                setActiveTrainingTab('requests');
                setReqTitle('');
                setReqJustification('');
                showToast(`Training request ${newReq.id} submitted to HR & IT Manager.`);
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">Requested Course / Certification *</label>
                <input
                  type="text"
                  required
                  value={reqTitle}
                  onChange={(e) => setReqTitle(e.target.value)}
                  placeholder="e.g. Export Customs Compliance & ERP Integration"
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Training Type</label>
                  <select
                    value={reqType}
                    onChange={(e) => setReqType(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                  >
                    <option value="Technical Workshop">Technical Workshop</option>
                    <option value="External University / Certification">External University / Certification</option>
                    <option value="Internal Academy">Internal Academy</option>
                    <option value="Safety & Compliance">Safety &amp; Compliance</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Training Provider</label>
                  <input
                    type="text"
                    value={reqProvider}
                    onChange={(e) => setReqProvider(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Hours</label>
                  <input
                    type="number"
                    min={1}
                    value={reqHours}
                    onChange={(e) => setReqHours(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Est. Cost (ETB)</label>
                  <input
                    type="number"
                    min={0}
                    value={reqCostETB}
                    onChange={(e) => setReqCostETB(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Target Start</label>
                  <input
                    type="date"
                    value={reqStartDate}
                    onChange={(e) => setReqStartDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Operational Justification *</label>
                <textarea
                  rows={3}
                  required
                  value={reqJustification}
                  onChange={(e) => setReqJustification(e.target.value)}
                  placeholder="How does this training support your department KPIs?"
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsRequestModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl cursor-pointer"
                >
                  Submit Training Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 1: INTERACTIVE COURSE PLAYER ("START TRAINING FOR EMPLOYEES")
          ========================================================================= */}
      {activePlayerCourse && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 shadow-2xl border border-slate-200 space-y-5 my-6 max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 shrink-0">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white ${
                    activePlayerCourse.insertedBy === 'IT_MANAGER' ? 'bg-cyan-700' : 'bg-blue-900'
                  }`}
                >
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 font-mono">
                      {activePlayerCourse.category}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      Curated by {activePlayerCourse.instructor}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold font-display text-slate-900 mt-0.5">
                    {activePlayerCourse.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActivePlayerCourse(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Left Syllabus / Right Lesson Content */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 overflow-y-auto flex-1 pr-1 text-xs">
              {/* Left Column: Chapters / Syllabus Navigation */}
              <div className="md:col-span-4 space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                  <span className="font-bold text-slate-800 uppercase tracking-wider text-[11px] font-mono">
                    Course Syllabus
                  </span>
                  <span className="font-mono text-xs font-bold text-blue-800">
                    {activePlayerCourse.progressPercent}%
                  </span>
                </div>

                <div className="space-y-1.5">
                  {(activePlayerCourse.syllabus || [
                    'Foundations & Policy Architecture',
                    'Operational Step-by-Step Procedure',
                    'Anti-Risk Best Practices & Verification',
                    'Knowledge Assessment & Certificate Confee'
                  ]).map((chapter, idx) => {
                    const isCompleted = (completedChapters[activePlayerCourse.id] || []).includes(idx);
                    const isCurrent = currentChapterIndex === idx;

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCurrentChapterIndex(idx)}
                        className={`w-full text-left p-2.5 rounded-xl transition flex items-start gap-2.5 cursor-pointer ${
                          isCurrent
                            ? 'bg-blue-900 text-white font-bold shadow-xs'
                            : isCompleted
                            ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                            : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                        }`}
                      >
                        <div className="mt-0.5 shrink-0">
                          {isCompleted ? (
                            <CheckCircle2
                              className={`w-3.5 h-3.5 ${isCurrent ? 'text-emerald-300' : 'text-emerald-600'}`}
                            />
                          ) : (
                            <span
                              className={`w-3.5 h-3.5 rounded-full border text-[9px] flex items-center justify-center font-mono ${
                                isCurrent
                                  ? 'border-white text-white'
                                  : 'border-slate-400 text-slate-600'
                              }`}
                            >
                              {idx + 1}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[11px] block leading-tight truncate">{chapter}</span>
                          <span
                            className={`text-[9px] block font-mono ${
                              isCurrent ? 'text-blue-200' : 'text-slate-400'
                            }`}
                          >
                            Chapter {idx + 1} · {isCompleted ? 'Completed' : 'Pending'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Simulated Audio Lecture Player */}
                <div className="mt-4 p-3 bg-white rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-800 flex items-center gap-1.5">
                      <Volume2 className="w-3.5 h-3.5 text-blue-700" />
                      <span>Audio Lecture</span>
                    </span>
                    <span className="font-mono text-slate-500 text-[10px]">12:45 / 24:00</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                      className="p-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg cursor-pointer"
                    >
                      {isPlayingAudio ? <VolumeX className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                    </button>
                    <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-700 h-full transition-all"
                        style={{ width: `${audioProgress}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 block italic">
                    Narrated by {activePlayerCourse.instructor}
                  </span>
                </div>
              </div>

              {/* Right Column: Active Lesson Content & Interactive Assessment */}
              <div className="md:col-span-8 space-y-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="font-mono text-[11px] font-bold text-blue-800 uppercase">
                      Chapter {currentChapterIndex + 1} of {(activePlayerCourse.syllabus || []).length || 4}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-mono">
                      Required for Official Credential
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 font-display">
                    {(activePlayerCourse.syllabus && activePlayerCourse.syllabus[currentChapterIndex]) ||
                      `Operational Chapter ${currentChapterIndex + 1}`}
                  </h3>

                  {/* Dynamic Chapter Text */}
                  <div className="space-y-2 text-slate-700 leading-relaxed text-xs">
                    <p>
                      Welcome to this official capacity building module authorized by the{' '}
                      <strong>
                        {activePlayerCourse.insertedBy === 'IT_MANAGER'
                          ? 'IT Management Directorate'
                          : 'Corporate Human Resources Department'}
                      </strong>
                      . All operational procedures described in this chapter comply strictly with Getasew Investment Group internal policies and Labour Proclamation No. 1156/2019.
                    </p>

                    <div className="bg-blue-50/70 p-3.5 rounded-xl border border-blue-100 space-y-1.5 text-blue-950">
                      <span className="font-bold block flex items-center gap-1.5 text-blue-900">
                        <Sparkles className="w-3.5 h-3.5 text-blue-700" />
                        <span>Core Operational Principles:</span>
                      </span>
                      <ul className="list-disc list-inside space-y-1 text-[11px] text-blue-900">
                        <li>Maintain complete confidentiality and least-privilege security at all times.</li>
                        <li>Personal employee data is isolated: only the account owner may edit personal demographics.</li>
                        <li>Equipment &amp; assigned assets remain company property and must be logged in your profile.</li>
                        <li>All time tracking and biometric arrivals feed directly into audited payroll reports.</li>
                      </ul>
                    </div>

                    <p>
                      To finalize this chapter, ensure you have reviewed the required directives and acknowledge your operational responsibilities.
                    </p>
                  </div>

                  {/* Interactive Chapter Action */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      disabled={currentChapterIndex === 0}
                      onClick={() => setCurrentChapterIndex((prev) => Math.max(0, prev - 1))}
                      className="px-3 py-1.5 border border-slate-200 rounded-xl text-slate-600 disabled:opacity-40 cursor-pointer"
                    >
                      Previous Chapter
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleMarkChapterDone(
                          activePlayerCourse.id,
                          currentChapterIndex,
                          (activePlayerCourse.syllabus || []).length || 4
                        )
                      }
                      className="px-4 py-2 bg-gradient-to-r from-blue-800 to-indigo-900 hover:from-blue-900 hover:to-indigo-950 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark Chapter Complete &amp; Continue</span>
                    </button>
                  </div>
                </div>

                {/* Interactive Assessment / Quiz Box */}
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
                    <span className="font-bold text-slate-900 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-amber-600" />
                      <span>Quick Knowledge Assessment (Certification Check)</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Passing Grade: 100%
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <p className="font-bold text-slate-800 mb-1.5">
                        Question 1: Who is authorized to modify an employee's personal demographics (mother's name, Kebele ID, personal phone)?
                      </p>
                      <div className="space-y-1">
                        {[
                          'Only the individual account owner (Personal User)',
                          'Any Department Manager or Supervisor',
                          'External IT Support Personnel'
                        ].map((opt, oIdx) => (
                          <label
                            key={oIdx}
                            className={`flex items-center gap-2 p-2 rounded-xl border cursor-pointer ${
                              selectedQuizAnswers[0] === oIdx
                                ? 'bg-blue-50 border-blue-400 text-blue-950 font-bold'
                                : 'bg-white border-slate-200 text-slate-700'
                            }`}
                          >
                            <input
                              type="radio"
                              name="q1"
                              checked={selectedQuizAnswers[0] === oIdx}
                              onChange={() => setSelectedQuizAnswers({ ...selectedQuizAnswers, 0: oIdx })}
                              className="accent-blue-700"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="font-bold text-slate-800 mb-1.5">
                        Question 2: Under GIG Asset Management policy, where does assigned equipment (laptops, vehicles) auto-display?
                      </p>
                      <div className="space-y-1">
                        {[
                          'Auto-shown in the Employee Profile & Assigned Assets Directory',
                          'Only on paper receipt vouchers filed in regional warehouse',
                          'In unverified spreadsheet files without serial tracking'
                        ].map((opt, oIdx) => (
                          <label
                            key={oIdx}
                            className={`flex items-center gap-2 p-2 rounded-xl border cursor-pointer ${
                              selectedQuizAnswers[1] === oIdx
                                ? 'bg-blue-50 border-blue-400 text-blue-950 font-bold'
                                : 'bg-white border-slate-200 text-slate-700'
                            }`}
                          >
                            <input
                              type="radio"
                              name="q2"
                              checked={selectedQuizAnswers[1] === oIdx}
                              onChange={() => setSelectedQuizAnswers({ ...selectedQuizAnswers, 1: oIdx })}
                              className="accent-blue-700"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const correct = selectedQuizAnswers[0] === 0 && selectedQuizAnswers[1] === 0;
                          setQuizSubmitted(true);
                          setQuizScore(correct ? 100 : 50);
                          if (correct) {
                            showToast('Knowledge Assessment Passed with 100%! Ready to claim official certificate.');
                          }
                        }}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl cursor-pointer"
                      >
                        Submit Knowledge Check
                      </button>

                      {quizSubmitted && quizScore === 100 && (
                        <button
                          type="button"
                          onClick={() => handleCompleteTrainingAndClaimCert(activePlayerCourse)}
                          className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/20 animate-in bounce-in"
                        >
                          <Award className="w-4 h-4 text-amber-300" />
                          <span>Complete Training &amp; Claim Official Certificate</span>
                        </button>
                      )}
                    </div>

                    {conferredCertificate && (
                      <div className="mt-3 p-4 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-950 space-y-2 animate-in fade-in">
                        <div className="flex items-center gap-2 text-emerald-800 font-bold">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          <span>Training Conferred &amp; Conferred to {conferredCertificate.employeeName}!</span>
                        </div>
                        <p className="text-[11px] text-emerald-900 font-mono">
                          Certificate Serial: <strong>{conferredCertificate.certificateNumber}</strong> · Official Seal: {conferredCertificate.digitalSealSerial}
                        </p>
                        {onNavigateToTab && (
                          <button
                            type="button"
                            onClick={() => {
                              setActivePlayerCourse(null);
                              onNavigateToTab('certificates');
                            }}
                            className="mt-1 px-3 py-1.5 bg-emerald-800 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer hover:bg-emerald-900"
                          >
                            <Award className="w-3.5 h-3.5" />
                            <span>Open in Employee Certificates Software</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: INSERT TRAINING BY IT MANAGER & CORPORATE HR
          ========================================================================= */}
      {isInsertModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8 max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Insert New Training Module</h3>
                  <p className="text-[11px] text-slate-500">
                    Mandated for IT Manager &amp; Corporate HR Authoring
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsInsertModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleInsertTraining} className="space-y-3.5 text-xs overflow-y-auto pr-1 flex-1">
              {/* Quick-Fill Core Training Templates */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">
                    Quick-Fill Core Training Programs
                  </span>
                  <span className="text-[10px] text-slate-500">Click to populate fields</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CORE_TRAINING_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.title}
                      type="button"
                      onClick={() => {
                        setFormTitle(tpl.title);
                        setFormCategory(tpl.category);
                        setFormInsertedBy(tpl.insertedBy);
                        setFormInstructor(
                          tpl.insertedBy === 'IT_MANAGER' ? 'Amanuel Demelash' : 'Dawit Bekele'
                        );
                        setFormInstructorTitle(
                          tpl.insertedBy === 'IT_MANAGER'
                            ? 'IT Manager & System Administrator'
                            : 'Corporate Human Resources Officer'
                        );
                        setFormHours(tpl.hours);
                        setFormDescription(tpl.description);
                        setFormSyllabusRaw(tpl.syllabus);
                      }}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer transition-colors ${
                        formTitle === tpl.title
                          ? 'bg-blue-900 text-white border-blue-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:text-blue-900'
                      }`}
                    >
                      {tpl.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Authorizing Department Selector */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Insert Under Authority / Department *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFormInsertedBy('IT_MANAGER');
                      setFormInstructor('Amanuel Demelash');
                      setFormInstructorTitle('IT Manager & System Administrator');
                      setFormCategory('IT & Digital Security');
                    }}
                    className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 cursor-pointer transition ${
                      formInsertedBy === 'IT_MANAGER'
                        ? 'bg-cyan-50 border-cyan-400 text-cyan-950 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <Cpu className="w-4 h-4 text-cyan-700 mt-0.5 shrink-0" />
                    <div>
                      <strong className="block text-xs">IT Manager</strong>
                      <span className="text-[10px] text-slate-500 font-mono">
                        Cybersecurity, Data &amp; Systems
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setFormInsertedBy('CORPORATE_HR');
                      setFormInstructor('Dawit Bekele');
                      setFormInstructorTitle('Corporate Human Resources Officer');
                      setFormCategory('Leadership & Project Delivery');
                    }}
                    className={`p-3 rounded-2xl border text-left flex items-start gap-2.5 cursor-pointer transition ${
                      formInsertedBy === 'CORPORATE_HR'
                        ? 'bg-purple-50 border-purple-400 text-purple-950 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <UserCheck className="w-4 h-4 text-purple-700 mt-0.5 shrink-0" />
                    <div>
                      <strong className="block text-xs">Corporate HR</strong>
                      <span className="text-[10px] text-slate-500 font-mono">
                        Leadership, Ethics &amp; Soft Skills
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Training Program Title *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Project Management or Cybersecurity Awareness"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-semibold"
                />
              </div>

              {/* Category & Hours */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Curriculum Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white font-medium"
                  >
                    <option value="Leadership & Project Delivery">Leadership &amp; Project Delivery</option>
                    <option value="Personal Effectiveness & Productivity">Personal Effectiveness &amp; Productivity</option>
                    <option value="Communication & Workplace Skills">Communication &amp; Workplace Skills</option>
                    <option value="Leadership & People Management">Leadership &amp; People Management</option>
                    <option value="IT & Digital Security">IT &amp; Digital Security</option>
                    <option value="Data & Digital Tools">Data &amp; Digital Tools</option>
                    <option value="Corporate Governance & Labour Law">Corporate Governance &amp; Labour Law</option>
                    <option value="Operations Technology">Operations Technology</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Lecture Hours</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={formHours}
                    onChange={(e) => setFormHours(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono"
                  />
                </div>
              </div>

              {/* Instructor Credentials */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Instructor Full Name</label>
                  <input
                    type="text"
                    value={formInstructor}
                    onChange={(e) => setFormInstructor(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Instructor Official Title</label>
                  <input
                    type="text"
                    value={formInstructorTitle}
                    onChange={(e) => setFormInstructorTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">Curriculum Overview / Summary</label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Outline the scope and mandatory nature of this module..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl"
                />
              </div>

              {/* Syllabus Chapters (Line by line) */}
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Syllabus Chapters (One per line)
                </label>
                <textarea
                  rows={3}
                  value={formSyllabusRaw}
                  onChange={(e) => setFormSyllabusRaw(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-[11px]"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsInsertModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-blue-900 to-indigo-900 hover:from-blue-800 hover:to-indigo-800 text-white font-bold rounded-xl cursor-pointer shadow-md"
                >
                  Insert &amp; Deploy Training
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
