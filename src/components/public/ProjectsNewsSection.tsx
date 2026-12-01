import React from 'react';
import { UPCOMING_PROJECTS, REGIONS_SERVED } from '../../data/mockData';
import { Building2, Calendar, MapPin, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';

interface ProjectsNewsSectionProps {
  onSelectTab: (tab: string) => void;
}

export const ProjectsNewsSection: React.FC<ProjectsNewsSectionProps> = ({ onSelectTab }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Strategic Horizon</span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Projects and Corporate News
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Aggressive industrial diversification in textiles, garment warehousing, animal feed production, and commercial real estate development across Ethiopia.
        </p>
      </div>

      {/* Featured News from Page 4 of PDF */}
      <section className="bg-gradient-to-r from-blue-900 via-blue-950 to-slate-900 text-white rounded-2xl p-8 sm:p-10 shadow-lg relative overflow-hidden">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Corporate Expansion News</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
            Expansion into Textile, Garment Manufacturing & Animal Feed Infrastructure
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            The company has expanded its business diversification or business engagement and is on track to establish textile, garment, and animal feeding processes, as well as receive <strong>40,000M² of land in Bahir Dar City</strong>.
          </p>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            To accomplish this, the company acquired <strong>18,000M² of land in North Shewa Tulefa woreda</strong> and constructed a <strong>more than 2,000M² garment industry warehouse in Kality, Addis Abeba</strong>.
          </p>

          <div className="pt-4 flex flex-wrap gap-4 text-xs font-mono-tabular">
            <div className="bg-white/10 px-4 py-2 rounded-lg border border-white/15">
              <span className="text-amber-400 font-bold text-lg block">40,000 M²</span>
              <span className="text-slate-300">Bahir Dar Industrial Plot</span>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-lg border border-white/15">
              <span className="text-amber-400 font-bold text-lg block">18,000 M²</span>
              <span className="text-slate-300">North Shewa Tulefa Agro-Hub</span>
            </div>
            <div className="bg-white/10 px-4 py-2 rounded-lg border border-white/15">
              <span className="text-amber-400 font-bold text-lg block">2,000+ M²</span>
              <span className="text-slate-300">Kality Garment Warehouse</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900">Current Strategic Projects</h2>
            <p className="text-xs text-slate-500">Capital projects under development by Getasew Investment Group</p>
          </div>
          <span className="text-xs font-semibold text-blue-700">3 Major Facilities</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {UPCOMING_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
                    {proj.area}
                  </span>
                  <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Active Development
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-slate-900">{proj.title}</h3>

                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{proj.location}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{proj.description}</p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 text-xs">
                <span className="font-semibold text-slate-700">Project Stage: </span>
                <span className="text-slate-600">{proj.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Real Estate & Regional Presence from Page 4 */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Real Estate Section */}
        <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-700" />
            <h3 className="text-lg font-bold font-display text-slate-900">Real-Estate Division</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Getasew Investment Group manages prime commercial properties, corporate office leases, and heavy machinery logistics compounds in Addis Ababa Bole and Kality sub-cities. We also construct industrial warehouses tailored for bonded export staging.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
            <div className="bg-white p-3 rounded-lg border border-slate-200">
              <span className="font-semibold text-slate-900 block">GIG Corporate Tower</span>
              <span className="text-slate-500 text-[11px]">Bole Sub-city, Woreda 03</span>
            </div>
            <div className="bg-white p-3 rounded-lg border border-slate-200">
              <span className="font-semibold text-slate-900 block">Kality Bonded Yard</span>
              <span className="text-slate-500 text-[11px]">&gt;2,000 M² Warehouse</span>
            </div>
          </div>
        </div>

        {/* 13 Regions Bullet List from Page 4 */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div>
            <h3 className="text-lg font-bold font-display text-slate-900">
              Regional Operations Footprint
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Active sourcing, supply chain delivery, and technical machinery operations across 13 regions:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
            {REGIONS_SERVED.map((reg) => (
              <div
                key={reg}
                className="flex items-center gap-1.5 p-2 rounded-lg bg-slate-50 border border-slate-100 text-slate-700 font-medium"
              >
                <CheckCircle className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span className="truncate">{reg}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
