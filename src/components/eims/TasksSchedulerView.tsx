import React, { useState } from 'react';
import { INITIAL_TASKS } from '../../data/mockData';
import { JobTask, UserProfile } from '../../types';
import {
  CalendarCheck,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Filter,
  Check,
  Building2,
  Calendar
} from 'lucide-react';

interface TasksSchedulerViewProps {
  currentUser: UserProfile;
  tasks?: JobTask[];
  onUpdateTasks?: (tasks: JobTask[]) => void;
}

export const TasksSchedulerView: React.FC<TasksSchedulerViewProps> = ({
  currentUser,
  tasks: propTasks,
  onUpdateTasks,
}) => {
  const [localTasks, setLocalTasks] = useState<JobTask[]>(INITIAL_TASKS);
  const tasks = propTasks || localTasks;

  const updateTasksList = (newTasks: JobTask[]) => {
    if (onUpdateTasks) {
      onUpdateTasks(newTasks);
    } else {
      setLocalTasks(newTasks);
    }
  };

  const [filter, setFilter] = useState<'All' | 'Pending' | 'In Progress' | 'Completed'>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New task form
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState<'High' | 'Medium' | 'Low'>('High');
  const [newDeadline, setNewDeadline] = useState('2026-10-25');
  const [newHours, setNewHours] = useState(12);

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'All') return true;
    return t.status === filter;
  });

  const handleToggleStatus = (id: string) => {
    const updated = tasks.map((t) => {
      if (t.id === id) {
        const nextStatus: JobTask['status'] =
          t.status === 'Completed'
            ? 'Pending'
            : t.status === 'Pending'
            ? 'In Progress'
            : 'Completed';
        return { ...t, status: nextStatus };
      }
      return t;
    });
    updateTasksList(updated);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const created: JobTask = {
      id: `TSK-${Date.now().toString().slice(-4)}`,
      title: newTitle,
      description: newDesc,
      assignedTo: currentUser.id,
      assignedToName: currentUser.fullName,
      department: currentUser.department,
      priority: newPriority,
      status: 'Pending',
      deadline: newDeadline,
      estimatedHours: Number(newHours),
      createdAt: new Date().toISOString().split('T')[0],
    };

    updateTasksList([created, ...tasks]);
    setNewTitle('');
    setNewDesc('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Operational Dispatch</span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            Tasks & Schedule (Program Scheduler)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Official job task schedules, milestones, and priority execution tracking
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule New Task</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {['All', 'In Progress', 'Pending', 'Completed'].map((st) => (
          <button
            key={st}
            onClick={() => setFilter(st as any)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              filter === st
                ? 'bg-blue-900 text-white font-semibold'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {st} ({tasks.filter((t) => (st === 'All' ? true : t.status === st)).length})
          </button>
        ))}
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.map((t) => {
          const isDone = t.status === 'Completed';
          const priorityColor =
            t.priority === 'High'
              ? 'text-red-700 bg-red-50 border-red-200'
              : t.priority === 'Medium'
              ? 'text-amber-700 bg-amber-50 border-amber-200'
              : 'text-slate-700 bg-slate-50 border-slate-200';

          return (
            <div
              key={t.id}
              className={`p-4 rounded-xl border bg-white transition-all shadow-2xs hover:shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                isDone ? 'border-slate-200 bg-slate-50/50' : 'border-slate-300'
              }`}
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-mono font-semibold text-slate-400">{t.id}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${priorityColor}`}>
                    {t.priority} Priority
                  </span>
                  <span className="text-slate-500 font-medium">{t.department}</span>
                </div>

                <h3 className={`font-bold text-sm ${isDone ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                  {t.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                  {t.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 pt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Est: {t.estimatedHours} hrs</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span className="font-mono-tabular">Deadline: {t.deadline}</span>
                  </span>
                  <span>Assignee: {t.assignedToName}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={`text-xs px-2.5 py-1 rounded font-semibold ${
                    t.status === 'Completed'
                      ? 'bg-emerald-100 text-emerald-800'
                      : t.status === 'In Progress'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {t.status}
                </span>

                <button
                  onClick={() => handleToggleStatus(t.id)}
                  className="px-3 py-1.5 border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-medium cursor-pointer transition-colors"
                >
                  Update Status
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal to add task */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base">Schedule New Job Task</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Task Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Conduct Kality Oil Centrifuge Calibration"
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Detailed Description & Deliverables</label>
                <textarea
                  rows={3}
                  required
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Specific requirements, safety protocols, and outputs..."
                  className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800"
                ></textarea>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Priority</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as any)}
                    className="w-full border border-slate-300 rounded-lg p-2 text-slate-800"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Deadline</label>
                  <input
                    type="date"
                    required
                    value={newDeadline}
                    onChange={(e) => setNewDeadline(e.target.value)}
                    className="w-full border border-slate-300 rounded-lg p-2 text-slate-800"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Est. Hours</label>
                  <input
                    type="number"
                    min={1}
                    value={newHours}
                    onChange={(e) => setNewHours(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded-lg p-2 text-slate-800"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
