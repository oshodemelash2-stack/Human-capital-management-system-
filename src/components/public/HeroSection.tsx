import React from 'react';
import { GIGLogo } from '../common/GIGLogo';
import { ArrowRight, CheckCircle2, ShieldCheck, Factory, Truck, Sparkles, Building2, MapPin } from 'lucide-react';

interface HeroSectionProps {
  onSelectTab: (tab: string) => void;
  onOpenLogin: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectTab, onOpenLogin }) => {
  return (
    <div className="space-y-16 pb-12">
      {/* Hero Showcase Section */}
      <section className="relative bg-gradient-to-b from-blue-950 via-slate-900 to-slate-900 text-white overflow-hidden pt-12 pb-20">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <img
            src="/src/assets/images/gig_corporate_headquarters_1791299393216.jpg"
            alt="GIG Corporate Headquarters"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Pioneering Ethiopian Agricultural & Industrial Excellence</span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <GIGLogo size="xl" showText={false} />
                <div>
                  <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                    Getasew Investment Group
                  </h1>
                  <p className="text-sm font-medium text-amber-400 uppercase tracking-widest mt-1">
                    Mother Company of 3 Sister Enterprises
                  </p>
                </div>
              </div>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed pt-2 max-w-2xl">
                A visionary venture bringing Ethiopian agricultural harvests to the global stage,
                scaling nationwide manufacturing, real estate development, and heavy machinery importation.
              </p>
            </div>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onSelectTab('products')}
                className="px-6 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Products & Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenLogin}
                className="px-6 py-3 rounded-lg bg-blue-700 hover:bg-blue-600 text-white font-medium text-sm transition-all shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <span>Enter Staff EIMS Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onSelectTab('companies')}
                className="px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 text-white font-medium text-sm transition-all cursor-pointer"
              >
                Sister Companies
              </button>
            </div>

            {/* Trust markers */}
            <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center gap-6 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Established Feb 22, 2003 E.C.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>13 Regional Operations</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>ISO 9001:2015 Compliant</span>
              </div>
            </div>
          </div>

          {/* Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 shadow-2xl space-y-4">
              <div className="relative rounded-xl overflow-hidden aspect-4/3 bg-slate-900">
                <img
                  src="/src/assets/images/agro_export_commodities_1791299409465.jpg"
                  alt="Ethiopian Agro-Export Commodities"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                  <div className="text-white">
                    <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider">Premium Export Line</div>
                    <div className="text-sm font-bold">Sesame Seeds, Soybeans & Green Mung</div>
                  </div>
                </div>
              </div>

              {/* 3 Sister Companies Quick Summary */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Sister Companies:</div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-700/50">
                    <span className="font-semibold text-amber-200">1. Getasew Ayalew Import & Export</span>
                    <span className="text-[11px] text-slate-400">Sole Proprietorship</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-700/50">
                    <span className="font-semibold text-blue-200">2. Weynut Trading PLC</span>
                    <span className="text-[11px] text-slate-400">Pharma & Heavy Cargo</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-700/50">
                    <span className="font-semibold text-emerald-200">3. PGM Sustainable Harvest PLC</span>
                    <span className="text-[11px] text-slate-400">Agro-Processing & Feed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "Who we are" Section (Exact Word-For-Word from Page 1 of PDF) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
          <div className="border-b border-slate-100 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">Corporate Overview</span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                Who we are
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
              <Building2 className="w-4 h-4 text-blue-600" />
              <span>Headquarters: Addis Ababa, Ethiopia · PO. Box 1111</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-slate-700 leading-relaxed text-sm sm:text-base">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-medium text-slate-900 text-lg">
                Getasew Investment Group (GIG) is the mother company that gave birth to three sister companies:
                <span className="font-bold text-blue-900"> Getasew Ayalew Import and Export</span>,
                <span className="font-bold text-blue-900"> Weynut Trading PLC</span>, and
                <span className="font-bold text-blue-900"> PGM Sustainable Harvest Marketing PLC</span>.
              </p>

              <p className="text-slate-600">
                It began as a visionary venture to bring Ethiopian agricultural products to the global stage. It has grown over time to become the corporation that it is today. GIG's current business segments include export and import, manufacturing, real estate development, farm production of oil seed, as well as importing and implementing ICT devices and software systems and other items.
              </p>

              <p className="text-slate-600">
                Getasew Ayalew Import & Export is one of leading high caliber business companies in Ethiopia. It has been able to offer its customers a comprehensive trade service tailored to the needs of each clients. Getasew Ayalew import and Export is a Sole proprietorship company which has been established February 22, 2003 E.C and it is mainly involved its business on import and export, manufacturing, real-estate, and construction machinery rental.
              </p>

              <p className="text-slate-600">
                GAIE’s mainly undertake machinery rentals, Edible Oil Manufacturing Industry, export of Soybean, Sesame and Green Mung, and imported different construction machineries, and factory raw materials and also have different projects like Real State, Plastic Industry, Farm Projects etc.
              </p>
            </div>

            {/* Quick Feature Pillars on the right */}
            <div className="lg:col-span-5 space-y-3">
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-amber-900 font-semibold text-sm">
                  <Factory className="w-4 h-4 text-amber-700" />
                  <span>Integrated Manufacturing & Processing</span>
                </div>
                <p className="text-xs text-amber-800 leading-relaxed">
                  Top Edible Oil refinery, modern animal feed pellet factories, and industrial plastic packaging operations based in Kality and Addis Ababa.
                </p>
              </div>

              <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-blue-900 font-semibold text-sm">
                  <Truck className="w-4 h-4 text-blue-700" />
                  <span>Heavy Machinery Fleet & Import Logistics</span>
                </div>
                <p className="text-xs text-blue-800 leading-relaxed">
                  Dump trucks, heavy cargo haulers, and civil construction machineries available for long-term lease and infrastructure development across Ethiopia.
                </p>
              </div>

              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>Agricultural Value Addition</span>
                </div>
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Exporting cleaned Humera/Wollega sesame seeds, defatted soybeans, green mung beans, and chickpeas to international buyers in Asia, Europe, and Middle East.
                </p>
              </div>
            </div>
          </div>

          {/* Profile Metrics Grid from Page 2 */}
          <div className="pt-8 border-t border-slate-200">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
              Our Profile & Achievements
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <div className="font-display text-3xl font-bold text-blue-800 font-mono-tabular">500+</div>
                <div className="text-xs text-slate-600 font-medium mt-1">Dedicated Employees</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <div className="font-display text-3xl font-bold text-blue-800 font-mono-tabular">12+</div>
                <div className="text-xs text-slate-600 font-medium mt-1">Years of Experience</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <div className="font-display text-3xl font-bold text-amber-600 font-mono-tabular">5+</div>
                <div className="text-xs text-slate-600 font-medium mt-1">Recognized Awards</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <div className="font-display text-3xl font-bold text-emerald-600 font-mono-tabular">ISO 9001</div>
                <div className="text-xs text-slate-600 font-medium mt-1">Certificates of Quality</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Operations Banner from Page 4 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Nationwide Reach</span>
              <h3 className="text-xl font-bold font-display mt-0.5">Operating Across 13 Regions of Ethiopia</h3>
            </div>
            <div className="text-xs text-slate-400">
              Aggregating agricultural harvests and distributing essential medicines & equipment
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            {[
              'Afar Region', 'Amhara Region', 'Benishangul-Gumuz', 'Gambela', 'Harari',
              'Oromia', 'Sidama', 'Somali', 'South West', 'Southern', 'Tigray', 'Addis Ababa', 'Dire Dawa'
            ].map((reg) => (
              <span
                key={reg}
                className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 flex items-center gap-1.5"
              >
                <MapPin className="w-3 h-3 text-amber-400" />
                <span>{reg}</span>
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
