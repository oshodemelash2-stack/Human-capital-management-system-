import React, { useState, useMemo } from 'react';
import {
  UserProfile,
  NotificationAlert,
  NotificationCategory,
  JobTask,
  LeaveRequest
} from '../../types';
import {
  Bell,
  Clock,
  CalendarCheck,
  CalendarDays,
  Megaphone,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Filter,
  Search,
  CheckCheck,
  Trash2,
  ExternalLink,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  X,
  Volume2,
  VolumeX,
  PlusCircle,
  RotateCcw,
  Building2,
  UserCheck
} from 'lucide-react';

interface NotificationCenterProps {
  currentUser: UserProfile;
  notifications: NotificationAlert[];
  onUpdateNotifications: (alerts: NotificationAlert[]) => void;
  onNavigateToTab: (tabId: string) => void;
  mode?: 'full' | 'popover';
  onClose?: () => void;
  tasks?: JobTask[];
  onUpdateTasks?: (tasks: JobTask[]) => void;
  leaveRequests?: LeaveRequest[];
  onUpdateLeaveRequests?: (leaves: LeaveRequest[]) => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  currentUser,
  notifications,
  onUpdateNotifications,
  onNavigateToTab,
  mode = 'full',
  onClose,
  tasks,
  onUpdateTasks,
  leaveRequests,
  onUpdateLeaveRequests,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | NotificationCategory | 'UNREAD' | 'URGENT'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [simulationNotice, setSimulationNotice] = useState<string | null>(null);

  // Filter alerts for the CURRENT USER:
  // 1. Alerts specifically targeted to this user ID
  // 2. Alerts targeted to this user's role (e.g. MANAGER, HR_ADMIN)
  // 3. Alerts with no target (group-wide announcements)
  const userFilteredAlerts = useMemo(() => {
    return notifications.filter((alert) => {
      // If alert is targeted to a specific user, match ID
      if (alert.targetUserId && alert.targetUserId !== currentUser.id) {
        return false;
      }
      // If alert is targeted to specific roles, match user role
      if (alert.targetRole && alert.targetRole.length > 0) {
        if (!alert.targetRole.includes(currentUser.role)) {
          return false;
        }
      }
      return true;
    });
  }, [notifications, currentUser]);

  // Apply Category and Search Filters
  const displayedAlerts = useMemo(() => {
    return userFilteredAlerts.filter((alert) => {
      if (selectedCategory === 'UNREAD') {
        if (alert.read) return false;
      } else if (selectedCategory === 'URGENT') {
        if (alert.urgency !== 'CRITICAL' && alert.urgency !== 'URGENT') return false;
      } else if (selectedCategory !== 'ALL') {
        if (alert.category !== selectedCategory) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = alert.title.toLowerCase().includes(q);
        const matchMsg = alert.message.toLowerCase().includes(q);
        const matchRef = alert.referenceId?.toLowerCase().includes(q);
        const matchCategory = alert.category.toLowerCase().includes(q);
        return matchTitle || matchMsg || matchRef || matchCategory;
      }

      return true;
    });
  }, [userFilteredAlerts, selectedCategory, searchQuery]);

  // Stats calculation
  const totalAlerts = userFilteredAlerts.length;
  const unreadCount = userFilteredAlerts.filter((a) => !a.read).length;
  const taskDeadlinesCount = userFilteredAlerts.filter((a) => a.category === 'TASK_DEADLINE').length;
  const leaveUpdatesCount = userFilteredAlerts.filter((a) => a.category === 'LEAVE_APPROVAL').length;
  const announcementsCount = userFilteredAlerts.filter((a) => a.category === 'ANNOUNCEMENT').length;
  const urgentCount = userFilteredAlerts.filter((a) => a.urgency === 'CRITICAL' || a.urgency === 'URGENT').length;

