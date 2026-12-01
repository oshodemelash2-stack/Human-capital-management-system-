import React, { useState, useMemo } from 'react';
import { INITIAL_DETAILED_ATTENDANCE, INITIAL_SHIFTS, REGIONAL_STAFF_DATABASE } from '../../data/mockData';
import { DetailedAttendanceLog, ShiftDefinition, UserProfile } from '../../types';
import {
  Clock,
  CheckCircle2,
  Calendar,
  MapPin,
  Fingerprint,
  TrendingUp,
  ShieldCheck,
  ShieldAlert,
  Search,
  Plus,
  X,
  Users
} from 'lucide-react';

interface AttendanceViewProps {
  currentUser: UserProfile;
  isAdmin?: boolean;
}

export const AttendanceView: React.FC<AttendanceViewProps> = ({ currentUser, isAdmin = false }) => {
  const [activeTab, setActiveTab] = useState<'logs' | 'schedule'>('logs');
  const [attendanceLogs, setAttendanceLogs] = useState<DetailedAttendanceLog[]>(INITIAL_DETAILED_ATTENDANCE);
  const [shifts, setShifts] = useState<ShiftDefinition[]>(INITIAL_SHIFTS);
  const [isShiftModalOpen, setIsShiftModalOpen] = useState(false);
  const [shiftName, setShiftName] = useState('');
  const [shiftCode, setShiftCode] = useState('');
  const [shiftStart, setShiftStart] = useState('08:30');
  const [shiftEnd, setShiftEnd] = useState('17:30');
  const [shiftDept, setShiftDept] = useState('Operations & Engineering Management');
  const [shiftHeadcount, setShiftHeadcount] = useState(15);
  const [selectedEmployeeFilter, setSelectedEmployeeFilter] = useState<string>(isAdmin ? 'ALL' : currentUser.id);
  const [selectedDepartmentFilter, setSelectedDepartmentFilter] = useState<string>('ALL');
  const [selectedShiftFilter, setSelectedShiftFilter] = useState<string>('ALL');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCheckedIn, setIsCheckedIn] = useState(true);
  const [punchFeedback, setPunchFeedback] = useState<string | null>(null);

  // Manual Punch Correction Modal
  const [isAdjustmentModalOpen, setIsAdjustmentModalOpen] = useState(false);
  const [adjustEmpId, setAdjustEmpId] = useState(currentUser.id);
  const [adjustDate, setAdjustDate] = useState('2026-10-19');
  const [adjustCheckIn, setAdjustCheckIn] = useState('08:30 AM');
  const [adjustCheckOut, setAdjustCheckOut] = useState('05:30 PM');
  const [adjustStatus, setAdjustStatus] = useState<DetailedAttendanceLog['status']>('Present');
  const [adjustReason, setAdjustReason] = useState('');

  // Live Biometric Punch Action (Personal In / Out)
  const handleTogglePunch = () => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const todayStr = new Date().toISOString().split('T')[0];
    const todayDayOfWeek = new Date().toLocaleDateString('en-US', { weekday: 'long' });

    if (isCheckedIn) {
      setIsCheckedIn(false);
      setAttendanceLogs((prev) =>
        prev.map((log) => {
          if (log.employeeId === currentUser.id && log.date === todayStr) {
            return {
              ...log,
              checkOut: timeStr,
              workingHours: 8.5
            };
          }
          return log;
        })
      );
      setPunchFeedback(`Departure time recorded at ${timeStr}. Session safely logged off with verified terminal IP.`);
    } else {
      setIsCheckedIn(true);
      const newPunch: DetailedAttendanceLog = {
        id: `ATT-LOG-${Date.now().toString().slice(-4)}`,
        employeeId: currentUser.id,
        employeeName: currentUser.fullName,
        department: currentUser.department,
        shift: 'Morning Shift (08:30 - 17:30)',
        date: todayStr,
        dayOfWeek: todayDayOfWeek,
        checkIn: timeStr,
        checkOut: 'In Progress',
        workingHours: 0,
        status: 'Present',
        location: 'Bole Corporate Tower, Addis Ababa - Terminal 01',
        terminalIp: '192.168.10.45 (Corporate Verified)',
        lateMinutes: 0,
        downtimeMinutes: 0,
        overtimeHours: 0,
        timeTheftAlert: { flagged: false },
        supervisorNote: 'Punched via live biometric scanner interface.'
      };
      setAttendanceLogs([newPunch, ...attendanceLogs]);
      setPunchFeedback(`Biometric Login Time verified at ${timeStr}. Anti-time theft geofence confirmed.`);
    }
    setTimeout(() => setPunchFeedback(null), 5000);
  };

  // Filter logs
  const filteredLogs = useMemo(() => {
    return attendanceLogs.filter((log) => {
      if (selectedEmployeeFilter !== 'ALL' && log.employeeId !== selectedEmployeeFilter) {
        return false;
      }
      if (selectedDepartmentFilter !== 'ALL' && log.department !== selectedDepartmentFilter) {
        return false;
      }
      if (selectedShiftFilter !== 'ALL' && !log.shift.includes(selectedShiftFilter)) {
        return false;
      }
      if (selectedStatusFilter !== 'ALL' && log.status !== selectedStatusFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const mName = log.employeeName.toLowerCase().includes(q);
        const mId = log.employeeId.toLowerCase().includes(q);
        const mDate = log.date.toLowerCase().includes(q);
        const mStatus = log.status.toLowerCase().includes(q);
        const mLoc = log.location.toLowerCase().includes(q);
        return mName || mId || mDate || mStatus || mLoc;
      }
      return true;
    });
  }, [
    attendanceLogs,
    selectedEmployeeFilter,
    selectedDepartmentFilter,
    selectedShiftFilter,
    selectedStatusFilter,
    searchQuery
  ]);

  // Aggregate stats
  const totalLogsCount = filteredLogs.length;
  const presentCount = filteredLogs.filter((l) => l.status === 'Present').length;
  const lateCount = filteredLogs.filter((l) => l.status === 'Late').length;
  const earlyOutCount = filteredLogs.filter((l) => l.status === 'Early Departure').length;
  const flaggedTheftCount = filteredLogs.filter((l) => l.timeTheftAlert?.flagged).length;
  const totalDowntimeMin = filteredLogs.reduce((acc, curr) => acc + curr.downtimeMinutes, 0);
  const totalHoursWorked = filteredLogs.reduce((acc, curr) => acc + curr.workingHours, 0);

  const punctualityPercent = totalLogsCount > 0
    ? Math.round((presentCount / totalLogsCount) * 100)
    : 100;

  // Add Manual Punch
  const handleSaveAdjustment = (e: React.FormEvent) => {
    e.preventDefault();
    const staff = REGIONAL_STAFF_DATABASE.find((s) => s.id === adjustEmpId) || {
      fullName: currentUser.fullName,
      department: currentUser.department
    };

    const newLog: DetailedAttendanceLog = {
      id: `ATT-CORR-${Date.now().toString().slice(-4)}`,
      employeeId: adjustEmpId,
      employeeName: staff.fullName,
      department: staff.department,
      shift: 'Morning Shift (08:30 - 17:30)',
      date: adjustDate,
      dayOfWeek: new Date(adjustDate).toLocaleDateString('en-US', { weekday: 'long' }),
      checkIn: adjustCheckIn,
      checkOut: adjustCheckOut,
      workingHours: 8.5,
      status: adjustStatus,
      location: 'Authorized Shift Gate (Manual Correction)',
      terminalIp: 'HR Console Override',
      lateMinutes: adjustStatus === 'Late' ? 20 : 0,
      downtimeMinutes: adjustStatus === 'Late' ? 20 : 0,
      overtimeHours: 0,
      timeTheftAlert: { flagged: false },
      supervisorNote: adjustReason || 'Manual adjustment approved by HR Management.'
    };

    setAttendanceLogs([newLog, ...attendanceLogs]);
    setIsAdjustmentModalOpen(false);
    setAdjustReason('');
    setPunchFeedback(`Attendance log updated successfully for ${staff.fullName}.`);
    setTimeout(() => setPunchFeedback(null), 5000);
  };

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 font-mono">
              Workforce Punctuality &amp; Hours Control
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold font-mono">
              Policy POL-01 · Proc. 1156/2019
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5 flex items-center gap-2.5">
            <span>Attendance Management System</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
            Attendance management is the process of preventing employee time theft by tracking employee working hours, login time, departures and time off. It plans attendance to have control over employees&apos; time and minimize downtime across the organization.
          </p>
        </div>

        {/* Live Punch & Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {isAdmin && (
            <button
              onClick={() => setIsAdjustmentModalOpen(true)}
              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 border border-slate-300 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-blue-700" />
              <span>Record / Adjust Shift</span>
            </button>
          )}

          <button
            onClick={handleTogglePunch}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-all shadow-sm ${
              isCheckedIn
                ? 'bg-amber-600 hover:bg-amber-700 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            <Fingerprint className="w-4 h-4" />
            <span>{isCheckedIn ? 'Record Departure (Log Out)' : 'Punch Biometric Check-In'}</span>
          </button>
        </div>
      </div>

      {punchFeedback && (
        <div className="p-3.5 bg-emerald-50 text-emerald-900 rounded-2xl text-xs flex items-center gap-2.5 border border-emerald-200 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-semibold">{punchFeedback}</span>
        </div>
      )}

      {/* Segmented Switcher: Biometric Logs vs Work & Shift Schedule */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('logs')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'logs'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Fingerprint className="w-3.5 h-3.5" />
            <span>Attendance &amp; Biometric Logs ({filteredLogs.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('schedule')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'schedule'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Work &amp; Shift Schedule ({shifts.length})</span>
          </button>
        </div>

        {activeTab === 'schedule' && isAdmin && (
          <button
            type="button"
            onClick={() => setIsShiftModalOpen(true)}
            className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Work Shift</span>
          </button>
        )}
      </div>

      {activeTab === 'schedule' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {shifts.map((sh) => (
              <div
                key={sh.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-blue-700">
                      {sh.code} · {sh.id}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 mt-0.5">{sh.name}</h3>
                    <span className="text-xs text-slate-500">{sh.department}</span>
                  </div>
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800">
                    {sh.startTime} – {sh.endTime}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{sh.description}</p>

                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block">Grace Window</span>
                    <strong className="font-mono text-slate-900">{sh.gracePeriodMinutes} mins</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Break Time</span>
                    <strong className="font-mono text-slate-900">{sh.breakDurationMinutes} mins</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">Staffing</span>
                    <strong className="font-mono text-emerald-700">
                      {sh.assignedCount}/{sh.requiredHeadcount}
                    </strong>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {sh.workingDays.map((d) => (
                    <span
                      key={d}
                      className="text-[10px] font-mono font-semibold bg-blue-50 text-blue-900 border border-blue-200 px-2 py-0.5 rounded"
                    >
                      {d.slice(0, 3)}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h3 className="font-bold font-display text-sm text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-700" />
              <span>Active Staff Shift Roster (Ethiopian Work Week — 44 hrs/wk)</span>
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3 font-bold">Employee</th>
                    <th className="py-2.5 px-3 font-bold">Department</th>
                    <th className="py-2.5 px-3 font-bold">Assigned Shift</th>
                    <th className="py-2.5 px-3 font-bold">Hub Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {REGIONAL_STAFF_DATABASE.slice(0, 8).map((st, idx) => {
                    const assignedShift = shifts[idx % shifts.length];
                    return (
                      <tr key={st.id}>
                        <td className="py-2.5 px-3 font-semibold text-slate-900">
                          {st.fullName} <span className="font-mono text-[10px] text-slate-400">({st.id})</span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-600">{st.department}</td>
                        <td className="py-2.5 px-3 font-mono text-blue-800 font-semibold">
                          {assignedShift.name} ({assignedShift.startTime}–{assignedShift.endTime})
                        </td>
                        <td className="py-2.5 px-3 text-slate-600">{st.branchLocation}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Punctuality Score</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold font-display text-emerald-700 font-mono mt-1">
            {punctualityPercent}%
          </div>
          <span className="text-[10px] text-slate-400">Zero time-theft tolerance</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Downtime Control</span>
            <Clock className="w-4 h-4 text-blue-700" />
          </div>
          <div className="text-2xl font-bold font-display text-blue-900 font-mono mt-1">
            {totalDowntimeMin} mins
          </div>
          <span className="text-[10px] text-slate-400">
            {lateCount} late · {earlyOutCount} early departures
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Shift Hours Logged</span>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono mt-1">
            {totalHoursWorked.toFixed(1)} hrs
          </div>
          <span className="text-[10px] text-slate-400">Standard 44 hrs/week law</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Time-Theft Alerts</span>
            <ShieldAlert className={`w-4 h-4 ${flaggedTheftCount > 0 ? 'text-rose-600 animate-pulse' : 'text-slate-400'}`} />
          </div>
          <div className={`text-2xl font-bold font-display font-mono mt-1 ${flaggedTheftCount > 0 ? 'text-rose-600' : 'text-slate-800'}`}>
            {flaggedTheftCount} Flagged
          </div>
          <span className="text-[10px] text-slate-400">Geofence &amp; turnstile audit</span>
        </div>
      </div>

      {/* Anti-Time Theft & Downtime Control Banner */}
      <div className="p-4 bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white rounded-2xl border border-blue-900/60 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/30 text-amber-400 flex items-center justify-center shrink-0 border border-blue-500/30">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-white font-display">
                Active Employee Time-Theft Prevention &amp; Shift Protection Engine
              </span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30 font-mono font-bold">
                Live Geofenced
              </span>
            </div>
            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              Biometric scanners log exact <strong>login time (in time)</strong> and <strong>departure (out time)</strong>. Any unexcused early departure, proxy punching, or unauthorized idle downtime automatically triggers notification to the supervisor under Labour Proclamation 1156/2019.
            </p>
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-3 bg-white/10 px-3.5 py-2 rounded-xl border border-white/10 text-xs">
          <div className="text-right">
            <span className="text-[10px] text-slate-300 uppercase block font-mono">Working Shift</span>
            <span className="font-bold text-amber-300 font-mono">08:30 – 17:30 EAT</span>
          </div>
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by employee, date, location, or status..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Employee Selector (for Admins or Managers) */}
            {isAdmin && (
              <select
                value={selectedEmployeeFilter}
                onChange={(e) => setSelectedEmployeeFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 cursor-pointer"
              >
                <option value="ALL">All Employees (Group Roster)</option>
                <option value="GIG-EMP-2089">Amanuel Demelash (IT)</option>
                <option value="GIG-EMP-1044">Selamawit Tadesse (Operations)</option>
                <option value="GIG-LOG-488">Almaz Kebede (Logistics)</option>
                <option value="GIG-ENG-304">Eng. Solomon Desta (Engineering)</option>
                <option value="GIG-HR-0034">Marta Asrat (Regional HR)</option>
              </select>
            )}

            {/* Department */}
            <select
              value={selectedDepartmentFilter}
              onChange={(e) => setSelectedDepartmentFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <option value="ALL">All Departments</option>
              <option value="Information Technology & Systems">IT &amp; Systems</option>
              <option value="Operations & Engineering Management">Operations &amp; Engineering</option>
              <option value="Logistics, Fleet & Import-Export">Logistics &amp; Fleet</option>
              <option value="Regional Human Resources">Regional HR</option>
            </select>

            {/* Shift */}
            <select
              value={selectedShiftFilter}
              onChange={(e) => setSelectedShiftFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <option value="ALL">All Shifts</option>
              <option value="Morning">Morning Shift (08:30 - 17:30)</option>
              <option value="Night">Night Logistics Shift</option>
            </select>

            {/* Status */}
            <select
              value={selectedStatusFilter}
              onChange={(e) => setSelectedStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 cursor-pointer"
            >
              <option value="ALL">All Statuses</option>
              <option value="Present">Present</option>
              <option value="Late">Late (Past Grace)</option>
              <option value="Early Departure">Early Departure</option>
              <option value="Absent">Absent</option>
              <option value="On Leave">On Leave</option>
            </select>

            {(selectedEmployeeFilter !== 'ALL' ||
              selectedDepartmentFilter !== 'ALL' ||
              selectedShiftFilter !== 'ALL' ||
              selectedStatusFilter !== 'ALL' ||
              searchQuery) && (
              <button
                onClick={() => {
                  setSelectedEmployeeFilter(isAdmin ? 'ALL' : currentUser.id);
                  setSelectedDepartmentFilter('ALL');
                  setSelectedShiftFilter('ALL');
                  setSelectedStatusFilter('ALL');
                  setSearchQuery('');
                }}
                className="px-2.5 py-2 text-xs text-rose-600 hover:bg-rose-50 rounded-xl font-bold cursor-pointer transition-colors"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Attendance Details Table */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="font-bold font-display text-base text-slate-900 flex items-center gap-2">
              <span>Employee Attendance Details</span>
              <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                {filteredLogs.length} Records
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Showing working day, attendance log ID, in time, out time, working hours, and time theft status.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-400 font-mono">
              Grace Period: 15 mins · Policy POL-01
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4 font-bold text-slate-900">Working Day</th>
                <th className="py-3 px-3 font-bold text-slate-900">Employee Details</th>
                <th className="py-3 px-3 font-bold text-slate-900">In Time (Login)</th>
                <th className="py-3 px-3 font-bold text-slate-900">Out Time (Departure)</th>
                <th className="py-3 px-3 font-bold text-slate-900">Working Hours</th>
                <th className="py-3 px-3 font-bold text-slate-900">Downtime</th>
                <th className="py-3 px-3 font-bold text-slate-900">Status</th>
                <th className="py-3 px-4 font-bold text-slate-900">Biometric Gate &amp; Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400">
                    No attendance records matching the current filter parameters.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => {
                  const hasTheftWarning = log.timeTheftAlert?.flagged;
                  return (
                    <tr
                      key={log.id}
                      className={`hover:bg-slate-50/70 transition-colors ${
                        hasTheftWarning ? 'bg-rose-50/40' : ''
                      }`}
                    >
                      {/* Working Day */}
                      <td className="py-3.5 px-4 font-medium text-slate-900">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                          <div>
                            <span className="block font-bold text-xs">{log.date}</span>
                            <span className="text-[11px] text-slate-500 font-mono">{log.dayOfWeek}</span>
                          </div>
                        </div>
                      </td>

                      {/* Employee Details */}
                      <td className="py-3.5 px-3">
                        <div className="font-bold text-slate-900">{log.employeeName}</div>
                        <div className="text-[10px] text-slate-400 truncate max-w-[160px]">
                          {log.department}
                        </div>
                        <span className="text-[9px] font-mono text-indigo-700 bg-indigo-50 px-1.5 py-0.2 rounded border border-indigo-100">
                          {log.shift}
                        </span>
                      </td>

                      {/* In Time */}
                      <td className="py-3.5 px-3 font-mono font-bold text-emerald-700">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                          <span>{log.checkIn}</span>
                        </div>
                        {log.lateMinutes > 0 && (
                          <span className="text-[10px] text-amber-700 font-sans block mt-0.5">
                            +{log.lateMinutes}m Late
                          </span>
                        )}
                      </td>

                      {/* Out Time */}
                      <td className="py-3.5 px-3 font-mono text-slate-800">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                          <span>{log.checkOut}</span>
                        </div>
                      </td>

                      {/* Working Hours */}
                      <td className="py-3.5 px-3 font-mono font-bold text-slate-900">
                        <div>{log.workingHours} hrs</div>
                        {log.overtimeHours > 0 && (
                          <span className="text-[10px] text-blue-700 font-sans font-semibold">
                            +{log.overtimeHours}h OT
                          </span>
                        )}
                      </td>

                      {/* Downtime */}
                      <td className="py-3.5 px-3 font-mono">
                        {log.downtimeMinutes > 0 ? (
                          <span className="font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                            {log.downtimeMinutes} min
                          </span>
                        ) : (
                          <span className="text-emerald-700 font-medium">0 min (0%)</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 border ${
                            log.status === 'Present'
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : log.status === 'Late'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : log.status === 'Early Departure'
                              ? 'bg-rose-100 text-rose-800 border-rose-300'
                              : 'bg-slate-100 text-slate-800 border-slate-200'
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>

                      {/* Location & Time Theft Alert */}
                      <td className="py-3.5 px-4 text-xs">
                        <div className="text-slate-800 font-medium flex items-center gap-1 truncate max-w-[200px]">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">{log.location}</span>
                        </div>
                        {hasTheftWarning && (
                          <div className="mt-1 flex items-center gap-1 text-[10px] text-rose-700 font-bold bg-rose-100 px-2 py-0.5 rounded border border-rose-200">
                            <ShieldAlert className="w-3 h-3 text-rose-600 shrink-0" />
                            <span>{log.timeTheftAlert?.reason}</span>
                          </div>
                        )}
                        {log.supervisorNote && !hasTheftWarning && (
                          <p className="text-[10px] text-slate-500 italic mt-0.5 line-clamp-1">
                            {log.supervisorNote}
                          </p>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      </>
      )}

      {/* Add Shift Modal */}
      {isShiftModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base font-display">
                Define New Work Schedule Shift
              </h3>
              <button
                type="button"
                onClick={() => setIsShiftModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!shiftName.trim()) return;
                const created: ShiftDefinition = {
                  id: `SHF-${Date.now().toString().slice(-4)}`,
                  name: shiftName.trim(),
                  code: shiftCode.trim() || 'CUST-SHF',
                  startTime: shiftStart,
                  endTime: shiftEnd,
                  breakDurationMinutes: 60,
                  workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  gracePeriodMinutes: 15,
                  department: shiftDept,
                  requiredHeadcount: Number(shiftHeadcount) || 10,
                  assignedCount: 0,
                  description: 'Custom shift schedule configured via Attendance & Schedule console.',
                  color: 'blue',
                };
                setShifts([created, ...shifts]);
                setIsShiftModalOpen(false);
                setShiftName('');
                setShiftCode('');
                setPunchFeedback(`New work shift "${created.name}" added to Schedule.`);
                setTimeout(() => setPunchFeedback(null), 4500);
              }}
              className="space-y-3 text-xs"
            >
              <div>
                <label className="block font-bold text-slate-700 mb-1">Shift Title *</label>
                <input
                  type="text"
                  required
                  value={shiftName}
                  onChange={(e) => setShiftName(e.target.value)}
                  placeholder="e.g. Afternoon Packaging Shift"
                  className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Code</label>
                  <input
                    type="text"
                    value={shiftCode}
                    onChange={(e) => setShiftCode(e.target.value)}
                    placeholder="PKG-B"
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Start</label>
                  <input
                    type="time"
                    value={shiftStart}
                    onChange={(e) => setShiftStart(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">End</label>
                  <input
                    type="time"
                    value={shiftEnd}
                    onChange={(e) => setShiftEnd(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Department</label>
                  <input
                    type="text"
                    value={shiftDept}
                    onChange={(e) => setShiftDept(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Target Headcount</label>
                  <input
                    type="number"
                    min={1}
                    value={shiftHeadcount}
                    onChange={(e) => setShiftHeadcount(Number(e.target.value))}
                    className="w-full p-2.5 border border-slate-200 rounded-xl bg-slate-50 font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsShiftModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-xl cursor-pointer"
                >
                  Save Work Shift
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manual Punch / Adjustment Modal */}
      {isAdjustmentModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-700" />
                <h3 className="font-bold text-slate-900 text-base font-display">
                  Record / Adjust Attendance Log
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAdjustmentModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveAdjustment} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select Employee *</label>
                <select
                  value={adjustEmpId}
                  onChange={(e) => setAdjustEmpId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-medium text-slate-800"
                >
                  {REGIONAL_STAFF_DATABASE.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.fullName} ({s.id}) · {s.department}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Working Date *</label>
                  <input
                    type="date"
                    required
                    value={adjustDate}
                    onChange={(e) => setAdjustDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Attendance Status *</label>
                  <select
                    value={adjustStatus}
                    onChange={(e) => setAdjustStatus(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-medium text-slate-800"
                  >
                    <option value="Present">Present</option>
                    <option value="Late">Late</option>
                    <option value="Early Departure">Early Departure</option>
                    <option value="Half Day">Half Day</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Official Travel">Official Travel</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">In Time (Login) *</label>
                  <input
                    type="text"
                    required
                    value={adjustCheckIn}
                    onChange={(e) => setAdjustCheckIn(e.target.value)}
                    placeholder="e.g. 08:30 AM"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Out Time (Departure) *</label>
                  <input
                    type="text"
                    required
                    value={adjustCheckOut}
                    onChange={(e) => setAdjustCheckOut(e.target.value)}
                    placeholder="e.g. 05:30 PM"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 font-mono text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Supervisor Reason / Adjustment Notes *
                </label>
                <textarea
                  rows={2}
                  required
                  value={adjustReason}
                  onChange={(e) => setAdjustReason(e.target.value)}
                  placeholder="Provide reason for manual record or adjustment (e.g. field inspection, turnstile sensor maintenance)..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-800"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAdjustmentModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors cursor-pointer"
                >
                  Save Attendance Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
