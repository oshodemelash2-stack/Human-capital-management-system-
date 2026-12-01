import React, { useState } from 'react';
import { DisciplinaryCaseRecord, HRManagerProfile } from '../../types';
import {
  ShieldAlert,
  Scale,
  AlertTriangle,
  CheckCircle2,
  FileText,
  UserCheck,
  Building2,
  MapPin,
  Clock,
  Plus,
  X,
  Search
} from 'lucide-react';

interface HRDisciplinaryGrievanceViewProps {
  currentHRManager: HRManagerProfile;
  cases: DisciplinaryCaseRecord[];
  onUpdateCases: (cases: DisciplinaryCaseRecord[]) => void;
  selectedRegionFilter: string;
}

export const HRDisciplinaryGrievanceView: React.FC<HRDisciplinaryGrievanceViewProps> = ({
  currentHRManager,
  cases,
  onUpdateCases,
  selectedRegionFilter,
}) => {
  const [selectedCase, setSelectedCase] = useState<DisciplinaryCaseRecord | null>(null);
  const [corporateDecision, setCorporateDecision] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const handleEndorseSanction = (caseItem: DisciplinaryCaseRecord) => {
    const updated = cases.map((c) => {
      if (c.id === caseItem.id) {
        return {
          ...c,
          status: 'Sanction Enacted' as const,
          corporateHRDecision:
            corporateDecision || `Sanction endorsed by ${currentHRManager.fullName} under statutory provisions.`,
        };
      }
      return c;
    });

    onUpdateCases(updated);
    setSelectedCase(null);
    setCorporateDecision('');
    showNotice(`Disciplinary resolution enacted for Case ${caseItem.id}!`);
  };

  const handleDismissCase = (caseItem: DisciplinaryCaseRecord) => {
    const updated = cases.map((c) => {
      if (c.id === caseItem.id) {
        return {
          ...c,
          status: 'Dismissed' as const,
          corporateHRDecision: 'Case dismissed following regional mediation and absence of gross misconduct evidence.',
        };
      }
      return c;
    });

    onUpdateCases(updated);
    setSelectedCase(null);
    setCorporateDecision('');
    showNotice(`Case ${caseItem.id} dismissed without permanent penalty.`);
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
            <span className="text-xs font-bold uppercase tracking-wider text-red-700 bg-red-50 px-2.5 py-1 rounded-lg border border-red-200">
              Disciplinary Tribunal & Statutory Code
            </span>
            <span className="text-xs font-mono text-slate-500">
              Ethiopian Labour Proclamation No. 1156/2019
            </span>
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-1">
            Regional Disciplinary Cases & Grievance Investigations
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Fair and transparent adjudication of workplace infractions, safety breaches, and employee grievances.
          </p>
        </div>

        <div className="bg-slate-100 px-3.5 py-2 rounded-xl text-xs text-slate-700 border border-slate-200 flex items-center gap-2">
          <Scale className="w-4 h-4 text-slate-700" />
          <span>Statutory Due Process: <strong>Mandatory Regional Hearing</strong></span>
        </div>
      </div>

      {/* Disciplinary Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-slate-500">Total Cases on Docket</span>
          <div className="text-2xl font-bold font-display text-slate-900 font-mono-tabular">{cases.length}</div>
          <span className="text-[11px] text-blue-700 font-medium">Logged across regional hubs</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-slate-500">Under Investigation / Review</span>
          <div className="text-2xl font-bold font-display text-amber-600 font-mono-tabular">
            {cases.filter((c) => c.status.includes('Investigation') || c.status.includes('Corporate')).length}
          </div>
          <span className="text-[11px] text-amber-700 font-medium">Active regional inquiries</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-slate-500">Sanctions Enacted / Closed</span>
          <div className="text-2xl font-bold font-display text-emerald-600 font-mono-tabular">
            {cases.filter((c) => c.status === 'Sanction Enacted' || c.status === 'Dismissed').length}
          </div>
          <span className="text-[11px] text-emerald-700 font-medium">Resolution formalized in dossier</span>
        </div>
      </div>

      {/* Cases List */}
      <div className="space-y-4">
        {cases.map((caseItem) => (
          <div
            key={caseItem.id}
            className={`bg-white rounded-2xl border p-5 shadow-2xs space-y-3.5 ${
              caseItem.offenseSeverity.includes('Major')
                ? 'border-red-300 ring-1 ring-red-400/20'
                : caseItem.offenseSeverity.includes('Moderate')
                ? 'border-amber-300 ring-1 ring-amber-400/20'
                : 'border-slate-200'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-slate-900">{caseItem.id}</span>
                  <span className="font-bold text-sm text-slate-900">· {caseItem.employeeName}</span>
                  <span className="text-xs text-slate-500">({caseItem.employeeId})</span>
                  <span className="text-slate-400 font-mono text-[10px]">📍 {caseItem.branchLocation}</span>
                  <span className="text-slate-400 font-mono text-[10px]">📅 Incident: {caseItem.incidentDate}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      caseItem.offenseSeverity.includes('Major')
                        ? 'bg-red-100 text-red-800'
                        : caseItem.offenseSeverity.includes('Moderate')
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {caseItem.offenseSeverity}
                  </span>

                  <span className="font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                    Category: {caseItem.offenseCategory}
                  </span>

                  <span className="text-slate-500 font-mono text-[11px]">
                    Article: {caseItem.proclamationArticle}
                  </span>
                </div>
              </div>

              {/* Status & Review Action */}
              <div className="shrink-0 flex sm:flex-col items-end gap-2">
                <span
                  className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${
                    caseItem.status === 'Sanction Enacted'
                      ? 'bg-emerald-100 text-emerald-800'
                      : caseItem.status === 'Dismissed'
                      ? 'bg-slate-100 text-slate-700'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {caseItem.status}
                </span>

                {caseItem.status !== 'Sanction Enacted' && caseItem.status !== 'Dismissed' && (
                  <button
                    onClick={() => setSelectedCase(caseItem)}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Adjudicate Case
                  </button>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
              <strong>Incident Circumstances:</strong> {caseItem.description}
            </p>

            <div className="bg-slate-50 p-3 rounded-xl text-xs space-y-1 text-slate-600 border border-slate-100">
              <div>
                <strong>Regional Investigator:</strong> {caseItem.regionalHRInvestigator}
              </div>
              {caseItem.corporateHRDecision && (
                <div>
                  <strong>Corporate Executive Decision:</strong> {caseItem.corporateHRDecision}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Adjudication Modal */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-mono text-red-700 font-bold uppercase">Disciplinary Determination</span>
                <h3 className="font-bold text-base text-slate-900">
                  Adjudicate: {selectedCase.employeeName} ({selectedCase.id})
                </h3>
              </div>
              <button
                onClick={() => setSelectedCase(null)}
                className="p-1 text-slate-400 hover:text-slate-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl text-xs space-y-1 border border-slate-200">
              <span className="font-semibold text-slate-700 block">Offense: {selectedCase.offenseCategory}</span>
              <p className="text-slate-600 text-[11px]">{selectedCase.description}</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Corporate HR Formal Decision & Sanction Order:
              </label>
              <textarea
                rows={3}
                value={corporateDecision}
                onChange={(e) => setCorporateDecision(e.target.value)}
                placeholder="e.g. Formal written warning recorded in electronic personnel file under Group Policy POL-01 Article 3. Re-training required."
                className="w-full text-xs p-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white text-slate-900"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 text-xs">
              <button
                onClick={() => setSelectedCase(null)}
                className="px-4 py-2 text-slate-600 hover:text-slate-800 font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDismissCase(selectedCase)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl"
              >
                Dismiss Case
              </button>
              <button
                onClick={() => handleEndorseSanction(selectedCase)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-sm"
              >
                Enact Formal Sanction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
