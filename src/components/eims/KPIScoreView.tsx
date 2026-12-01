import React, { useState } from 'react';
import { KPI_METRICS, KBI_METRICS, REGIONAL_STAFF_DATABASE } from '../../data/mockData';
import { KPIMetric, KBIMetric, UserProfile } from '../../types';
import {
  Award,
  Gift,
  CheckCircle2,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

interface KPIScoreViewProps {
  currentUser: UserProfile;
}

export const KPIScoreView: React.FC<KPIScoreViewProps> = ({ currentUser }) => {
  const [metrics] = useState<KPIMetric[]>(KPI_METRICS);
  const [kbiMetrics] = useState<KBIMetric[]>(KBI_METRICS);
  const [selectedQuarter, setSelectedQuarter] = useState('Q3 2026');
  const [activeTab, setActiveTab] = useState<'kpi' | 'kbi' | 'reward'>('kpi');

  const staffRecord = REGIONAL_STAFF_DATABASE.find((s) => s.id === currentUser.id);
  const baseSalary = staffRecord?.baseSalaryETB || 45000;

  // Weighted KPI average (0 - 100%)
  const kpiWeightedScore = metrics.reduce(
    (acc, m) => acc + (m.achievedScore * m.weightage) / 100,
    0
  );

  // Weighted KBI average (converted from 1-5 scale to 0-100%)
  const kbiOutOf5 = kbiMetrics.reduce(
    (acc, k) => acc + (k.managerRating * k.weightage) / 100,
    0
  );
  const kbiPercent = (kbiOutOf5 / 5) * 100;

  // Combined 70% KPI + 30% KBI Performance Reward Score
  const combinedRewardScore = kpiWeightedScore * 0.7 + kbiPercent * 0.3;

  const rewardTier =
    combinedRewardScore >= 90
      ? { tier: 'Tier A (Gold)', bonusPct: 25, label: 'Exceeds Group Standards' }
      : combinedRewardScore >= 80
      ? { tier: 'Tier B (Silver)', bonusPct: 15, label: 'Strong Performance' }
      : { tier: 'Tier C (Standard)', bonusPct: 5, label: 'Meets Expectations' };

  const estimatedBonusETB = Math.round((baseSalary * rewardTier.bonusPct) / 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Performance &amp; Reward Management · Section 6
          </span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            KPI &amp; KBI-Based Performance Reward
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Combined quantitative Key Performance Indicators (70%) and behavioral Key Behavioral Indicators (30%) driving quarterly merit rewards.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedQuarter}
            onChange={(e) => setSelectedQuarter(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-800 bg-white font-medium"
          >
            <option value="Q3 2026">Quarter 3, 2026 (Current Cycle)</option>
            <option value="Q2 2026">Quarter 2, 2026 (Finalized)</option>
            <option value="Q1 2026">Quarter 1, 2026 (Finalized)</option>
          </select>
        </div>
      </div>

      {/* Aggregate Score Card */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
            <Award className="w-3.5 h-3.5" />
            <span>{rewardTier.label} · {selectedQuarter}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-display">
            Combined KPI + KBI Performance Reward Scorecard
          </h2>
          <p className="text-slate-300 text-xs leading-relaxed">
            Evaluated for <strong>{currentUser.fullName}</strong> by Department Manager and verified by
            Corporate HR. Combining operational output (KPI) with GIG Core Values (KBI) ensures balanced, fair reward allocation.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 bg-white/10 p-4 rounded-xl border border-white/15 shrink-0">
          <div className="text-center">
            <div className="text-2xl font-extrabold font-mono tabular-nums text-amber-400">
              {kpiWeightedScore.toFixed(1)}%
            </div>
            <div className="text-[10px] text-slate-300 mt-1">KPI Score (70%)</div>
          </div>
          <div className="text-center border-x border-white/15 px-3">
            <div className="text-2xl font-extrabold font-mono tabular-nums text-sky-300">
              {kbiOutOf5.toFixed(2)}/5
            </div>
            <div className="text-[10px] text-slate-300 mt-1">KBI Score (30%)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-extrabold font-mono tabular-nums text-emerald-400">
              {combinedRewardScore.toFixed(1)}%
            </div>
            <div className="text-[10px] text-slate-300 mt-1">{rewardTier.tier}</div>
          </div>
        </div>
      </div>

      {/* Segmented Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200 w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('kpi')}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'kpi'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>KPI Scorecard ({metrics.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('kbi')}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'kbi'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>KBI Behavioral Scorecard ({kbiMetrics.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('reward')}
          className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'reward'
              ? 'bg-slate-900 text-white'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Gift className="w-3.5 h-3.5" />
          <span>Reward Tier &amp; Bonus Payout</span>
        </button>
      </div>

      {/* TAB 1: KPI SCORECARD */}
      {activeTab === 'kpi' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-slate-900 text-base font-display">
              Assigned KPI Criteria &amp; Weightings
            </h3>
            <span className="text-xs text-slate-500">Scale: 0 - 100%</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Code / KPI Description</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Weight</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Target</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Achieved</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Self-Rating</th>
                  <th className="py-2.5 px-3 font-semibold text-center">Manager Rating</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {metrics.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/60">
                    <td className="py-3 px-4">
                      <span className="font-mono text-blue-700 font-bold block text-[11px]">{m.kpiCode}</span>
                      <span className="font-medium text-slate-900">{m.description}</span>
                    </td>
                    <td className="py-3 px-3 text-center font-mono tabular-nums font-medium">{m.weightage}%</td>
                    <td className="py-3 px-3 text-center font-mono tabular-nums text-slate-500">{m.targetScore}%</td>
                    <td className="py-3 px-3 text-center font-mono tabular-nums font-bold text-slate-900">
                      {m.achievedScore}%
                    </td>
                    <td className="py-3 px-3 text-center font-mono tabular-nums text-slate-600">{m.selfAssessment}%</td>
                    <td className="py-3 px-3 text-center font-mono tabular-nums font-bold text-blue-800">
                      {m.managerRating}%
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded font-medium ${
                          m.status === 'Exceeds Expectations'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-blue-50 text-blue-800 border border-blue-200'
                        }`}
                      >
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: KBI BEHAVIORAL SCORECARD */}
      {activeTab === 'kbi' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-bold text-slate-900 text-base font-display">
                Key Behavioral Indicators (KBI) — GIG Core Values Assessment
              </h3>
              <p className="text-xs text-slate-500">
                Measures ethical conduct, safety adherence, sister-company collaboration, and accountability (1.0 – 5.0 scale).
              </p>
            </div>
            <span className="font-mono font-bold text-sm text-blue-800 tabular-nums">
              {kbiOutOf5.toFixed(2)} / 5.00 ({kbiPercent.toFixed(1)}%)
            </span>
          </div>

          <div className="space-y-3">
            {kbiMetrics.map((k) => (
              <div
                key={k.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-blue-700 mr-2">
                      {k.kbiCode}
                    </span>
                    <strong className="text-sm text-slate-900">{k.coreValue}</strong>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                    <span className="text-slate-500">Weight: {k.weightage}%</span>
                    <span className="text-slate-700">Self: {k.selfRating.toFixed(1)}</span>
                    <span className="font-bold text-emerald-700">
                      Manager: {k.managerRating.toFixed(1)}/5.0
                    </span>
                  </div>
                </div>
                <p className="text-slate-700">{k.behavioralIndicator}</p>
                <div className="text-[11px] text-slate-500 bg-white px-3 py-2 rounded-lg border border-slate-200">
                  <strong>Observed Evidence:</strong> {k.evidenceExample}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: COMBINED KPI + KBI REWARD PAYOUT */}
      {activeTab === 'reward' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-base font-display">
              Combined KPI + KBI Reward Calculation ({selectedQuarter})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-slate-500 block">Monthly Base Salary</span>
                <strong className="text-xl font-mono tabular-nums text-slate-900">
                  ETB {baseSalary.toLocaleString()}
                </strong>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-slate-500 block">Qualified Reward Bracket</span>
                <strong className="text-xl font-mono tabular-nums text-blue-900">
                  {rewardTier.tier} ({rewardTier.bonusPct}%)
                </strong>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                <span className="text-emerald-800 block font-semibold">Estimated Performance Dividend</span>
                <strong className="text-xl font-mono tabular-nums text-emerald-900">
                  +ETB {estimatedBonusETB.toLocaleString()}
                </strong>
              </div>
            </div>
          </div>

          <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Gift className="w-5 h-5 text-amber-700" />
              <div>
                <h3 className="font-bold text-slate-900 text-base font-display">
                  Additional Employee Benefits Served Based on KPI &amp; KBI Evaluation
                </h3>
                <p className="text-xs text-slate-600">
                  Discretionary welfare and financial incentives earned through verified KPI+KBI performance.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
              <div className="bg-white p-4 rounded-xl border border-amber-200 space-y-2">
                <span className="font-bold text-amber-900 block">1. Performance Dividend Payout</span>
                <p className="text-slate-600 leading-relaxed">
                  Combined KPI+KBI &ge;90% unlocks a quarterly cash dividend equivalent to 25% of monthly basic salary.
                </p>
                <div className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Unlocked for {selectedQuarter}</span>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-amber-200 space-y-2">
                <span className="font-bold text-amber-900 block">2. Fast-Track Grade Increment</span>
                <p className="text-slate-600 leading-relaxed">
                  Consecutive Tier A ratings over two quarters qualify the employee for direct Step elevation on the GIG salary grid.
                </p>
                <div className="text-[11px] font-semibold text-blue-700">
                  Under Committee Review
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-amber-200 space-y-2">
                <span className="font-bold text-amber-900 block">3. External Fellowship Sponsorship</span>
                <p className="text-slate-600 leading-relaxed">
                  100% corporate funding for recognized technical certifications, supply chain credentials, and executive workshops.
                </p>
                <div className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Eligible for Application</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

