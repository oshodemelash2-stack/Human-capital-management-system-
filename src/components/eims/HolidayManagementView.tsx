import React, { useState, useMemo } from 'react';
import {
  Calendar as CalendarIcon,
  Plus,
  Trash2,
  Edit2,
  Sparkles,
  CalendarDays,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Building2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Filter,
  Download,
  Info,
  X,
  Tag,
  Star,
  Layers
} from 'lucide-react';
import { HolidayItem, HRManagerProfile, UserProfile } from '../../types';

interface HolidayManagementViewProps {
  isAdmin: boolean;
  currentUser: UserProfile;
  currentHRManager?: HRManagerProfile;
  holidays: HolidayItem[];
  onUpdateHolidays: (updater: React.SetStateAction<HolidayItem[]>) => void;
}

type ViewMode = 'year' | 'month' | 'week';

export const HolidayManagementView: React.FC<HolidayManagementViewProps> = ({
  isAdmin,
  currentUser,
  currentHRManager,
  holidays,
  onUpdateHolidays
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>('year');
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth()); // 0-11
  const [selectedWeekDate, setSelectedWeekDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Admin Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [editingHoliday, setEditingHoliday] = useState<HolidayItem | null>(null);

  // Form States for Add / Edit
  const [name, setName] = useState('');
  const [amharicName, setAmharicName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [ethiopianDate, setEthiopianDate] = useState('');
  const [type, setType] = useState<HolidayItem['type']>('National Public Holiday');
  const [isPaid, setIsPaid] = useState(true);
  const [isRecurring, setIsRecurring] = useState(true);
  const [description, setDescription] = useState('');
  const [affectedBranches, setAffectedBranches] = useState('All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)');
  const [colorTheme, setColorTheme] = useState('amber');

  // Filtered Holidays
  const filteredHolidays = useMemo(() => {
    return holidays.filter((h) => {
      // Year matching
      const hYear = new Date(h.date).getFullYear();
      if (hYear !== selectedYear) return false;

      // Type filter
      if (filterType !== 'ALL' && h.type !== filterType) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = h.name.toLowerCase().includes(q);
        const matchesAmharic = h.amharicName ? h.amharicName.toLowerCase().includes(q) : false;
        const matchesEthDate = h.ethiopianDate.toLowerCase().includes(q);
        const matchesDesc = h.description.toLowerCase().includes(q);
        if (!matchesName && !matchesAmharic && !matchesEthDate && !matchesDesc) return false;
      }

      return true;
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [holidays, selectedYear, filterType, searchQuery]);

  // Find Next Upcoming Holiday
  const nextHoliday = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const upcoming = holidays
      .filter((h) => h.date >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    return upcoming.length > 0 ? upcoming[0] : holidays[0];
  }, [holidays]);

  // Days Countdown Calculation
  const getDaysCountdown = (targetDate: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(targetDate);
    target.setHours(0, 0, 0, 0);
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today!';
    if (diffDays > 0) return `${diffDays} days away`;
    return `${Math.abs(diffDays)} days ago`;
  };

  // Open Modal for Add
  const handleOpenAddModal = () => {
    setName('');
    setAmharicName('');
    setDate('2026-09-11');
    setEthiopianDate('Meskerem 1, 2019 E.C.');
    setType('National Public Holiday');
    setIsPaid(true);
    setIsRecurring(true);
    setDescription('');
    setAffectedBranches('All Branches (Addis Ababa, Hawassa, Bahir Dar, Dire Dawa)');
    setColorTheme('amber');
    setEditingHoliday(null);
    setIsAddModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEditModal = (item: HolidayItem) => {
    setName(item.name);
    setAmharicName(item.amharicName || '');
    setDate(item.date);
    setEthiopianDate(item.ethiopianDate);
    setType(item.type);
    setIsPaid(item.isPaid);
    setIsRecurring(item.isRecurring);
    setDescription(item.description);
    setAffectedBranches(item.affectedBranches);
    setColorTheme(item.colorTheme || 'amber');
    setEditingHoliday(item);
    setIsAddModalOpen(true);
  };

  // Save Holiday
  const handleSaveHoliday = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !date.trim()) return;

    const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });

    if (editingHoliday) {
      // Update existing
      onUpdateHolidays((prev) =>
        prev.map((h) =>
          h.id === editingHoliday.id
            ? {
                ...h,
                name: name.trim(),
                amharicName: amharicName.trim() || undefined,
                date,
                ethiopianDate: ethiopianDate.trim() || 'Official Ethiopian Calendar',
                dayOfWeek: dayName,
                type,
                isPaid,
                isRecurring,
                description: description.trim(),
                affectedBranches,
                colorTheme
              }
            : h
        )
      );
    } else {
      // Create new
      const newHoliday: HolidayItem = {
        id: `ETH-HOL-${Date.now()}`,
        name: name.trim(),
        amharicName: amharicName.trim() || undefined,
        date,
        ethiopianDate: ethiopianDate.trim() || 'Official Ethiopian Calendar',
        dayOfWeek: dayName,
        type,
        isPaid,
        isRecurring,
        description: description.trim(),
        affectedBranches,
        colorTheme
      };
      onUpdateHolidays((prev) => [...prev, newHoliday]);
    }

    setIsAddModalOpen(false);
    setEditingHoliday(null);
  };

  // Delete Holiday
  const handleDeleteHoliday = (id: string) => {
    if (confirm('Are you sure you want to remove this holiday from the official corporate calendar?')) {
      onUpdateHolidays((prev) => prev.filter((h) => h.id !== id));
    }
  };

  // Month Names
  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Helper for Month View Grid
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay(); // 0 is Sunday
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Header */}
      <div className="bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-amber-500/10 to-transparent pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                Official Business Time-Off Calendar
              </span>
              <span className="text-xs font-semibold text-slate-300">
                {isAdmin ? '• Admin Management Control' : '• Employee Self-Service View'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Ethiopian Holiday & Business Time-Off Management
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Define, publish, and view statutory business off days across all group entities with direct synchronization between the Gregorian and Ethiopian Geez Calendars (2018 / 2019 E.C.).
            </p>
          </div>

          {/* Admin vs Employee Mode Indicator */}
          <div className="shrink-0 flex items-center gap-3">
            {isAdmin ? (
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-black transition shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add & Define Holiday
              </button>
            ) : (
              <div className="px-4 py-2.5 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/10 text-xs font-medium text-slate-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Employee Read-Only View</span>
              </div>
            )}
          </div>
        </div>

        {/* Next Upcoming Holiday Highlight Card */}
        {nextHoliday && (
          <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400">
                <Star className="w-5 h-5 fill-amber-400/40" />
              </div>
              <div>
                <span className="text-[11px] font-semibold text-amber-300 uppercase tracking-wide block">
                  Next Scheduled Holiday • {getDaysCountdown(nextHoliday.date)}
                </span>
                <span className="text-sm font-bold text-white">
                  {nextHoliday.name} {nextHoliday.amharicName && `(${nextHoliday.amharicName.split(' ')[0]})`}
                </span>
                <span className="text-xs text-slate-300 block sm:inline sm:ml-2">
                  [{nextHoliday.ethiopianDate} | {nextHoliday.date}]
                </span>
              </div>
            </div>

            <div className="text-xs text-slate-300 bg-white/5 border border-white/10 rounded-xl px-3 py-1.5 self-start sm:self-auto">
              <span>Status: </span>
              <span className="text-emerald-400 font-bold">100% Paid Corporate Time-Off</span>
            </div>
          </div>
        )}
      </div>

      {/* Control Bar: View Switcher (Year / Month / Week) + Year Selector + Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* View Mode Toggle: Year, Month, Week */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl w-full md:w-auto">
          <button
            type="button"
            onClick={() => setViewMode('year')}
            className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              viewMode === 'year'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            Year View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('month')}
            className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              viewMode === 'month'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            Month View
          </button>
          <button
            type="button"
            onClick={() => setViewMode('week')}
            className={`flex-1 md:flex-none px-4 py-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 ${
              viewMode === 'week'
                ? 'bg-white text-indigo-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Week View
          </button>
        </div>

        {/* Year & Filter Controls */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-between md:justify-end">
          {/* Year Switcher */}
          <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl px-2 py-1">
            <button
              type="button"
              onClick={() => setSelectedYear((prev) => prev - 1)}
              className="p-1 hover:bg-slate-200 rounded text-slate-600"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-slate-800 px-2 font-mono">
              {selectedYear}
            </span>
            <button
              type="button"
              onClick={() => setSelectedYear((prev) => prev + 1)}
              className="p-1 hover:bg-slate-200 rounded text-slate-600"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Category Filter */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="ALL">All Holiday Categories</option>
            <option value="National Public Holiday">National Public Holidays</option>
            <option value="Orthodox Christian">Orthodox Christian Holidays</option>
            <option value="Islamic">Islamic Holidays</option>
            <option value="Company Holiday">Company Corporate Holidays</option>
          </select>

          {/* Search Input */}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search holiday name or Ethiopian date..."
            className="px-3 py-1.5 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-56"
          />
        </div>
      </div>

      {/* ======================================================== */}
      {/* 1. YEAR VIEW                                             */}
      {/* ======================================================== */}
      {viewMode === 'year' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Showing <strong>{filteredHolidays.length}</strong> official business holidays for the year{' '}
              <strong>{selectedYear}</strong>
            </span>
            <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              Ethiopian Labour Proclamation Compliant
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredHolidays.map((holiday) => {
              const countdown = getDaysCountdown(holiday.date);
              const isPast = countdown.includes('ago');
              return (
                <div
                  key={holiday.id}
                  className={`rounded-2xl border p-5 transition bg-white shadow-xs hover:shadow-md flex flex-col justify-between ${
                    isPast
                      ? 'border-slate-200 opacity-80'
                      : 'border-indigo-100 ring-1 ring-indigo-50/50'
                  }`}
                >
                  <div>
                    {/* Top Row: Type & Dates */}
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                            holiday.type === 'National Public Holiday'
                              ? 'bg-rose-100 text-rose-800 border border-rose-200'
                              : holiday.type === 'Orthodox Christian'
                              ? 'bg-amber-100 text-amber-900 border border-amber-200'
                              : holiday.type === 'Islamic'
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                              : 'bg-indigo-100 text-indigo-900 border border-indigo-200'
                          }`}
                        >
                          {holiday.type}
                        </span>
                        {holiday.isPaid && (
                          <span className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                            Paid Off
                          </span>
                        )}
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          countdown === 'Today!'
                            ? 'bg-rose-500 text-white animate-pulse'
                            : isPast
                            ? 'bg-slate-100 text-slate-500'
                            : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                        }`}
                      >
                        {countdown}
                      </span>
                    </div>

                    {/* Holiday Title & Amharic Title */}
                    <h3 className="text-base font-bold text-slate-900 tracking-tight">
                      {holiday.name}
                    </h3>
                    {holiday.amharicName && (
                      <p className="text-xs font-semibold text-indigo-900/80 mt-0.5">
                        {holiday.amharicName}
                      </p>
                    )}

                    {/* Dual Date Box (Gregorian + Ethiopian Geez) */}
                    <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                          Ethiopian Geez Date
                        </span>
                        <span className="font-bold text-slate-800 text-sm">
                          {holiday.ethiopianDate}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                          Gregorian Date
                        </span>
                        <span className="font-semibold text-slate-700">
                          {holiday.date} ({holiday.dayOfWeek})
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                      {holiday.description}
                    </p>

                    {/* Affected Branches */}
                    <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{holiday.affectedBranches}</span>
                    </div>
                  </div>

                  {/* Admin Actions Footer (Only if isAdmin) */}
                  {isAdmin && (
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenEditModal(holiday)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition cursor-pointer"
                      >
                        <Edit2 className="w-3 h-3 text-slate-500" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteHoliday(holiday.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3 text-rose-500" />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. MONTH VIEW                                            */}
      {/* ======================================================== */}
      {viewMode === 'month' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-6">
          {/* Month Switcher Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {MONTH_NAMES[selectedMonth]} {selectedYear}
              </h2>
              <p className="text-xs text-slate-500">
                Monthly business schedule and statutory holiday allocations.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (selectedMonth === 0) {
                    setSelectedMonth(11);
                    setSelectedYear((y) => y - 1);
                  } else {
                    setSelectedMonth((m) => m - 1);
                  }
                }}
                className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-700"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (selectedMonth === 11) {
                    setSelectedMonth(0);
                    setSelectedYear((y) => y + 1);
                  } else {
                    setSelectedMonth((m) => m + 1);
                  }
                }}
                className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-700"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Month Calendar Grid */}
          <div>
            <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">
              <div>Sun</div>
              <div>Mon</div>
              <div>Tue</div>
              <div>Wed</div>
              <div>Thu</div>
              <div>Fri</div>
              <div>Sat</div>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {/* Empty leading days */}
              {Array.from({ length: getFirstDayOfMonth(selectedYear, selectedMonth) }).map((_, i) => (
                <div key={`empty-${i}`} className="h-28 rounded-2xl bg-slate-50/50 border border-slate-100/60" />
              ))}

              {/* Days in Month */}
              {Array.from({ length: getDaysInMonth(selectedYear, selectedMonth) }).map((_, i) => {
                const dayNum = i + 1;
                const dateStr = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                const holidaysOnDay = holidays.filter((h) => h.date === dateStr);
                const isToday = dateStr === new Date().toISOString().split('T')[0];

                return (
                  <div
                    key={`day-${dayNum}`}
                    className={`h-28 rounded-2xl p-2 border flex flex-col justify-between transition ${
                      holidaysOnDay.length > 0
                        ? 'bg-amber-50/50 border-amber-300 ring-2 ring-amber-400/20 shadow-xs'
                        : isToday
                        ? 'bg-indigo-50/40 border-indigo-300'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center ${
                          isToday
                            ? 'bg-indigo-600 text-white'
                            : holidaysOnDay.length > 0
                            ? 'bg-amber-500 text-slate-950'
                            : 'text-slate-700'
                        }`}
                      >
                        {dayNum}
                      </span>
                      {holidaysOnDay.length > 0 && (
                        <span className="text-[9px] font-bold text-amber-800 bg-amber-200/70 px-1.5 py-0.5 rounded">
                          Holiday
                        </span>
                      )}
                    </div>

                    <div className="overflow-y-auto space-y-1">
                      {holidaysOnDay.map((h) => (
                        <div
                          key={h.id}
                          className="p-1 rounded bg-amber-100 border border-amber-200 text-[10px] font-semibold text-amber-900 leading-tight truncate"
                          title={`${h.name} - ${h.ethiopianDate}`}
                        >
                          {h.name}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 3. WEEK VIEW                                             */}
      {/* ======================================================== */}
      {viewMode === 'week' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Weekly Operating & Holiday Schedule
              </h2>
              <p className="text-xs text-slate-500">
                Detailed 7-day view of organizational shifts, operational hours, and active holiday clearances.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs font-semibold text-slate-600">Select Date:</label>
              <input
                type="date"
                value={selectedWeekDate}
                onChange={(e) => setSelectedWeekDate(e.target.value)}
                className="px-3 py-1.5 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* 7-Day Week Columns */}
          <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
            {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((dayName, idx) => {
              // Calculate date for the day in the current week
              const curr = new Date(selectedWeekDate);
              const firstDay = curr.getDate() - curr.getDay() + idx;
              const dayDate = new Date(curr.setDate(firstDay));
              const dateString = dayDate.toISOString().split('T')[0];
              const holidaysOnDay = holidays.filter((h) => h.date === dateString);
              const isWeekend = idx === 0 || idx === 6;

              return (
                <div
                  key={dayName}
                  className={`rounded-2xl border p-4 space-y-3 flex flex-col justify-between ${
                    holidaysOnDay.length > 0
                      ? 'bg-amber-50/70 border-amber-300 ring-2 ring-amber-400/20'
                      : isWeekend
                      ? 'bg-slate-50/80 border-slate-200'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                      <span className="text-xs font-bold text-slate-900">{dayName}</span>
                      <span className="text-[11px] font-mono text-slate-500">{dateString}</span>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider block text-slate-400">
                        Work Status
                      </span>
                      {holidaysOnDay.length > 0 ? (
                        <div className="p-2 rounded-xl bg-amber-100 border border-amber-200 text-amber-900 text-xs">
                          <span className="font-bold block">Statutory Holiday</span>
                          <span className="text-[11px] block mt-0.5">{holidaysOnDay[0].name}</span>
                          <span className="text-[10px] text-amber-800 block mt-0.5">
                            {holidaysOnDay[0].ethiopianDate}
                          </span>
                        </div>
                      ) : isWeekend ? (
                        <div className="p-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">
                          {idx === 0 ? 'Sunday (Closed)' : 'Saturday (Alternate Half Day)'}
                        </div>
                      ) : (
                        <div className="p-2 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold">
                          Regular Business Day (08:30 - 17:30)
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 text-[10px] text-slate-400 border-t border-slate-100">
                    {holidaysOnDay.length > 0
                      ? 'Closed • Paid Leave'
                      : isWeekend
                      ? 'Weekend Schedule'
                      : 'Active Biometrics'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* ADMIN ADD / EDIT HOLIDAY MODAL (Only when authorized)    */}
      {/* ======================================================== */}
      {isAddModalOpen && isAdmin && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/80 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-600">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    {editingHoliday ? 'Edit Organization Holiday' : 'Define New Business Holiday'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Authorized company HR & executive management time-off configuration.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveHoliday} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Holiday Official Title (English) *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Enkutatash / Ethiopian New Year"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Amharic Title / Geez Reference
                </label>
                <input
                  type="text"
                  value={amharicName}
                  onChange={(e) => setAmharicName(e.target.value)}
                  placeholder="e.g. እንቁጣጣሽ (የኢትዮጵያ አዲስ ዓመት)"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Gregorian Date *
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Ethiopian Calendar Date (E.C.) *
                  </label>
                  <input
                    type="text"
                    value={ethiopianDate}
                    onChange={(e) => setEthiopianDate(e.target.value)}
                    placeholder="e.g. Meskerem 1, 2019 E.C."
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none font-medium"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Holiday Classification
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  >
                    <option value="National Public Holiday">National Public Holiday</option>
                    <option value="Orthodox Christian">Orthodox Christian Holiday</option>
                    <option value="Islamic">Islamic Holiday</option>
                    <option value="Company Holiday">Company Corporate Holiday</option>
                    <option value="Regional Holiday">Regional Holiday</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Affected Entity Branches
                  </label>
                  <input
                    type="text"
                    value={affectedBranches}
                    onChange={(e) => setAffectedBranches(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Description & Statutory Business Directives
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                  placeholder="Official company directives, shifts affected, and reopening guidelines..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPaid}
                    onChange={(e) => setIsPaid(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-semibold text-slate-700">Paid Time-Off (100% Base Salary)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isRecurring}
                    onChange={(e) => setIsRecurring(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="font-semibold text-slate-700">Recurring Annually</span>
                </label>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-slate-700 hover:bg-slate-50 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold shadow-md shadow-indigo-600/20"
                >
                  {editingHoliday ? 'Update Holiday' : 'Publish Holiday'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
