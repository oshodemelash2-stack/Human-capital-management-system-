import React, { useState, useMemo } from 'react';
import { INITIAL_MONTHLY_PERFORMANCE, REGIONAL_STAFF_DATABASE } from '../../data/mockData';
import { MonthlyPerformanceRecord, UserProfile } from '../../types';
import {
  Award,
  TrendingUp,
  FileSpreadsheet,
  Upload,
  Download,
  Plus,
  Edit2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Building2,
  Users,
  Search,
  Filter,
  BarChart3,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Star,
  FileText,
  X,
  Layers,
  ChevronDown,
  Info
} from 'lucide-react';

interface PerformanceManagementViewProps {
  currentUser: UserProfile;
  isAdmin?: boolean;
}

export const PerformanceManagementView: React.FC<PerformanceManagementViewProps> = ({
  currentUser,
  isAdmin = false
}) => {
  const [performanceRecords, setPerformanceRecords] = useState<MonthlyPerformanceRecord[]>(INITIAL_MONTHLY_PERFORMANCE);
  const [selectedMonth, setSelectedMonth] = useState<string>('September 2026');
  const [selectedViewTab, setSelectedViewTab] = useState<'individual' | 'department-shift' | 'add-edit' | 'import-csv'>('individual');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(isAdmin ? 'ALL' : currentUser.id);
  const [reportBreakdown, setReportBreakdown] = useState<'department' | 'shift'>('department');
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  // Add / Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingRecordId, setEditingRecordId] = useState<string | null>(null);
  const [formEmpId, setFormEmpId] = useState('GIG-EMP-2089');
  const [formMonth, setFormMonth] = useState('October 2026');
  const [formRating, setFormRating] = useState(4.8);
  const [formProductivity, setFormProductivity] = useState(96);
  const [formQuality, setFormQuality] = useState(98);
  const [formAttendance, setFormAttendance] = useState(98);
  const [formExecution, setFormExecution] = useState(95);
  const [formInitiative, setFormInitiative] = useState(96);
  const [formStrategic, setFormStrategic] = useState(94);
  const [formFeedback, setFormFeedback] = useState('');
  const [formStrengths, setFormStrengths] = useState('');
  const [formAreasOfImprovement, setFormAreasOfImprovement] = useState('');
  const [formPromotion, setFormPromotion] = useState<MonthlyPerformanceRecord['promotionRecommendation']>('Recommended for Promotion');
  const [formStatus, setFormStatus] = useState<'Draft' | 'Submitted'>('Submitted');

  // CSV Import State
  const [csvRawText, setCsvRawText] = useState('');
  const [csvPreviewRows, setCsvPreviewRows] = useState<Partial<MonthlyPerformanceRecord>[]>([]);
  const [csvParseSuccess, setCsvParseSuccess] = useState(false);

  // Available Months
  const availableMonths = ['October 2026', 'September 2026', 'August 2026', 'July 2026'];

  // Individual employee current monthly record
  const activeEmployeeTargetId = isAdmin
    ? selectedEmployeeId === 'ALL'
      ? 'GIG-EMP-2089'
      : selectedEmployeeId
    : currentUser.id;

  const currentEmpMonthlyRecord = useMemo(() => {
    return performanceRecords.find(
      (r) => r.employeeId === activeEmployeeTargetId && r.month === selectedMonth
    );
  }, [performanceRecords, activeEmployeeTargetId, selectedMonth]);

  // All monthly records for the active employee (Trajectory)
  const employeeHistoryRecords = useMemo(() => {
    return performanceRecords
      .filter((r) => r.employeeId === activeEmployeeTargetId)
      .sort((a, b) => b.month.localeCompare(a.month));
  }, [performanceRecords, activeEmployeeTargetId]);

  // Open Edit Modal for a Record
  const handleOpenEditModal = (rec?: MonthlyPerformanceRecord) => {
    if (rec) {
      setEditingRecordId(rec.id);
      setFormEmpId(rec.employeeId);
      setFormMonth(rec.month);
      setFormRating(rec.managerRating);
      setFormProductivity(rec.productivityScore);
      setFormQuality(rec.qualityScore);
      setFormAttendance(rec.attendanceScore);
      setFormExecution(rec.executionScore);
      setFormInitiative(rec.initiativeScore);
      setFormStrategic(rec.strategicAlignment);
      setFormFeedback(rec.feedbackNotes);
      setFormStrengths(rec.strengths);
      setFormAreasOfImprovement(rec.areasOfImprovement || '');
      setFormPromotion(rec.promotionRecommendation);
      setFormStatus(rec.status);
    } else {
      setEditingRecordId(null);
      setFormEmpId('GIG-EMP-2089');
      setFormMonth(selectedMonth);
      setFormRating(4.5);
      setFormProductivity(90);
      setFormQuality(90);
      setFormAttendance(95);
      setFormExecution(90);
      setFormInitiative(90);
      setFormStrategic(90);
      setFormFeedback('Consistent monthly performance achieving planned deliverables.');
      setFormStrengths('Technical competence and teamwork.');
      setFormAreasOfImprovement('');
      setFormPromotion('Eligible for Merit Increment');
      setFormStatus('Submitted');
    }
    setIsEditModalOpen(true);
  };

  // Save Performance Form
  const handleSavePerformanceForm = (e: React.FormEvent) => {
    e.preventDefault();
    const staff = REGIONAL_STAFF_DATABASE.find((s) => s.id === formEmpId) || {
      fullName: 'Amanuel Demelash',
      department: 'Information Technology & Systems',
      position: 'Senior Systems Specialist'
    };

    if (editingRecordId) {
      setPerformanceRecords((prev) =>
        prev.map((r) => {
          if (r.id === editingRecordId) {
            return {
              ...r,
              employeeId: formEmpId,
              employeeName: staff.fullName,
              department: staff.department,
              position: staff.position,
              month: formMonth,
              managerRating: Number(formRating),
              productivityScore: Number(formProductivity),
              qualityScore: Number(formQuality),
              attendanceScore: Number(formAttendance),
              executionScore: Number(formExecution),
              initiativeScore: Number(formInitiative),
              strategicAlignment: Number(formStrategic),
              feedbackNotes: formFeedback,
              strengths: formStrengths,
              areasOfImprovement: formAreasOfImprovement,
              promotionRecommendation: formPromotion,
              status: formStatus,
              submittedAt: formStatus === 'Submitted' ? new Date().toISOString() : undefined
            };
          }
          return r;
        })
      );
      setFeedbackNotice(`Performance record updated for ${staff.fullName} (${formMonth}).`);
    } else {
      const newRec: MonthlyPerformanceRecord = {
        id: `PERF-${Date.now().toString().slice(-4)}`,
        employeeId: formEmpId,
        employeeName: staff.fullName,
        department: staff.department,
        position: staff.position,
        shift: 'Morning Shift (08:30 - 17:30)',
        month: formMonth,
        year: 2026,
        managerRating: Number(formRating),
        productivityScore: Number(formProductivity),
        qualityScore: Number(formQuality),
        attendanceScore: Number(formAttendance),
        executionScore: Number(formExecution),
        initiativeScore: Number(formInitiative),
        strategicAlignment: Number(formStrategic),
        evaluatorId: currentUser.id,
        evaluatorName: currentUser.fullName,
        evaluatorRole: currentUser.position,
        feedbackNotes: formFeedback,
        strengths: formStrengths,
        areasOfImprovement: formAreasOfImprovement,
        promotionRecommendation: formPromotion,
        status: formStatus,
        submittedAt: formStatus === 'Submitted' ? new Date().toISOString() : undefined
      };
      setPerformanceRecords([newRec, ...performanceRecords]);
      setFeedbackNotice(`New monthly performance rating added for ${staff.fullName} (${formMonth})!`);
    }

    setIsEditModalOpen(false);
    setTimeout(() => setFeedbackNotice(null), 5000);
  };

  // CSV Import Parser
  const handleLoadSampleCSV = () => {
    const sample = `EmployeeID,EmployeeName,Department,Shift,Month,ProductivityScore,ManagerRating,PromotionRecommendation,Status\nGIG-EMP-2089,Amanuel Demelash,Information Technology & Systems,Morning Shift,October 2026,98,4.9,Recommended for Promotion,Submitted\nGIG-LOG-488,Almaz Kebede,Logistics Fleet & Import-Export,Night Logistics Shift,October 2026,84,4.2,Satisfactory / Maintain,Submitted\nGIG-ENG-304,Eng. Solomon Desta,Operations & Engineering Management,Morning Shift,October 2026,97,4.85,Fast-Track Talent,Submitted`;
    setCsvRawText(sample);
    parseCSVContent(sample);
  };

  const parseCSVContent = (text: string) => {
    try {
      const lines = text.trim().split('\n');
      if (lines.length < 2) return;
      const headers = lines[0].split(',').map((h) => h.trim());
      const parsed: Partial<MonthlyPerformanceRecord>[] = [];

      for (let i = 1; i < lines.length; i++) {
        const parts = lines[i].split(',').map((p) => p.trim());
        if (parts.length >= 7) {
          parsed.push({
            employeeId: parts[0],
            employeeName: parts[1],
            department: parts[2],
            shift: parts[3] || 'Morning Shift',
            month: parts[4] || selectedMonth,
            productivityScore: Number(parts[5]) || 90,
            managerRating: Number(parts[6]) || 4.5,
            promotionRecommendation: (parts[7] as any) || 'Eligible for Merit Increment',
            status: (parts[8] as any) || 'Submitted'
          });
        }
      }

      setCsvPreviewRows(parsed);
      setCsvParseSuccess(parsed.length > 0);
    } catch {
      setCsvParseSuccess(false);
    }
  };

  const handleConfirmCSVImport = () => {
    if (csvPreviewRows.length === 0) return;

    const newImported: MonthlyPerformanceRecord[] = csvPreviewRows.map((row, idx) => ({
      id: `PERF-CSV-${Date.now()}-${idx}`,
      employeeId: row.employeeId || 'GIG-EMP-2089',
      employeeName: row.employeeName || 'Staff Member',
      position: 'Enterprise Specialist',
      department: row.department || 'General Operations',
      shift: row.shift || 'Morning Shift (08:30 - 17:30)',
      month: row.month || selectedMonth,
      year: 2026,
      productivityScore: row.productivityScore || 90,
      managerRating: row.managerRating || 4.5,
      qualityScore: 92,
      attendanceScore: 95,
      executionScore: 90,
      initiativeScore: 90,
      strategicAlignment: 90,
      evaluatorId: currentUser.id,
      evaluatorName: currentUser.fullName,
      evaluatorRole: 'Management Evaluator',
      feedbackNotes: 'Imported via bulk CSV monthly appraisal schedule.',
      strengths: 'Operational delivery and compliance.',
      promotionRecommendation: row.promotionRecommendation || 'Eligible for Merit Increment',
      status: row.status || 'Submitted',
      submittedAt: new Date().toISOString()
    }));

    setPerformanceRecords([...newImported, ...performanceRecords]);
    setCsvPreviewRows([]);
    setCsvRawText('');
    setCsvParseSuccess(false);
    setFeedbackNotice(`Successfully imported ${newImported.length} monthly performance ratings from CSV!`);
    setSelectedViewTab('individual');
    setTimeout(() => setFeedbackNotice(null), 5000);
  };

  // Department-Wise Summary Computation
  const departmentStats = useMemo(() => {
    const depts: Record<string, { count: number; totalProd: number; totalRating: number; highest: MonthlyPerformanceRecord; lowest: MonthlyPerformanceRecord }> = {};

    performanceRecords
      .filter((r) => r.month === selectedMonth && r.status === 'Submitted')
      .forEach((r) => {
        if (!depts[r.department]) {
          depts[r.department] = {
            count: 0,
            totalProd: 0,
            totalRating: 0,
            highest: r,
            lowest: r
          };
        }
        depts[r.department].count += 1;
        depts[r.department].totalProd += r.productivityScore;
        depts[r.department].totalRating += r.managerRating;
        if (r.productivityScore > depts[r.department].highest.productivityScore) {
          depts[r.department].highest = r;
        }
        if (r.productivityScore < depts[r.department].lowest.productivityScore) {
          depts[r.department].lowest = r;
        }
      });

    return Object.entries(depts).map(([dept, data]) => ({
      department: dept,
      count: data.count,
      avgProductivity: Math.round(data.totalProd / data.count),
      avgRating: (data.totalRating / data.count).toFixed(2),
      highest: data.highest,
      lowest: data.lowest
    }));
  }, [performanceRecords, selectedMonth]);

  // Shift-Wise Summary Computation
  const shiftStats = useMemo(() => {
    const shifts: Record<string, { count: number; totalProd: number; totalRating: number; records: MonthlyPerformanceRecord[] }> = {};

    performanceRecords
      .filter((r) => r.month === selectedMonth && r.status === 'Submitted')
      .forEach((r) => {
        const shiftKey = r.shift.includes('Night') ? 'Night Logistics Shift' : 'Morning Shift (08:30 - 17:30)';
        if (!shifts[shiftKey]) {
          shifts[shiftKey] = { count: 0, totalProd: 0, totalRating: 0, records: [] };
        }
        shifts[shiftKey].count += 1;
        shifts[shiftKey].totalProd += r.productivityScore;
        shifts[shiftKey].totalRating += r.managerRating;
        shifts[shiftKey].records.push(r);
      });

    return Object.entries(shifts).map(([shiftName, data]) => ({
      shift: shiftName,
      count: data.count,
      avgProductivity: Math.round(data.totalProd / data.count),
      avgRating: (data.totalRating / data.count).toFixed(2),
      records: data.records
    }));
  }, [performanceRecords, selectedMonth]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 font-mono">
              Continuous Appraisal &amp; Productivity Evaluation
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold font-mono">
              Performance Management System
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5 flex items-center gap-2.5">
            <Award className="w-6 h-6 text-amber-500" />
            <span>Performance Management System</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            Performance management is an ongoing process of communication between a supervisor and an employee that occurs throughout the year, in support of accomplishing the strategic objectives of the organization. It maintains employee performance ratings to analyze productivity during evaluation and promotion.
          </p>
        </div>

        {/* Global Month Selector & Quick Actions */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5 bg-white border border-slate-300 rounded-xl px-3 py-1.5 shadow-2xs">
            <Clock className="w-3.5 h-3.5 text-blue-700" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="text-xs font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
            >
              {availableMonths.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {isAdmin && (
            <button
              onClick={() => handleOpenEditModal()}
              className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add / Edit Performance</span>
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

      {/* Main Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setSelectedViewTab('individual')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            selectedViewTab === 'individual'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Individual Employee Performance</span>
        </button>

        <button
          onClick={() => setSelectedViewTab('department-shift')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            selectedViewTab === 'department-shift'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Check Report: Department &amp; Shift Wise</span>
        </button>

        {isAdmin && (
          <button
            onClick={() => setSelectedViewTab('import-csv')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              selectedViewTab === 'import-csv'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Add Monthly Performance: Manual or Import CSV</span>
          </button>
        )}
      </div>

      {/* =========================================================
          TAB 1: INDIVIDUAL EMPLOYEE PERFORMANCE VIEW
          "This option shows us the rating given to the employee by a manager according to his performance in month. This will be shown only if the manager had submitted the rating to an employee in the Performance Management System."
          ========================================================= */}
      {selectedViewTab === 'individual' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Admin Staff Selector */}
          {isAdmin && (
            <div className="p-4 bg-white border border-slate-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-700" />
                <span className="font-bold text-xs text-slate-800">
                  Select Employee to View Individual Performance:
                </span>
              </div>
              <select
                value={activeEmployeeTargetId}
                onChange={(e) => setSelectedEmployeeId(e.target.value)}
                className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-900 cursor-pointer"
              >
                <option value="GIG-EMP-2089">Amanuel Demelash · IT &amp; Systems</option>
                <option value="GIG-EMP-1044">Selamawit Tadesse · Operations Manager</option>
                <option value="GIG-HR-0021">Dawit Bekele · Corporate HR Officer</option>
                <option value="GIG-HR-0034">Marta Asrat · Regional HR Hawassa</option>
                <option value="GIG-ENG-304">Eng. Solomon Desta · Engineering Head</option>
                <option value="GIG-LOG-209">Henok Tefera · Head of Logistics</option>
                <option value="GIG-FAC-401">Tsegaye Hailu · Factory Manager</option>
                <option value="GIG-LOG-488">Almaz Kebede · Warehouse Dispatch Clerk</option>
              </select>
            </div>
          )}

          {/* Conditional Rendering: Only show if Manager SUBMITTED rating */}
          {!currentEmpMonthlyRecord || currentEmpMonthlyRecord.status !== 'Submitted' ? (
            <div className="bg-amber-50/80 border-2 border-dashed border-amber-300 rounded-3xl p-8 text-center space-y-4 shadow-sm animate-in fade-in">
              <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto">
                <Clock className="w-7 h-7" />
              </div>
              <div className="space-y-1.5 max-w-lg mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200/80 text-amber-900 text-xs font-bold font-mono">
                  <span>Rating Status: Not Yet Submitted</span>
                </div>
                <h3 className="text-xl font-bold font-display text-slate-900">
                  Pending Manager Evaluation for {selectedMonth}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  This option shows the rating given to the employee by a manager according to performance in the month. <strong>This will be shown only if the manager has submitted the rating to the employee in the Performance Management System.</strong>
                </p>
                {currentEmpMonthlyRecord?.status === 'Draft' && (
                  <p className="text-xs text-indigo-700 font-semibold mt-2">
                    Current Cycle: Supervisor assessment is in Draft mode. Final verified score will appear once submitted.
                  </p>
                )}
              </div>

              {isAdmin && (
                <div className="pt-2">
                  <button
                    onClick={() => handleOpenEditModal(currentEmpMonthlyRecord)}
                    className="px-5 py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer shadow-sm transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>Submit Manager Rating for {selectedMonth}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Official Manager Submitted Rating Card */
            <div className="space-y-6">
              {/* Grand Score Banner */}
              <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-blue-800/40 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Official Rating Submitted by Manager · {currentEmpMonthlyRecord.month}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
                      {currentEmpMonthlyRecord.employeeName}
                    </h2>
                    <p className="text-xs text-slate-300 font-mono">
                      {currentEmpMonthlyRecord.position} · {currentEmpMonthlyRecord.department}
                    </p>
                  </div>

                  {/* Big Rating Badge */}
                  <div className="flex items-center gap-4 bg-white/10 backdrop-blur-xs p-4 sm:p-5 rounded-2xl border border-white/15 shrink-0">
                    <div className="text-center">
                      <div className="text-3xl sm:text-4xl font-black font-display text-amber-400 font-mono">
                        {currentEmpMonthlyRecord.managerRating.toFixed(1)} / 5.0
                      </div>
                      <div className="flex items-center justify-center gap-0.5 mt-1 text-amber-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= Math.round(currentEmpMonthlyRecord.managerRating)
                                ? 'fill-amber-400 text-amber-400'
                                : 'text-slate-500'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-[10px] text-slate-300 uppercase tracking-wider font-bold mt-1">
                        Manager Rating
                      </div>
                    </div>

                    <div className="h-12 w-px bg-white/20"></div>

                    <div className="text-center">
                      <div className="text-3xl sm:text-4xl font-black font-display text-emerald-400 font-mono">
                        {currentEmpMonthlyRecord.productivityScore}%
                      </div>
                      <div className="text-[10px] text-slate-300 uppercase tracking-wider font-bold mt-1">
                        Productivity Score
                      </div>
                    </div>
                  </div>
                </div>

                {/* Promotion & Evaluation Recommendations */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-300 font-medium">Evaluation Recommendation:</span>
                    <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-xs font-mono shadow-xs">
                      {currentEmpMonthlyRecord.promotionRecommendation}
                    </span>
                  </div>

                  <div className="text-xs text-slate-300 font-mono">
                    Evaluated by: <strong>{currentEmpMonthlyRecord.evaluatorName}</strong> ({currentEmpMonthlyRecord.evaluatorRole})
                  </div>
                </div>
              </div>

              {/* Criteria Scores Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs text-center">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Quality of Work</span>
                  <span className="text-xl font-bold font-display text-slate-900 font-mono mt-1 block">
                    {currentEmpMonthlyRecord.qualityScore}%
                  </span>
                  <span className="text-[10px] text-emerald-700 font-semibold">Exceeds Benchmark</span>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs text-center">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Punctuality &amp; Att.</span>
                  <span className="text-xl font-bold font-display text-slate-900 font-mono mt-1 block">
                    {currentEmpMonthlyRecord.attendanceScore}%
                  </span>
                  <span className="text-[10px] text-emerald-700 font-semibold">Full Compliance</span>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs text-center">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Job Execution</span>
                  <span className="text-xl font-bold font-display text-slate-900 font-mono mt-1 block">
                    {currentEmpMonthlyRecord.executionScore}%
                  </span>
                  <span className="text-[10px] text-blue-700 font-semibold">On-Time Deliveries</span>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs text-center">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Initiative &amp; Team</span>
                  <span className="text-xl font-bold font-display text-slate-900 font-mono mt-1 block">
                    {currentEmpMonthlyRecord.initiativeScore}%
                  </span>
                  <span className="text-[10px] text-purple-700 font-semibold">Proactive Driver</span>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs text-center col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Strategic Impact</span>
                  <span className="text-xl font-bold font-display text-slate-900 font-mono mt-1 block">
                    {currentEmpMonthlyRecord.strategicAlignment}%
                  </span>
                  <span className="text-[10px] text-indigo-700 font-semibold">Aligned with Goals</span>
                </div>
              </div>

              {/* Feedback & Strengths */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-3">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <h3 className="font-bold text-slate-900 text-sm font-display">
                      Key Strengths &amp; Accomplishments
                    </h3>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    {currentEmpMonthlyRecord.strengths}
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-3">
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <h3 className="font-bold text-slate-900 text-sm font-display">
                      Supervisor Evaluation Feedback &amp; Next Steps
                    </h3>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    {currentEmpMonthlyRecord.feedbackNotes}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Historical Trajectory for Individual */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-4">
            <h3 className="font-bold text-base font-display text-slate-900 flex items-center justify-between">
              <span>Historical Monthly Performance Trajectory</span>
              <span className="text-xs font-mono font-normal text-slate-400">
                {employeeHistoryRecords.length} Cycles Logged
              </span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-4 font-bold">Month &amp; Year</th>
                    <th className="py-2.5 px-3 font-bold">Manager Rating</th>
                    <th className="py-2.5 px-3 font-bold">Productivity Score</th>
                    <th className="py-2.5 px-3 font-bold">Evaluation Status</th>
                    <th className="py-2.5 px-3 font-bold">Promotion Recommendation</th>
                    <th className="py-2.5 px-4 font-bold text-right">Evaluator</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {employeeHistoryRecords.map((rec) => (
                    <tr key={rec.id} className="hover:bg-slate-50/60">
                      <td className="py-3 px-4 font-bold text-slate-900">{rec.month}</td>
                      <td className="py-3 px-3 font-mono font-bold text-amber-700">
                        {rec.status === 'Submitted' ? `${rec.managerRating.toFixed(1)} / 5.0` : '—'}
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-emerald-700">
                        {rec.status === 'Submitted' ? `${rec.productivityScore}%` : '—'}
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            rec.status === 'Submitted'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                              : 'bg-amber-50 text-amber-800 border-amber-300'
                          }`}
                        >
                          {rec.status === 'Submitted' ? 'Submitted' : 'Draft (Unsubmitted)'}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="font-semibold text-slate-800">
                          {rec.status === 'Submitted' ? rec.promotionRecommendation : 'Under Review'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right text-slate-500 font-mono text-[11px]">
                        {rec.evaluatorName}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          TAB 2: CHECK REPORT DEPARTMENT OR SHIFT WISE
          "Check Performance Report Department or Shift Wise."
          "With a performance management system, administrators or managers can analyze which employees are more productive or less productive based on performance reports."
          ========================================================= */}
      {selectedViewTab === 'department-shift' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Breakdown Toggle */}
          <div className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs text-slate-800">Report Dimension:</span>
              <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                <button
                  onClick={() => setReportBreakdown('department')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    reportBreakdown === 'department'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Department Wise Breakdown
                </button>
                <button
                  onClick={() => setReportBreakdown('shift')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    reportBreakdown === 'shift'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Shift Wise Breakdown
                </button>
              </div>
            </div>

            <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-xl border border-blue-200">
              Target Month: {selectedMonth}
            </span>
          </div>

          {/* Department-Wise View */}
          {reportBreakdown === 'department' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {departmentStats.map((dept, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <span className="font-bold text-slate-900 text-sm block font-display">
                          {dept.department}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {dept.count} Staff Evaluated
                        </span>
                      </div>
                      <Building2 className="w-5 h-5 text-blue-700" />
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Avg Productivity</span>
                        <span className="text-xl font-black text-blue-900 font-mono">
                          {dept.avgProductivity}%
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Avg Rating</span>
                        <span className="text-xl font-black text-amber-700 font-mono">
                          {dept.avgRating} / 5
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-emerald-800 font-bold block uppercase">Top Performer</span>
                          <span className="font-bold text-slate-900">{dept.highest.employeeName}</span>
                        </div>
                        <span className="font-mono font-black text-emerald-700 text-sm">
                          {dept.highest.productivityScore}%
                        </span>
                      </div>

                      {dept.lowest.id !== dept.highest.id && (
                        <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-amber-800 font-bold block uppercase">Needs Coaching</span>
                            <span className="font-bold text-slate-900">{dept.lowest.employeeName}</span>
                          </div>
                          <span className="font-mono font-black text-amber-800 text-sm">
                            {dept.lowest.productivityScore}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Shift-Wise View */}
          {reportBreakdown === 'shift' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {shiftStats.map((shift, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-4"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="font-bold text-base font-display text-slate-900">
                          {shift.shift}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {shift.count} active personnel evaluated during shift hours
                        </p>
                      </div>
                      <Clock className="w-5 h-5 text-indigo-700" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center">
                      <div>
                        <span className="text-xs text-slate-500 block">Shift Average Productivity</span>
                        <div className="text-2xl font-black text-blue-900 font-mono mt-0.5">
                          {shift.avgProductivity}%
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">Average Supervisor Rating</span>
                        <div className="text-2xl font-black text-amber-700 font-mono mt-0.5">
                          {shift.avgRating} / 5.0
                        </div>
                      </div>
                    </div>

                    {/* Personnel in this shift */}
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-700 block">Personnel Output Distribution:</span>
                      <div className="space-y-1.5 max-h-56 overflow-y-auto">
                        {shift.records.map((r) => (
                          <div
                            key={r.id}
                            className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs"
                          >
                            <div>
                              <span className="font-bold text-slate-900">{r.employeeName}</span>
                              <span className="text-slate-400 text-[10px] block font-mono">{r.department}</span>
                            </div>
                            <div className="text-right">
                              <span className="font-mono font-bold text-slate-900">{r.productivityScore}%</span>
                              <span className="text-[10px] text-slate-400 block">{r.promotionRecommendation}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Productivity Ranking Matrix: More Productive vs Less Productive */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-base font-display text-slate-900">
                  Productivity Analysis &amp; Promotion Decision Matrix
                </h3>
                <p className="text-xs text-slate-500">
                  Allows administrators and managers to analyze which employees are more productive or less productive based on performance reports for promotions and merit increments.
                </p>
              </div>

              <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200">
                Evaluation Metric Active
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 font-bold text-slate-900">Employee Name</th>
                    <th className="py-3 px-3 font-bold text-slate-900">Department &amp; Shift</th>
                    <th className="py-3 px-3 font-bold text-slate-900">Productivity Score</th>
                    <th className="py-3 px-3 font-bold text-slate-900">Rating</th>
                    <th className="py-3 px-3 font-bold text-slate-900">Productivity Tier</th>
                    <th className="py-3 px-4 font-bold text-slate-900">Promotion / Evaluation Decision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {performanceRecords
                    .filter((r) => r.month === selectedMonth && r.status === 'Submitted')
                    .sort((a, b) => b.productivityScore - a.productivityScore)
                    .map((r) => {
                      const isHighProductivity = r.productivityScore >= 90;
                      const isLowProductivity = r.productivityScore < 75;

                      return (
                        <tr key={r.id} className="hover:bg-slate-50/60">
                          <td className="py-3.5 px-4 font-bold text-slate-900">
                            <div>{r.employeeName}</div>
                            <span className="text-[10px] text-slate-400 font-mono">{r.employeeId}</span>
                          </td>
                          <td className="py-3.5 px-3">
                            <div>{r.department}</div>
                            <span className="text-[10px] text-slate-400">{r.shift}</span>
                          </td>
                          <td className="py-3.5 px-3 font-mono font-black text-sm">
                            <span
                              className={`px-2 py-0.5 rounded ${
                                isHighProductivity
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                  : isLowProductivity
                                  ? 'bg-rose-50 text-rose-800 border border-rose-200'
                                  : 'bg-blue-50 text-blue-800 border border-blue-200'
                              }`}
                            >
                              {r.productivityScore}%
                            </span>
                          </td>
                          <td className="py-3.5 px-3 font-mono font-bold text-amber-700">
                            {r.managerRating.toFixed(1)} / 5
                          </td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                isHighProductivity
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : isLowProductivity
                                  ? 'bg-rose-100 text-rose-900'
                                  : 'bg-slate-100 text-slate-800'
                              }`}
                            >
                              {isHighProductivity
                                ? 'High Productivity'
                                : isLowProductivity
                                ? 'Low Productivity (Action Required)'
                                : 'Standard Productivity'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-semibold">
                            <span
                              className={
                                isHighProductivity
                                  ? 'text-emerald-800 font-bold'
                                  : isLowProductivity
                                  ? 'text-rose-700'
                                  : 'text-slate-800'
                              }
                            >
                              {r.promotionRecommendation}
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
      )}

      {/* =========================================================
          TAB 3: ADD MONTHLY PERFORMANCE (MANUAL OR IMPORT CSV)
          "Add Monthly Performance Either Manually or Import CSV."
          ========================================================= */}
      {selectedViewTab === 'import-csv' && isAdmin && (
        <div className="space-y-6 animate-in fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Option A: Manual Entry Trigger */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-2xs space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                  <Edit2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg font-display text-slate-900">
                  Option 1: Add Performance Manually
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Enter monthly ratings, productivity percentage, weighted criteria scores (Quality, Attendance, Execution, Initiative, Strategy), and supervisor feedback notes for any individual employee.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => handleOpenEditModal()}
                  className="w-full py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Open Manual Performance Entry Form</span>
                </button>
              </div>
            </div>

            {/* Option B: Import CSV Feature */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-bold text-lg font-display text-slate-900">
                    Option 2: Import Monthly Ratings via CSV
                  </h3>
                </div>
                <button
                  onClick={handleLoadSampleCSV}
                  className="text-[10px] font-bold text-blue-700 hover:underline cursor-pointer"
                >
                  Load Sample CSV
                </button>
              </div>

              <p className="text-xs text-slate-500">
                Paste or upload CSV text containing columns: <code>EmployeeID, EmployeeName, Department, Shift, Month, ProductivityScore, ManagerRating, PromotionRecommendation, Status</code>
              </p>

              <div>
                <textarea
                  rows={4}
                  value={csvRawText}
                  onChange={(e) => {
                    setCsvRawText(e.target.value);
                    parseCSVContent(e.target.value);
                  }}
                  placeholder="Paste CSV rows here..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-mono text-slate-800"
                />
              </div>

              {csvParseSuccess && csvPreviewRows.length > 0 && (
                <div className="space-y-2 p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                  <div className="flex items-center justify-between text-xs text-emerald-900 font-bold">
                    <span>Parsed {csvPreviewRows.length} Employee Ratings</span>
                    <button
                      onClick={handleConfirmCSVImport}
                      className="px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                    >
                      Confirm &amp; Import All
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Edit / Add Performance Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <h3 className="font-bold text-slate-900 text-base font-display">
                  {editingRecordId ? 'Edit Performance Rating' : 'Add Monthly Performance Rating'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSavePerformanceForm} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Target Employee *</label>
                  <select
                    value={formEmpId}
                    onChange={(e) => setFormEmpId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-medium text-slate-800"
                  >
                    {REGIONAL_STAFF_DATABASE.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.fullName} ({s.id}) · {s.department}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Evaluation Month *</label>
                  <select
                    value={formMonth}
                    onChange={(e) => setFormMonth(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-bold text-slate-800"
                  >
                    {availableMonths.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Manager Rating (1.0 - 5.0) *</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1.0"
                    max="5.0"
                    required
                    value={formRating}
                    onChange={(e) => setFormRating(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono font-bold text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Productivity Score (0 - 100%) *</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={formProductivity}
                    onChange={(e) => setFormProductivity(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono font-bold text-slate-800"
                  />
                </div>
              </div>

              {/* Criteria breakdown */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-bold text-slate-800 block">Criteria Breakdown Scores (0 - 100%):</span>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] text-slate-500 font-bold mb-0.5">Quality of Work</label>
                    <input
                      type="number"
                      value={formQuality}
                      onChange={(e) => setFormQuality(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 rounded-lg p-1.5 font-mono text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 font-bold mb-0.5">Punctuality / Att.</label>
                    <input
                      type="number"
                      value={formAttendance}
                      onChange={(e) => setFormAttendance(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 rounded-lg p-1.5 font-mono text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-500 font-bold mb-0.5">Execution &amp; SLA</label>
                    <input
                      type="number"
                      value={formExecution}
                      onChange={(e) => setFormExecution(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 rounded-lg p-1.5 font-mono text-center"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Promotion / Evaluation Decision *</label>
                <select
                  value={formPromotion}
                  onChange={(e) => setFormPromotion(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-bold text-slate-800"
                >
                  <option value="Recommended for Promotion">Recommended for Promotion</option>
                  <option value="Fast-Track Talent">Fast-Track Talent</option>
                  <option value="Eligible for Merit Increment">Eligible for Merit Increment</option>
                  <option value="Satisfactory / Maintain">Satisfactory / Maintain</option>
                  <option value="Performance Improvement Plan (PIP)">Performance Improvement Plan (PIP)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Key Strengths &amp; Accomplishments *</label>
                <textarea
                  rows={2}
                  required
                  value={formStrengths}
                  onChange={(e) => setFormStrengths(e.target.value)}
                  placeholder="Summarize key strengths..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Supervisor Feedback &amp; Next Steps *</label>
                <textarea
                  rows={2}
                  required
                  value={formFeedback}
                  onChange={(e) => setFormFeedback(e.target.value)}
                  placeholder="Supervisor review commentary..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800"
                />
              </div>

              {/* Status: Draft vs Submitted */}
              <div className="p-3 bg-blue-50/80 rounded-2xl border border-blue-200 space-y-1">
                <label className="block font-bold text-blue-900 mb-1">
                  Submission Status to Employee *
                </label>
                <select
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value as any)}
                  className="w-full bg-white border border-blue-300 rounded-xl p-2 font-bold text-slate-800"
                >
                  <option value="Submitted">
                    Submitted (Official Rating visible to Employee)
                  </option>
                  <option value="Draft">
                    Draft (Hidden from Employee until finalized)
                  </option>
                </select>
                <p className="text-[10px] text-blue-800 mt-1">
                  Note: The employee will only see the rating if status is <strong>Submitted</strong>.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold transition-colors cursor-pointer"
                >
                  Save &amp; Record Rating
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
