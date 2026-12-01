import React, { useState } from 'react';
import { HRDirectiveMessage, HRManagerProfile } from '../../types';
import {
  Send,
  MessageSquare,
  Paperclip,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  Building2,
  MapPin,
  Shield,
  FileText,
  UserCheck,
  X,
  Sparkles
} from 'lucide-react';

interface HRDirectivesDispatchViewProps {
  currentHRManager: HRManagerProfile;
  directives: HRDirectiveMessage[];
  onUpdateDirectives: (directives: HRDirectiveMessage[]) => void;
  selectedRegionFilter: string;
}

export const HRDirectivesDispatchView: React.FC<HRDirectivesDispatchViewProps> = ({
  currentHRManager,
  directives,
  onUpdateDirectives,
  selectedRegionFilter,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<HRDirectiveMessage['category']>('Policy Circular');
  const [newPriority, setNewPriority] = useState<HRDirectiveMessage['priority']>('High Priority');
  const [newTarget, setNewTarget] = useState('All Regional HRs');
  const [newMessage, setNewMessage] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const handleAcknowledge = (directiveId: string) => {
    const updated = directives.map((d) => {
      if (d.id === directiveId) {
        return { ...d, status: 'Acknowledged' as const };
      }
      return d;
    });

    onUpdateDirectives(updated);
    showNotice(`Directive acknowledged by ${currentHRManager.fullName}!`);
  };

  const handleCreateDirective = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMessage.trim()) return;

    const created: HRDirectiveMessage = {
      id: `DIR-2026-${Math.floor(100 + Math.random() * 900)}`,
      title: newTitle,
      senderName: currentHRManager.fullName,
      senderRole: `${currentHRManager.position} (${currentHRManager.deskScope === 'CORPORATE' ? 'HQ' : 'Regional'})`,
      senderScope: currentHRManager.deskScope,
      targetDesks: [newTarget],
      date: new Date().toLocaleString() + ' EAT',
      priority: newPriority,
      category: newCategory,
      message: newMessage,
      status: 'Active',
    };

    onUpdateDirectives([created, ...directives]);
    setIsModalOpen(false);
    setNewTitle('');
    setNewMessage('');
    showNotice(
      currentHRManager.deskScope === 'CORPORATE'
        ? 'Corporate directive dispatched to regional HR desks!'
        : 'Regional requisition submitted to Corporate HR HQ!'
    );
  };

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 4000);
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
              Corporate & Regional Dispatch Channel
            </span>
            <span className="text-xs font-mono text-slate-500">
              Bi-Directional HR Operations
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-1">
            Corporate Directives & Regional HR Requisitions
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            HQ policy circulars, urgent staffing requisitions from branches, and regulatory mandates across the Group.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>
            {currentHRManager.deskScope === 'CORPORATE'
              ? 'Dispatch Corporate Directive'
              : 'Submit Regional Requisition'}
          </span>
        </button>
      </div>

      {/* Directives Feed */}
      <div className="space-y-4">
        {directives.map((dir) => (
          <div
            key={dir.id}
            className={`bg-white rounded-2xl border p-5 shadow-2xs space-y-3.5 transition-colors ${
              dir.priority === 'Urgent Legal Directive'
                ? 'border-red-300 ring-1 ring-red-400/20'
                : dir.priority === 'High Priority'
                ? 'border-amber-300 ring-1 ring-amber-400/20'
                : 'border-slate-200'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-slate-900">{dir.id}</span>
                  <span
                    className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                      dir.priority === 'Urgent Legal Directive'
                        ? 'bg-red-100 text-red-800'
                        : dir.priority === 'High Priority'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {dir.priority}
                  </span>
                  <span className="text-[11px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-100">
                    {dir.category}
                  </span>
                  <span className="text-slate-400 font-mono text-[10px]">{dir.date}</span>
                </div>

                <h3 className="font-bold text-base text-slate-900 mt-1">{dir.title}</h3>
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <span>From: <strong className="text-slate-800">{dir.senderName}</strong> ({dir.senderRole})</span>
                  <span>·</span>
                  <span>Target: <strong className="text-blue-700">{dir.targetDesks.join(', ')}</strong></span>
                </div>
              </div>

              {/* Status & Acknowledge Button */}
              <div className="shrink-0 flex sm:flex-col items-end gap-2">
                <span
                  className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                    dir.status === 'Action Required'
                      ? 'bg-red-100 text-red-800'
                      : dir.status === 'Acknowledged'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {dir.status}
                </span>

                {dir.status !== 'Acknowledged' && (
                  <button
                    onClick={() => handleAcknowledge(dir.id)}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Acknowledge Receipt</span>
                  </button>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
              {dir.message}
            </p>

            {dir.attachments && dir.attachments.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <span className="text-slate-400 text-[11px] font-medium flex items-center gap-1">
                  <Paperclip className="w-3.5 h-3.5" />
                  <span>Official Attachments:</span>
                </span>
                {dir.attachments.map((att) => (
                  <span
                    key={att}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 text-[11px] font-mono font-medium border border-blue-200 flex items-center gap-1"
                  >
                    <FileText className="w-3 h-3 text-blue-600" />
                    <span>{att}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* New Directive Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">
                {currentHRManager.deskScope === 'CORPORATE'
                  ? 'Dispatch Group HR Policy Directive'
                  : 'Submit Regional Manpower Requisition to HQ'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateDirective} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Directive / Requisition Title</label>
                <input
                  required
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Q4 Regional Manpower Allocation or PPE Audit Directive"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
                  >
                    <option value="Policy Circular">Policy Circular</option>
                    <option value="Regional Manpower Requisition">Regional Manpower Requisition</option>
                    <option value="Compliance Audit">Compliance Audit</option>
                    <option value="Payroll Memo">Payroll Memo</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Priority</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
                  >
                    <option value="Routine">Routine</option>
                    <option value="High Priority">High Priority</option>
                    <option value="Urgent Legal Directive">Urgent Legal Directive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Target Desks</label>
                <select
                  value={newTarget}
                  onChange={(e) => setNewTarget(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
                >
                  <option value="All Regional HRs">All Regional HR Desks (Consolidated)</option>
                  <option value="Corporate HQ (Dawit Bekele)">Corporate HR HQ (Dawit Bekele)</option>
                  <option value="Hawassa Regional Hub">Hawassa Regional Hub (Marta Asrat)</option>
                  <option value="Bahir Dar Hub">Bahir Dar Hub (Temesgen Worku)</option>
                  <option value="Kality Industrial Plants">Kality Industrial Plants (Daniel Moges)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Directive Message Body</label>
                <textarea
                  required
                  rows={4}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Detail operational guidelines, regulatory citations under Labour Proclamation 1156/2019, or regional requisition justification..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900 text-xs"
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
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-sm flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Dispatch Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
