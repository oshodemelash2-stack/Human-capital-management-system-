import React from 'react';
import { UPCOMING_PROJECTS } from '../../data/mockData';
import { FolderGit2, MapPin, Building2, CheckCircle2, TrendingUp, Users } from 'lucide-react';

export const ProgramsProjectsView: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Strategic Portfolio</span>
        <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
          Group Programs & Capital Projects
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Active infrastructure, agro-industrial expansion, and facility construction across Ethiopia
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {UPCOMING_PROJECTS.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                  {p.area}
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {p.status}
                </span>
              </div>

              <h3 className="font-bold text-slate-900 font-display text-base">{p.title}</h3>

              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span>{p.location}</span>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                {p.description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
              <span>Managed by Corporate Engineering</span>
              <span className="text-blue-700 font-semibold">Active</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
