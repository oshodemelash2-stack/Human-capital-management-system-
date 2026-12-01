import React from 'react';
import { CORE_VALUES } from '../../data/mockData';
import { Shield, Target, Compass, Award, Users } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Getasew Investment Group</span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          About Us
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Established in February 2003 E.C., Getasew Investment Group is committed to industrializing Ethiopian agricultural value chains, delivering reliable import goods, and nurturing nationwide economic growth.
        </p>
      </div>

      {/* Mission & Vision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs space-y-4 relative overflow-hidden">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Strategic Purpose</span>
            <h2 className="text-2xl font-bold font-display text-slate-900 mt-1">Our Mission</h2>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed">
            To sustainably connect Ethiopian agricultural farmers and cooperatives to high-value global export markets, while providing dependable industrial machinery, high-grade edible oils, essential pharmaceuticals, and real estate infrastructure that elevate standards of living and foster national industrialization.
          </p>
          <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              <span>Delivering premium export commodities meeting strict international phytosanitary standards.</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              <span>Supplying critical medical hospital equipment and WHO-standard human pharmaceuticals.</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              <span>Empowering over 500+ direct employees with continuous skill and career advancement.</span>
            </li>
          </ul>
        </div>

        {/* Vision */}
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs space-y-4 relative overflow-hidden">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">Future Horizon</span>
            <h2 className="text-2xl font-bold font-display text-slate-900 mt-1">Our Vision</h2>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed">
            To become East Africa's most trustworthy and diversified multi-sector investment conglomerate, recognized across the globe for agricultural export excellence, modern manufacturing automation, and ethical corporate governance.
          </p>
          <ul className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              <span>Expanding agro-industrial footprint with the 40,000 M² Bahir Dar Textile and Animal Feed project.</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              <span>Becoming a top-tier regional supplier of refined cooking oil through our Kality Top Edible Oil plant.</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
              <span>Building resilient digital systems for transparent employee governance and supply chain integrity.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Values (Page 3 of PDF: 11 Values) */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Guiding Principles</span>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">Our Core Values</h2>
            <p className="text-xs text-slate-500 mt-1">The 11 core cultural and operational pillars shaping Getasew Investment Group</p>
          </div>
          <div className="text-xs text-slate-400 font-medium">Group Code of Ethics & Conduct</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CORE_VALUES.map((val, idx) => (
            <div key={val.name} className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-2xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-blue-700">0{idx + 1}.</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider">Group Principle</span>
              </div>
              <h3 className="font-display text-base font-bold text-slate-900">{val.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Leadership Section from Page 3: CEO | GENERAL MANAGER | DEPUTY GENERAL MANAGER */}
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Executive Governance</span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">Our Leadership</h2>
          <p className="text-xs text-slate-500">Experienced executive steering committee guiding strategic expansion</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* CEO */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-center space-y-4 shadow-2xs hover:shadow-md transition-shadow">
            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-amber-500/40 bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
                alt="Getasew Ayalew - CEO"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700">CEO & Founder</div>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5">Ato Getasew Ayalew</h3>
              <p className="text-xs text-slate-500 mt-1">Founder & Executive Chairman, Getasew Investment Group</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Visionary entrepreneur who founded Getasew Ayalew Import & Export in 2003 E.C. and steered its diversification into manufacturing, agro-processing, and real estate.
            </p>
          </div>

          {/* GENERAL MANAGER */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-center space-y-4 shadow-2xs hover:shadow-md transition-shadow">
            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-blue-500/40 bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
                alt="General Manager"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">General Manager</div>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5">Eng. Solomon Desta</h3>
              <p className="text-xs text-slate-500 mt-1">General Operations & Technical Director</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Oversees technical infrastructure, machinery leasing fleet, refinery factory efficiency, and cross-border transport logistics.
            </p>
          </div>

          {/* DEPUTY GENERAL MANAGER */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-center space-y-4 shadow-2xs hover:shadow-md transition-shadow">
            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-emerald-500/40 bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
                alt="Deputy General Manager"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Deputy General Manager</div>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5">W/ro Selamawit Tadesse</h3>
              <p className="text-xs text-slate-500 mt-1">Corporate Administration & Sister Companies Coordination</p>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Leads corporate strategy, sister company operational alignment, export regulatory compliance, and employee administration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