  const handleToggleRead = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    onUpdateNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    onUpdateNotifications(
      notifications.map((n) => {
        // Mark as read only if it matches current user
        const isForUser =
          (!n.targetUserId || n.targetUserId === currentUser.id) &&
          (!n.targetRole || n.targetRole.includes(currentUser.role));
        return isForUser ? { ...n, read: true } : n;
      })
    );
  };

  const handleClearRead = () => {
    onUpdateNotifications(
      notifications.filter((n) => {
        const isForUser =
          (!n.targetUserId || n.targetUserId === currentUser.id) &&
          (!n.targetRole || n.targetRole.includes(currentUser.role));
        if (isForUser && n.read) return false;
        return true;
      })
    );
  };

  const handleDismiss = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    onUpdateNotifications(notifications.filter((n) => n.id !== id));
  };

  const handleActionClick = (alert: NotificationAlert) => {
    // Mark as read when navigating
    if (!alert.read) {
      onUpdateNotifications(
        notifications.map((n) => (n.id === alert.id ? { ...n, read: true } : n))
      );
    }

    if (alert.linkTab) {
      onNavigateToTab(alert.linkTab);
      if (onClose) onClose();
    }
  };

  // Quick Resolve Task from Notification
  const handleCompleteTask = (taskId: string, alertId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tasks && onUpdateTasks) {
      onUpdateTasks(
        tasks.map((t) => (t.id === taskId ? { ...t, status: 'Completed' } : t))
      );
    }
    // Update alert
    onUpdateNotifications(
      notifications.map((n) =>
        n.id === alertId
          ? {
              ...n,
              read: true,
              urgency: 'INFO',
              title: `Task Resolved: ${n.title.replace('Imminent Task Deadline: ', '').replace('Upcoming Milestone: ', '')}`,
              message: `Marked as completed by ${currentUser.fullName}. Milestone logged in EIMS schedule.`,
            }
          : n
      )
    );
    showNotice(`Task ${taskId} marked as completed! Deadline alert resolved.`);
  };

  // Manager/HR Quick Approve Leave from Notification
  const handleApproveLeave = (leaveId: string, alertId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (leaveRequests && onUpdateLeaveRequests) {
      onUpdateLeaveRequests(
        leaveRequests.map((l) => {
          if (l.id === leaveId) {
            if (currentUser.role === 'MANAGER') {
              return {
                ...l,
                status: 'Pending HR',
                managerDecision: {
                  approved: true,
                  date: new Date().toISOString().split('T')[0],
                  approver: currentUser.fullName,
                  comment: 'Endorsed by department manager via Notification Center.',
                },
              };
            } else if (currentUser.role === 'HR_ADMIN' || currentUser.role === 'CEO') {
              return {
                ...l,
                status: 'Approved',
                hrDecision: {
                  approved: true,
                  date: new Date().toISOString().split('T')[0],
                  approver: currentUser.fullName,
                  comment: 'Corporate HR final clearance endorsed via Notification Center.',
                },
              };
            }
          }
          return l;
        })
      );
    }

    onUpdateNotifications(
      notifications.map((n) =>
        n.id === alertId
          ? {
              ...n,
              read: true,
              urgency: 'INFO',
              title: `Leave Endorsed: ${leaveId}`,
              message: `Approved by ${currentUser.fullName} (${currentUser.position}). System updated in real time.`,
            }
          : n
      )
    );
    showNotice(`Leave request ${leaveId} approved successfully!`);
  };

  const showNotice = (msg: string) => {
    setSimulationNotice(msg);
    setTimeout(() => setSimulationNotice(null), 4000);
  };

  // Live Alert Simulation Helpers
  const handleSimulateDeadline = () => {
    const newAlert: NotificationAlert = {
      id: `NOTIF-SIM-TSK-${Date.now()}`,
      category: 'TASK_DEADLINE',
      title: '🚨 Urgent Deadline: Hawassa ERP Link Maintenance',
      message: `Task TSK-${Math.floor(100 + Math.random() * 900)} requires priority synchronization before 6:00 PM today!`,
      timestamp: 'Just now',
      read: false,
      urgency: 'CRITICAL',
      targetUserId: currentUser.id,
      linkTab: 'tasks',
      actionLabel: 'Open Tasks Desk',
      meta: {
        deadlineDate: new Date().toISOString().split('T')[0],
        hoursRemaining: 2,
        taskPriority: 'High',
        department: currentUser.department,
      },
    };
    onUpdateNotifications([newAlert, ...notifications]);
    showNotice('Simulated new imminent task deadline alert!');
  };

  const handleSimulateLeaveUpdate = () => {
    const newAlert: NotificationAlert = {
      id: `NOTIF-SIM-LEV-${Date.now()}`,
      category: 'LEAVE_APPROVAL',
      title: '✅ Leave Endorsement: Annual Leave Request Approved',
      message: `Your requested leave dates were officially signed off by ${
        currentUser.role === 'EMPLOYEE' ? 'Department Manager Selamawit Tadesse' : 'Executive Board'
      }. HR travel pass ready.`,
      timestamp: 'Just now',
      read: false,
      urgency: 'STANDARD',
      targetUserId: currentUser.id,
      linkTab: 'leave',
      actionLabel: 'View Leave Clearance',
      meta: {
        leaveType: 'Annual leave',
        leaveStatus: 'Approved',
        approver: 'Selamawit Tadesse & Dawit Bekele',
      },
    };
    onUpdateNotifications([newAlert, ...notifications]);
    showNotice('Simulated leave approval status update notification!');
  };

  const handleSimulateAnnouncement = () => {
    const newAlert: NotificationAlert = {
      id: `NOTIF-SIM-ANN-${Date.now()}`,
      category: 'ANNOUNCEMENT',
      title: '📢 Executive Board Circular: Q4 Growth Strategy & Dividend',
      message: 'Ato Getasew Ayalew announced expanded export routes through Berbera & Djibouti corridors and staff performance bonuses.',
      timestamp: 'Just now',
      read: false,
      urgency: 'URGENT',
      linkTab: 'rules',
      actionLabel: 'Read Memorandum',
      meta: {
        announcementCategory: 'Policy',
      },
    };
    onUpdateNotifications([newAlert, ...notifications]);
    showNotice('Simulated company-wide executive circular alert!');
  };

  const getUrgencyBadge = (urgency: NotificationAlert['urgency']) => {
    switch (urgency) {
      case 'CRITICAL':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
            Critical / Due Today
          </span>
        );
      case 'URGENT':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <AlertTriangle className="w-2.5 h-2.5 text-amber-600" />
            Urgent Action
          </span>
        );
      case 'STANDARD':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-100 text-blue-800 border border-blue-200">
            Standard Notice
          </span>
        );
      case 'INFO':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
            Informational
          </span>
        );
    }
  };

  const getCategoryIcon = (category: NotificationCategory) => {
    switch (category) {
      case 'TASK_DEADLINE':
        return <CalendarCheck className="w-4 h-4 text-amber-600" />;
      case 'LEAVE_APPROVAL':
        return <CalendarDays className="w-4 h-4 text-emerald-600" />;
      case 'ANNOUNCEMENT':
        return <Megaphone className="w-4 h-4 text-blue-600" />;
      case 'REPORT_REMINDER':
      default:
        return <Clock className="w-4 h-4 text-purple-600" />;
    }
  };

  // Popover Drawer Mode (for Header dropdown)
  if (mode === 'popover') {
    return (
      <div className="w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col max-h-[85vh] overflow-hidden text-xs animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-3.5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-600/30 rounded-lg text-amber-400">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-slate-100 flex items-center gap-2">
                <span>Notification Center</span>
                {unreadCount > 0 && (
                  <span className="bg-red-500 text-white font-mono font-bold text-[10px] px-1.5 py-0.2 rounded-full">
                    {unreadCount} unread
                  </span>
                )}
              </div>
              <div className="text-[10px] text-slate-400">
                Alerts for <span className="text-amber-300 font-medium">{currentUser.fullName}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onNavigateToTab('notifications')}
              className="text-[11px] text-blue-300 hover:text-white hover:underline cursor-pointer px-2 py-1"
              title="Open Full Screen Notification Center"
            >
              Full Center
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Filter Tabs */}
        <div className="flex items-center border-b border-slate-100 bg-slate-50/80 px-2 py-1.5 gap-1 overflow-x-auto text-[11px]">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-2 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            All ({totalAlerts})
          </button>
          <button
            onClick={() => setSelectedCategory('TASK_DEADLINE')}
            className={`px-2 py-1 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1 ${
              selectedCategory === 'TASK_DEADLINE'
                ? 'bg-amber-600 text-white font-semibold'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>⏰ Tasks</span>
            {taskDeadlinesCount > 0 && <span>({taskDeadlinesCount})</span>}
          </button>
          <button
            onClick={() => setSelectedCategory('LEAVE_APPROVAL')}
            className={`px-2 py-1 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1 ${
              selectedCategory === 'LEAVE_APPROVAL'
                ? 'bg-emerald-600 text-white font-semibold'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>📋 Leave</span>
            {leaveUpdatesCount > 0 && <span>({leaveUpdatesCount})</span>}
          </button>
          <button
            onClick={() => setSelectedCategory('ANNOUNCEMENT')}
            className={`px-2 py-1 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1 ${
              selectedCategory === 'ANNOUNCEMENT'
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>📢 Notices</span>
          </button>
        </div>

        {/* List of alerts */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 max-h-96">
          {displayedAlerts.length === 0 ? (
            <div className="p-8 text-center text-slate-400 space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto opacity-70" />
              <p className="text-xs font-semibold text-slate-600">All caught up!</p>
              <p className="text-[11px] text-slate-400">No active alerts for this category.</p>
            </div>
          ) : (
            displayedAlerts.map((alert) => (
              <div
                key={alert.id}
                onClick={() => handleActionClick(alert)}
                className={`p-3 transition-colors cursor-pointer relative group ${
                  alert.read ? 'bg-white hover:bg-slate-50' : 'bg-blue-50/50 hover:bg-blue-50'
                }`}
              >
                {!alert.read && (
                  <span className="absolute left-1.5 top-3.5 w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                )}

                <div className="pl-2 space-y-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-500">
                      {getCategoryIcon(alert.category)}
                      <span className="uppercase tracking-wider font-mono">
                        {alert.category.replace('_', ' ')}
                      </span>
                    </div>
                    {getUrgencyBadge(alert.urgency)}
                  </div>

                  <h4 className="font-semibold text-slate-900 text-xs leading-snug">
                    {alert.title}
                  </h4>

                  <p className="text-slate-600 text-[11px] leading-relaxed line-clamp-2">
                    {alert.message}
                  </p>

                  <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                    <span className="font-mono">{alert.timestamp}</span>
                    <span className="text-blue-700 font-semibold group-hover:underline flex items-center gap-1">
                      <span>{alert.actionLabel || 'View details'}</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px]">
          <button
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
            className="text-slate-600 hover:text-slate-900 disabled:opacity-40 flex items-center gap-1 cursor-pointer"
          >
            <CheckCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Mark all read</span>
          </button>

          <button
            onClick={() => {
              onNavigateToTab('notifications');
              if (onClose) onClose();
            }}
            className="font-semibold text-blue-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer"
          >
            <span>Open Full Center</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  // Full-Screen / Dedicated View Mode
  return (
    <div className="space-y-6">
      {/* Simulation Feedback Toast */}
      {simulationNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-amber-500/50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom duration-200">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" />
          <span className="text-xs font-semibold">{simulationNotice}</span>
          <button
            onClick={() => setSimulationNotice(null)}
            className="text-slate-400 hover:text-white ml-2 text-xs"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-800 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-700/50 text-blue-200 text-xs font-semibold">
              <Bell className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>Getasew Investment Group · Operations & Alert Dispatch</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Notification & Alert Center
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl">
              Real-time monitoring of pending task deadlines, official leave approval updates, and company announcements personalized for{' '}
              <strong className="text-amber-400">{currentUser.fullName}</strong> ({currentUser.position}).
            </p>
          </div>

          {/* Quick User Context Card */}
          <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/15">
            <div className="text-center">
              <span className="text-xs text-slate-300 block">Unread Alerts</span>
              <span className="text-2xl font-extrabold font-display text-amber-400 font-mono-tabular">
                {unreadCount}
              </span>
              <span className="text-[10px] text-blue-200 block">Total: {totalAlerts}</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="text-center">
              <span className="text-xs text-slate-300 block">Priority Level</span>
              <span className="text-sm font-bold text-red-300 block mt-1">
                {urgentCount > 0 ? `${urgentCount} Urgent` : 'Normal'}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">{currentUser.id}</span>
            </div>
          </div>
        </div>

        {/* Live Simulation Toolbar for User Testing */}
        <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300 font-mono">
              ⚡ TEST DISPATCH WORKFLOW:
            </span>
            <button
              onClick={handleSimulateDeadline}
              className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Add a sample 2-hour task deadline alert"
            >
              <CalendarCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Simulate Task Deadline</span>
            </button>
            <button
              onClick={handleSimulateLeaveUpdate}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Add a sample leave approval update"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Simulate Leave Approval</span>
            </button>
            <button
              onClick={handleSimulateAnnouncement}
              className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 border border-blue-500/40 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Broadcast a sample group circular"
            >
              <Megaphone className="w-3.5 h-3.5 text-blue-400" />
              <span>Simulate Announcement</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 text-xs flex items-center gap-1.5 cursor-pointer"
              title={soundEnabled ? 'Mute Alert Sound Chimes' : 'Unmute Alert Chimes'}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden sm:inline text-[11px]">Audio Alerts On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                  <span className="hidden sm:inline text-[11px]">Audio Alerts Off</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 4 Metric Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Card 1: Task Deadlines */}
        <div
          onClick={() => setSelectedCategory('TASK_DEADLINE')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
            selectedCategory === 'TASK_DEADLINE'
              ? 'bg-amber-50/80 border-amber-400 shadow-sm ring-2 ring-amber-400/20'
              : 'bg-white border-slate-200 hover:border-amber-400 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Pending Task Deadlines</span>
            <div className="p-2 bg-amber-100 rounded-xl text-amber-700">
              <CalendarCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono-tabular">
            {taskDeadlinesCount} Alerts
          </div>
          <div className="text-[11px] text-amber-700 font-medium flex items-center gap-1">
            <span>Filter Task Alerts</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {/* Card 2: Leave Approvals */}
        <div
          onClick={() => setSelectedCategory('LEAVE_APPROVAL')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
            selectedCategory === 'LEAVE_APPROVAL'
              ? 'bg-emerald-50/80 border-emerald-400 shadow-sm ring-2 ring-emerald-400/20'
              : 'bg-white border-slate-200 hover:border-emerald-400 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Leave Approval Updates</span>
            <div className="p-2 bg-emerald-100 rounded-xl text-emerald-700">
              <CalendarDays className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono-tabular">
            {leaveUpdatesCount} Updates
          </div>
          <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
            <span>Filter Leave Statuses</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {/* Card 3: Company Announcements */}
        <div
          onClick={() => setSelectedCategory('ANNOUNCEMENT')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
            selectedCategory === 'ANNOUNCEMENT'
              ? 'bg-blue-50/80 border-blue-400 shadow-sm ring-2 ring-blue-400/20'
              : 'bg-white border-slate-200 hover:border-blue-400 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Company Announcements</span>
            <div className="p-2 bg-blue-100 rounded-xl text-blue-700">
              <Megaphone className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono-tabular">
            {announcementsCount} Directives
          </div>
          <div className="text-[11px] text-blue-700 font-medium flex items-center gap-1">
            <span>Filter Announcements</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {/* Card 4: Urgent & Critical */}
        <div
          onClick={() => setSelectedCategory('URGENT')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
            selectedCategory === 'URGENT'
              ? 'bg-red-50/80 border-red-400 shadow-sm ring-2 ring-red-400/20'
              : 'bg-white border-slate-200 hover:border-red-400 shadow-2xs'
          }`}
        >
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium">Immediate Actions</span>
            <div className="p-2 bg-red-100 rounded-xl text-red-700">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold font-display text-red-600 font-mono-tabular">
            {urgentCount} Imminent
          </div>
          <div className="text-[11px] text-red-700 font-medium flex items-center gap-1">
            <span>Filter Urgent Only</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </div>

      {/* Control Bar: Filters, Search, and Batch Operations */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs pb-1 md:pb-0">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer shrink-0 ${
              selectedCategory === 'ALL'
                ? 'bg-slate-900 text-white font-semibold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            All Alerts ({totalAlerts})
          </button>
          <button
            onClick={() => setSelectedCategory('TASK_DEADLINE')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 ${
              selectedCategory === 'TASK_DEADLINE'
                ? 'bg-amber-600 text-white font-semibold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Task Deadlines ({taskDeadlinesCount})</span>
          </button>
          <button
            onClick={() => setSelectedCategory('LEAVE_APPROVAL')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 ${
              selectedCategory === 'LEAVE_APPROVAL'
                ? 'bg-emerald-600 text-white font-semibold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span>Leave Approvals ({leaveUpdatesCount})</span>
          </button>
          <button
            onClick={() => setSelectedCategory('ANNOUNCEMENT')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 ${
              selectedCategory === 'ANNOUNCEMENT'
                ? 'bg-blue-600 text-white font-semibold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Megaphone className="w-3.5 h-3.5" />
            <span>Announcements ({announcementsCount})</span>
          </button>
          <button
            onClick={() => setSelectedCategory('UNREAD')}
            className={`px-3 py-1.5 rounded-xl font-medium transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 ${
              selectedCategory === 'UNREAD'
                ? 'bg-purple-600 text-white font-semibold'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span>Unread Only ({unreadCount})</span>
          </button>
        </div>

        {/* Search & Actions */}
        <div className="flex items-center gap-2.5">
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search alert title, task, notice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 hover:bg-slate-100 focus:bg-white text-slate-900 placeholder-slate-400 text-xs rounded-xl pl-8 pr-3 py-2 border border-slate-200 focus:outline-blue-600 transition-all"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>

          <button
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
            className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40 shrink-0"
            title="Mark all notifications as read"
          >
            <CheckCheck className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline">Mark All Read</span>
          </button>

          <button
            onClick={handleClearRead}
            className="p-2 rounded-xl bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-700 text-xs transition-colors cursor-pointer shrink-0"
            title="Clear all read alerts"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Alert Feed */}
      <div className="space-y-3.5">
        {displayedAlerts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3 shadow-2xs">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-display font-bold text-slate-900 text-lg">
              No Alerts to Display
            </h3>
            <p className="text-slate-500 text-xs max-w-md mx-auto">
              You are completely up to date. No pending deadlines, leave status notices, or unread announcements match the selected filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('ALL');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          displayedAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`rounded-2xl border transition-all p-5 shadow-2xs relative ${
                alert.read
                  ? 'bg-white border-slate-200 hover:border-slate-300'
                  : alert.urgency === 'CRITICAL'
                  ? 'bg-red-50/40 border-red-300 ring-1 ring-red-400/30'
                  : alert.urgency === 'URGENT'
                  ? 'bg-amber-50/40 border-amber-300 ring-1 ring-amber-400/30'
                  : 'bg-blue-50/30 border-blue-200 ring-1 ring-blue-300/30'
              }`}
            >
              {/* Unread Accent Bar */}
              {!alert.read && (
                <div
                  className={`absolute left-0 top-4 bottom-4 w-1.5 rounded-r-full ${
                    alert.urgency === 'CRITICAL'
                      ? 'bg-red-600'
                      : alert.urgency === 'URGENT'
                      ? 'bg-amber-500'
                      : 'bg-blue-600'
                  }`}
                />
              )}

              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pl-1 sm:pl-2">
                {/* Left Content Area */}
                <div className="space-y-2 flex-1">
                  {/* Category, Urgency, and Timestamp Bar */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold">
                      {getCategoryIcon(alert.category)}
                      <span className="font-mono text-[10px] uppercase">
                        {alert.category.replace('_', ' ')}
                      </span>
                    </span>

                    {getUrgencyBadge(alert.urgency)}

                    {alert.referenceId && (
                      <span className="font-mono text-[11px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        REF: {alert.referenceId}
                      </span>
                    )}

                    <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {alert.timestamp}
                    </span>
                  </div>

                  {/* Title & Body */}
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                      {alert.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mt-1">
                      {alert.message}
                    </p>
                  </div>

                  {/* Context Metadata Tags */}
                  {alert.meta && (
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                      {alert.meta.deadlineDate && (
                        <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 font-medium font-mono flex items-center gap-1">
                          <CalendarCheck className="w-3 h-3 text-amber-700" />
                          <span>Deadline: {alert.meta.deadlineDate}</span>
                          {alert.meta.hoursRemaining !== undefined && (
                            <strong className="text-red-700 ml-1">
                              ({alert.meta.hoursRemaining}h remaining)
                            </strong>
                          )}
                        </span>
                      )}

                      {alert.meta.leaveType && (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-medium flex items-center gap-1">
                          <CalendarDays className="w-3 h-3 text-emerald-700" />
                          <span>Type: {alert.meta.leaveType}</span>
                        </span>
                      )}

                      {alert.meta.leaveStatus && (
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold font-mono">
                          Status: {alert.meta.leaveStatus}
                        </span>
                      )}

                      {alert.meta.approver && (
                        <span className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 font-medium flex items-center gap-1">
                          <UserCheck className="w-3 h-3 text-blue-700" />
                          <span>Approver: {alert.meta.approver}</span>
                        </span>
                      )}

                      {alert.meta.taskPriority && (
                        <span
                          className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                            alert.meta.taskPriority === 'High'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          Priority: {alert.meta.taskPriority}
                        </span>
                      )}

                      {alert.meta.department && (
                        <span className="text-slate-400 text-[10px] font-mono">
                          [{alert.meta.department}]
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Right Interactive Action Controls */}
                <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  {/* Primary context action */}
                  <button
                    onClick={() => handleActionClick(alert)}
                    className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  >
                    <span>{alert.actionLabel || 'View Record'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {/* Contextual quick resolution buttons */}
                  {alert.category === 'TASK_DEADLINE' && alert.referenceId && (
                    <button
                      onClick={(e) => handleCompleteTask(alert.referenceId!, alert.id, e)}
                      className="px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-medium text-xs flex items-center gap-1 cursor-pointer"
                      title="Mark task as finished immediately"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Mark Complete</span>
                    </button>
                  )}

                  {alert.category === 'LEAVE_APPROVAL' &&
                    alert.referenceId &&
                    (currentUser.role === 'MANAGER' || currentUser.role === 'HR_ADMIN') &&
                    alert.title.includes('Approval Required') && (
                      <button
                        onClick={(e) => handleApproveLeave(alert.referenceId!, alert.id, e)}
                        className="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer"
                        title="Sign off leave request directly from alert"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>Quick Approve</span>
                      </button>
                    )}

                  {/* Toggle Read/Unread & Dismiss */}
                  <div className="flex items-center gap-1 pt-1">
                    <button
                      onClick={(e) => handleToggleRead(alert.id, e)}
                      className="text-[11px] text-slate-500 hover:text-slate-800 px-2 py-1 rounded hover:bg-slate-100 cursor-pointer"
                    >
                      {alert.read ? 'Mark Unread' : 'Mark Read'}
                    </button>
                    <button
                      onClick={(e) => handleDismiss(alert.id, e)}
                      className="p-1 text-slate-400 hover:text-red-600 rounded hover:bg-slate-100 cursor-pointer"
                      title="Dismiss notification"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Corporate Compliance Note */}
      <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>
            Getasew Investment Group · Automated EIMS Dispatch SLA (24h/48h Notification Window)
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-400">
          Proclamation 1156/2019
        </span>
      </div>
    </div>
  );
};
