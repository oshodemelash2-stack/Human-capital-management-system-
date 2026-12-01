import React, { useState } from 'react';
import { RULES_AND_REGULATIONS } from '../../data/mockData';
import { BookOpen, AlertTriangle, ShieldCheck, CheckCircle, Scale, FileText } from 'lucide-react';

export const RulesRegulationView: React.FC = () => {
  const [acknowledged, setAcknowledged] = useState(true);
  const [selectedPolicy, setSelectedPolicy] = useState(RULES_AND_REGULATIONS[0]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Governance & Compliance</span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            Employees Rule and Regulation
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Corporate code of conduct and disciplinary penalty schedule for Getasew Investment Group
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-semibold border border-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Digital Acknowledgment Active</span>
          </span>
        </div>
      </div>

      {/* Overview Banner */}
      <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <Scale className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 leading-relaxed">
          <strong>Mandatory Company Policy Notice:</strong> All employees across Getasew Ayalew Import & Export, Weynut Trading, and PGM Sustainable Harvest are bound by these internal regulations under Ethiopian Labour Proclamation No. 1156/2019. Infractions carry progressive penalties as detailed in the matrix below.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Policy Index List */}
        <div className="lg:col-span-4 space-y-2">
          <div className="text-xs font-bold text-slate-700 uppercase tracking-wider px-1 mb-2">
            Company Policies (Select to Review)
          </div>
          {RULES_AND_REGULATIONS.map((policy) => (
            <button
              key={policy.code}
              onClick={() => setSelectedPolicy(policy)}
              className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                selectedPolicy.code === policy.code
                  ? 'bg-blue-50/80 border-blue-400 text-blue-900 shadow-2xs font-semibold'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono text-blue-700 mb-1">
                <span>{policy.code}</span>
                <span className="text-[10px] text-slate-400">{policy.penalties.length} Penalty Tiers</span>
              </div>
              <div className="text-xs font-bold leading-snug">{policy.title}</div>
            </button>
          ))}
        </div>

        {/* Policy Details & Penalty Matrix */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs">
          <div>
            <div className="text-xs font-mono font-bold text-blue-700">{selectedPolicy.code}</div>
            <h2 className="text-xl font-bold font-display text-slate-900 mt-1">
              {selectedPolicy.title}
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed mt-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
              {selectedPolicy.description}
            </p>
          </div>

          {/* Penalty Schedule Table from Page 9 #2 */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Disciplinary & Penalty Schedule</span>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100/80 text-slate-700 border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-4 font-semibold">Tier / Violation Type</th>
                    <th className="py-2.5 px-4 font-semibold">Enforced Consequence / Penalty</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {selectedPolicy.penalties.map((pen, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="py-3 px-4 font-medium text-slate-900 align-top w-1/3">
                        {pen.offense}
                      </td>
                      <td className="py-3 px-4 text-slate-600 align-top leading-relaxed">
                        {pen.consequence}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Statutory clause note */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 space-y-1">
            <span className="font-semibold text-slate-800">Statutory Legal Framework:</span>
            <p>
              In accordance with Article 27 of Ethiopian Labour Proclamation No. 1156/2019, any recurring gross violation after written warnings or unlawful damage to company equipment is grounds for dismissal without notice or severance pay.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
