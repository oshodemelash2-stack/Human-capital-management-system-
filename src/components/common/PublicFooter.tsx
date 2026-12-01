import React from 'react';
import { GIGLogo } from './GIGLogo';
import { Mail, Phone, MapPin, Clock, ShieldCheck, Award, ArrowUpRight } from 'lucide-react';

interface PublicFooterProps {
  onSelectTab: (tab: string) => void;
  onOpenLogin: () => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({ onSelectTab, onOpenLogin }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Top Banner stats from page 2 */}
      <div className="border-b border-slate-800/80 bg-slate-950/60 py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-display font-bold text-amber-400 font-mono-tabular">
              500+
            </div>
            <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">Dedicated Employees</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-display font-bold text-amber-400 font-mono-tabular">
              12+
            </div>
            <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">Years of Experience</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-display font-bold text-amber-400 font-mono-tabular">
              5+
            </div>
            <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">National & Global Awards</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-display font-bold text-emerald-400 font-mono-tabular">
              100%
            </div>
            <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">ISO & Trade Certified</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Col 1: About GIG */}
        <div className="space-y-4">
          <GIGLogo className="text-white" size="md" />
          <p className="text-xs leading-relaxed text-slate-400">
            Getasew Investment Group (GIG) is the mother company that gave birth to three sister companies:
            Getasew Ayalew Import and Export, Weynut Trading PLC, and PGM Sustainable Harvest Marketing PLC.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <span className="flex items-center gap-1.5 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Reg. 2003 E.C.</span>
            </span>
            <span className="text-slate-600">·</span>
            <span className="flex items-center gap-1.5 text-xs text-slate-300">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Ministry Certified</span>
            </span>
          </div>
        </div>

        {/* Col 2: Sister Companies */}
        <div>
          <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Group Companies</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button
                onClick={() => onSelectTab('companies')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                1. Getasew Ayalew Import and Export
              </button>
            </li>
            <li>
              <button
                onClick={() => onSelectTab('companies')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                2. Weynut Trading PLC
              </button>
            </li>
            <li>
              <button
                onClick={() => onSelectTab('companies')}
                className="text-left text-slate-400 hover:text-white transition-colors"
              >
                3. PGM Sustainable Harvest Marketing PLC
              </button>
            </li>
            <li className="pt-2">
              <button
                onClick={() => onSelectTab('projects')}
                className="text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                <span>View Bahir Dar & Kality Projects</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Navigation & Quick Links */}
        <div>
          <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Corporate Portal</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>
              <button onClick={() => onSelectTab('about')} className="hover:text-white transition-colors">
                About Mission & 11 Core Values
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('products')} className="hover:text-white transition-colors">
                Agricultural Export & Heavy Imports
              </button>
            </li>
            <li>
              <button onClick={() => onSelectTab('vacancy')} className="hover:text-white transition-colors">
                Careers & Open Vacancies
              </button>
            </li>
            <li className="pt-2">
              <button
                onClick={onOpenLogin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-700/60 hover:bg-blue-600 text-white rounded text-xs transition-colors"
              >
                <span>Staff EIMS Login</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Exact Headquarter Details from Page 2 */}
        <div>
          <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Headquarters</h4>
          <div className="space-y-2.5 text-xs text-slate-400">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-slate-300 font-medium">Headquarter:</p>
                <p>Bole Sub-city, Woreda 03, GIG Corporate Tower</p>
                <p>PO. Box: 1111, Addis Ababa, Ethiopia</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Telephone: +251 11 667 8901 / +251 91 123 4567</span>
            </div>

            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Email: info@getasewinvestment.com</span>
            </div>

            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-slate-300 font-medium">Operational Day & Hour:</p>
                <p>Mon - Fri: 8:30 AM – 5:30 PM</p>
                <p>Saturday: 8:30 AM – 12:30 PM (EAT)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© 2026 Getasew Investment Group (GIG). All rights reserved.</p>
        <p className="text-slate-400">
          Ethiopian Investment Commission & Ministry of Trade & Industry Accredited
        </p>
      </div>
    </footer>
  );
};
