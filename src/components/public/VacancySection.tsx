import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, ArrowRight, Check, Upload, DollarSign } from 'lucide-react';

export const VacancySection: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const vacancies = [
    {
      id: 'VAC-01',
      title: 'Senior Agro-Export Logistics Coordinator',
      company: 'Getasew Ayalew Import and Export',
      location: 'Addis Ababa (with travel to Modjo Dry Port)',
      type: 'Full-Time · Permanent',
      deadline: 'October 30, 2026',
      salary: 'Competitive Group Grade VII + Bonus',
      requirements: [
        'Degree in Supply Chain, International Trade, or Logistics Management',
        'Min 4 years in Ethiopian single window system & maritime freight forwarding',
        'Proven experience handling sesame seeds and pulse export manifests',
      ],
    },
    {
      id: 'VAC-02',
      title: 'Mechanical Plant Maintenance Engineer',
      company: 'PGM Sustainable Harvest Marketing PLC',
      location: 'Kality Edible Oil & Feed Refinery, Addis Ababa',
      type: 'Full-Time · Permanent',
      deadline: 'November 05, 2026',
      salary: 'Grade VIII Engineering Scale',
      requirements: [
        'BSc in Mechanical or Industrial Engineering',
        'Min 5 years experience with industrial hydraulic presses and edible oil centrifuges',
        'Certification in Occupational Health & Safety (OHS)',
      ],
    },
    {
      id: 'VAC-03',
      title: 'Medical Devices & Hospital Equipment Sales Officer',
      company: 'Weynut Trading PLC',
      location: 'Addis Ababa & Regional Hospital Hubs',
      type: 'Full-Time · Permanent',
      deadline: 'October 25, 2026',
      salary: 'Base Salary + Performance Commission',
      requirements: [
        'Biomedical Engineering or Pharmacy degree',
        'Experience liaising with Ethiopian Ministry of Health and private referral hospitals',
        'Strong technical presentation and tender documentation skills',
      ],
    },
    {
      id: 'VAC-04',
      title: 'Regional Agronomist - Oilseed Contract Farming',
      company: 'Getasew Investment Group',
      location: 'Bahir Dar Hub, Amhara Region',
      type: 'Full-Time · Permanent',
      deadline: 'November 12, 2026',
      salary: 'Grade VI + Field Hardship Allowance',
      requirements: [
        'BSc in Plant Science, Agronomy, or Agricultural Economics',
        'Familiarity with contract farming models and sesame/soybean seed multiplication',
        'Fluency in Amharic and regional languages',
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Careers at GIG</span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Career Opportunities & Vacancies
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Join 500+ dedicated professionals driving agricultural value chains, industrial manufacturing, and cross-border commerce across Ethiopia.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {vacancies.map((job) => (
          <div
            key={job.id}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
                  {job.company}
                </span>
                <span className="text-slate-500 font-mono-tabular">Closes: {job.deadline}</span>
              </div>

              <h2 className="font-display text-lg font-bold text-slate-900">{job.title}</h2>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span>{job.location}</span>
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                  <span>{job.type}</span>
                </span>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Key Requirements:
                </div>
                <ul className="space-y-1 text-xs text-slate-600">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-blue-600">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{job.salary}</span>
              <button
                onClick={() => {
                  setSelectedJob(job.title);
                  setSubmitted(false);
                }}
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                Apply for Position
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Application Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-semibold text-blue-700">Application Form</span>
                <h3 className="font-bold text-slate-900 text-base">{selectedJob}</h3>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {submitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900">Application Submitted</h4>
                <p className="text-xs text-slate-600">
                  Thank you for applying to Getasew Investment Group. Our Corporate HR department will evaluate your profile and contact shortlisted candidates.
                </p>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Yonas Tadesse"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+251 9..."
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="yonas@example.com"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Current City / Region</label>
                    <input
                      type="text"
                      required
                      placeholder="Addis Ababa, Hawassa, etc."
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Upload Resume / CV (PDF / DOC)</label>
                  <div className="border border-dashed border-slate-300 rounded-xl p-4 text-center hover:bg-slate-50 cursor-pointer">
                    <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1" />
                    <span className="text-xs text-blue-700 font-semibold">Click to select CV document</span>
                    <p className="text-[10px] text-slate-400 mt-0.5">Max size 10MB (PDF, DOCX)</p>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Cover Note / Highlights</label>
                  <textarea
                    rows={2}
                    placeholder="Briefly state your years of relevant experience..."
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                  ></textarea>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="px-3 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold"
                  >
                    Submit Application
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
