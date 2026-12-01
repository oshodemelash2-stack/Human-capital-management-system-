import React from 'react';
import { COMPANY_EVENTS } from '../../data/mockData';
import { CalendarDays, MapPin, Clock, Users, Sparkles, CheckCircle } from 'lucide-react';

export const EventsView: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Corporate Life</span>
        <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
          Employees Events & Group Calendar
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Company-wide town halls, agro-export technical workshops, and inter-company athletic welfare galas (Page 9 #10)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {COMPANY_EVENTS.map((evt) => (
          <div
            key={evt.id}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded">
                  {evt.type}
                </span>
                <span className="font-mono text-slate-500 font-semibold">{evt.date}</span>
              </div>

              <h3 className="font-bold text-slate-900 font-display text-base">{evt.title}</h3>

              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>{evt.time}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{evt.location}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                {evt.description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400">By: {evt.organizer}</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>RSVP Confirmed</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
