import React, { useState } from 'react';
import { EMPLOYEE_BENEFITS } from '../../data/mockData';
import { Gift, ShieldCheck, HeartPulse, Award, Bus, DollarSign, CheckCircle2, ArrowRight } from 'lucide-react';

export const BenefitsView: React.FC = () => {
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [claimedBenefit, setClaimedBenefit] = useState('');
  const [claimSubmitted, setClaimSubmitted] = useState(false);

  const handleClaim = (title: string) => {
    setClaimedBenefit(title);
    setClaimModalOpen(true);
    setClaimSubmitted(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Welfare & Incentives</span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            Employee Benefits & Welfare Programs
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Statutory benefits and performance-based welfare packages (Page 9 #9)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
            Current Tier: High Performer (KPI &gt; 90%)
          </span>
        </div>
      </div>

      {/* KPI Evaluation Banner (Page 9 #9) */}
      <div className="bg-gradient-to-r from-amber-900 via-amber-950 to-slate-900 text-white rounded-2xl p-6 shadow-sm space-y-2">
        <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <Award className="w-4 h-4" />
          <span>Non-Contractual Discretionary Benefits (Article 9)</span>
        </div>
        <h2 className="text-xl font-bold font-display text-white">
          Benefits Served Based on KPI Evaluation
        </h2>
        <p className="text-slate-300 text-xs leading-relaxed max-w-3xl">
          Certain incentive tiers, including quarterly performance cash dividends, international certifications, and soft loans, are unlocked dynamically through quarterly KPI appraisals rather than fixed within basic contracts.
        </p>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EMPLOYEE_BENEFITS.map((b) => (
          <div
            key={b.title}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded">
                  {b.category}
                </span>
                {b.linkedToKPI && (
                  <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    KPI Linked
                  </span>
                )}
              </div>

              <h3 className="font-display font-bold text-slate-900 text-base">{b.title}</h3>

              <div className="p-2.5 bg-slate-50 rounded-xl text-xs space-y-1">
                <span className="font-semibold text-slate-800 block text-[11px]">Eligibility Criteria:</span>
                <p className="text-slate-600">{b.eligibility}</p>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{b.coverage}</p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-emerald-700 font-semibold text-xs flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Active & Available</span>
              </span>
              <button
                onClick={() => handleClaim(b.title)}
                className="text-xs font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
              >
                Inquire / Claim →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Claim Modal */}
      {claimModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base">Benefit Utilization Request</h3>
              <button
                onClick={() => setClaimModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            {claimSubmitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900">Request Registered</h4>
                <p className="text-slate-600">
                  Your inquiry for <strong>{claimedBenefit}</strong> has been routed to Corporate HR and Welfare Officer.
                </p>
                <button
                  onClick={() => setClaimModalOpen(false)}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg font-semibold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setClaimSubmitted(true);
                }}
                className="space-y-3"
              >
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Selected Program</label>
                  <input
                    type="text"
                    value={claimedBenefit}
                    readOnly
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-slate-800 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Purpose / Hospital / Details</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Provide relevant information (e.g., hospital name, course title, or welfare requirement)..."
                    className="w-full border border-slate-300 rounded-lg p-2.5 text-slate-800"
                  ></textarea>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setClaimModalOpen(false)}
                    className="px-3 py-2 border border-slate-200 rounded-lg text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-900 text-white rounded-lg font-semibold"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
