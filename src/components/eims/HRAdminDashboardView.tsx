import React from 'react';
import { UserProfile } from '../../types';
import {
  ShieldAlert,
  Users,
  UserPlus,
  UserMinus,
  AlertTriangle,
  GraduationCap,
  FileCheck,
  Building2,
  PieChart,
  CheckCircle2,
  Calendar
} from 'lucide-react';

interface HRAdminDashboardViewProps {
  currentUser: UserProfile;
}

export const HRAdminDashboardView: React.FC<HRAdminDashboardViewProps> = ({ currentUser }) => {
  const contractExpiryAlerts = [
    {
      name: 'Kassahun Bekele',
      id: 'GIG-CTR-5012',
      department: 'Logistics & Fleet Transport',
      position: 'Heavy Cargo Fleet Driver',
      expiryDate: '2026-10-31',
      daysRemaining: 25,
      recommendation: 'Renew for 1-Year or Transition to Permanent',
    },
    {
      name: 'Rahel Dagnachew',
      id: 'GIG-CTR-5088',
      department: 'Commodity Quality Inspection',
      position: 'Sesame Seed Purity Lab Assistant',
      expiryDate: '2026-11-15',
      daysRemaining: 40,
      recommendation: 'High KPI (92%) - Recommend Permanent Transition',
    },
    {
      name: 'Bereket Tulu',
      id: 'GIG-CTR-5104',
      department: 'Manufacturing & Refining',
      position: 'Packaging Machine Operator',
      expiryDate: '2026-11-20',
      daysRemaining: 45,
      recommendation: 'Routine 6-Month Extension',
    },
  ];

  const departmentDistribution = [
    { dept: 'Agricultural Export & Commodity Trade', count: 142, share: '27.4%' },
    { dept: 'Manufacturing (Oil, Feed & Plastics)', count: 185, share: '35.7%' },
    { dept: 'Logistics, Fleet & Import Staging', count: 96, share: '18.5%' },
    { dept: 'Corporate Administration, HR & Finance', count: 54, share: '10.4%' },
    { dept: 'Information Technology & Systems', count: 23, share: '4.4%' },
    { dept: 'Real Estate & Facility Engineering', count: 18, share: '3.6%' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Enterprise Administration</span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            HR Admin Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Corporate manpower analytics, contracts management, and statutory reporting (Page 8 of GIG specification)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200">
            Corporate HR Officer: {currentUser.fullName}
          </span>
        </div>
      </div>

      {/* 4 Primary HR KPI Cards from Page 8:
          • Total headcount (permanent vs. contract)
          • New hires / departures this month
          • Contract expiry alerts
          • Training enrollment stats
      */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Headcount */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Total Headcount</span>
            <Users className="w-4 h-4 text-blue-700" />
          </div>
          <div className="text-3xl font-extrabold font-display text-slate-900 font-mono-tabular">
            518
          </div>
          <div className="text-[11px] text-slate-600 flex justify-between pt-1 border-t border-slate-100">
            <span>Permanent: <strong className="text-blue-900 font-mono-tabular">442</strong></span>
            <span>Contract: <strong className="text-amber-700 font-mono-tabular">76</strong></span>
          </div>
        </div>

        {/* New Hires / Departures */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Net Staff Movement</span>
            <UserPlus className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-extrabold font-display text-emerald-700 font-mono-tabular">
            +14
          </div>
          <div className="text-[11px] text-slate-600 flex justify-between pt-1 border-t border-slate-100">
            <span>New Hires: <strong className="text-emerald-700 font-mono-tabular">16</strong></span>
            <span>Departures: <strong className="text-red-600 font-mono-tabular">2</strong></span>
          </div>
        </div>

        {/* Contract Expiry Alerts */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Contract Expiry Alerts</span>
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-3xl font-extrabold font-display text-amber-600 font-mono-tabular">
            3
          </div>
          <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-100">
            Within next 60 days (Action required)
          </div>
        </div>

        {/* Training Enrollment Stats */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Training Enrollments</span>
            <GraduationCap className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-3xl font-extrabold font-display text-purple-700 font-mono-tabular">
            485
          </div>
          <div className="text-[11px] text-slate-500 pt-1 border-t border-slate-100">
            Active academy course completions
          </div>
        </div>
      </div>

      {/* Contract Expiry Alerts Table (Page 8) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h2 className="font-bold font-display text-base text-slate-900">
              Contract Expiry & Renewal Alerts
            </h2>
          </div>
          <span className="text-xs text-slate-500">Fixed-Term Contract Threshold Monitor</span>
        </div>

        <div className="divide-y divide-slate-100">
          {contractExpiryAlerts.map((c) => (
            <div
              key={c.id}
              className="py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-slate-400 font-semibold">{c.id}</span>
                  <span className="font-bold text-slate-900 text-sm">{c.name}</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-600 font-medium">{c.position}</span>
                </div>
                <div className="text-slate-500 text-[11px] mt-0.5">{c.department}</div>
                <div className="text-amber-800 font-medium mt-1">
                  HR Note: {c.recommendation}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <span className="font-mono-tabular font-bold text-amber-700 block">
                    Expires: {c.expiryDate}
                  </span>
                  <span className="text-[11px] text-slate-400">({c.daysRemaining} days remaining)</span>
                </div>

                <button
                  onClick={() => alert(`Drafting renewal document for ${c.name}`)}
                  className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Initiate Review
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Headcount Breakdown: By Department & By Contract Type (Page 7) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Employees by Department */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold font-display text-base text-slate-900">
              Employees by Department (Page 7 Breakdown)
            </h3>
            <span className="text-xs text-slate-500 font-mono-tabular">518 Total</span>
          </div>

          <div className="space-y-3">
            {departmentDistribution.map((d) => (
              <div key={d.dept} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-800">{d.dept}</span>
                  <span className="font-mono-tabular font-bold text-slate-900">
                    {d.count} ({d.share})
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-blue-700"
                    style={{ width: d.share }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Employees by Contract Type (Page 7) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold font-display text-base text-slate-900">
              Employees by Contract Type
            </h3>
            <span className="text-xs text-emerald-700 font-semibold">Statutory Compliant</span>
          </div>

          <div className="space-y-4 text-xs">
            <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl space-y-1">
              <div className="flex justify-between font-bold text-blue-900 text-sm">
                <span>Permanent Full-Time</span>
                <span className="font-mono-tabular">442 (85.3%)</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Indefinite contracts with full pension benefits (11% employer / 7% employee), annual leave, and KPI dividend eligibility.
              </p>
            </div>

            <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1">
              <div className="flex justify-between font-bold text-amber-900 text-sm">
                <span>Fixed-Term / Contract Staff</span>
                <span className="font-mono-tabular">76 (14.7%)</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Seasonal agricultural harvest aggregation, civil project logistics, and specialized engineering consultants.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
