import React from 'react';
import { SISTER_COMPANIES } from '../../data/mockData';
import { Building2, CheckCircle2, ArrowRight, ShieldCheck, Factory, Truck, Sparkles } from 'lucide-react';

interface GroupCompaniesSectionProps {
  onSelectTab: (tab: string) => void;
}

export const GroupCompaniesSection: React.FC<GroupCompaniesSectionProps> = ({ onSelectTab }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Getasew Investment Group</span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Our Group Sister Companies
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Getasew Investment Group (GIG) is the mother company that gave birth to three sister companies operating with specialized sector excellence and unified corporate integrity.
        </p>
      </div>

      {/* 3 Sister Companies Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {SISTER_COMPANIES.map((company, index) => {
          const badgeColors = [
            'bg-amber-100 text-amber-800 border-amber-300',
            'bg-blue-100 text-blue-800 border-blue-300',
            'bg-emerald-100 text-emerald-800 border-emerald-300',
          ];

          const icon = index === 0 ? (
            <Building2 className="w-6 h-6 text-amber-700" />
          ) : index === 1 ? (
            <Truck className="w-6 h-6 text-blue-700" />
          ) : (
            <Factory className="w-6 h-6 text-emerald-700" />
          );

          return (
            <div
              key={company.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow relative"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    {icon}
                  </div>
                  <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${badgeColors[index]}`}>
                    {company.type}
                  </span>
                </div>

                <div>
                  <div className="text-xs font-mono text-slate-400">Sister Company #{index + 1}</div>
                  <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                    {company.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 mt-1">
                    Established: {company.established}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {company.summary}
                </p>

                <div className="pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-700 mb-2">
                    Key Operations & Competencies:
                  </div>
                  <ul className="space-y-2 text-xs text-slate-600">
                    {company.coreLines.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">Status: {company.status}</span>
                <button
                  onClick={() => onSelectTab('products')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
                >
                  <span>View Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Synergistic Integration Box */}
      <div className="bg-slate-900 text-white rounded-2xl p-8 space-y-6">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-amber-400" />
          <h2 className="text-2xl font-bold font-display">Integrated Supply Chain Synergy</h2>
        </div>
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-4xl">
          Under the steering of Getasew Investment Group, our three sister companies operate an interlocking supply ecosystem: raw oilseeds aggregated from Ethiopian regional farms by PGM Sustainable Harvest are processed into cooking oil and feed pellets at GAIE manufacturing plants, while Weynut Trading coordinates bulk transport logistics, customs single-window clearance, and medical imports for hospital distribution.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs text-slate-300">
          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
            <span className="font-semibold text-amber-300">1. Upstream Sourcing</span>
            <p className="mt-1 text-slate-400">Direct contracts with oilseed unions in Amhara, Oromia, and Tigray regions.</p>
          </div>
          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
            <span className="font-semibold text-blue-300">2. Industrial Refining</span>
            <p className="mt-1 text-slate-400">Centrifugal edible oil processing and feed pelletizing in Kality industrial hub.</p>
          </div>
          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
            <span className="font-semibold text-emerald-300">3. Global & Domestic Trade</span>
            <p className="mt-1 text-slate-400">Port of Djibouti maritime dispatch for export crops and nationwide domestic distribution.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
