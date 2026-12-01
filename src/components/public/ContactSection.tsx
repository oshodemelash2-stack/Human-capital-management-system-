import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check, Building2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Get in Touch</span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Contact Us
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Reach our corporate headquarters in Addis Ababa or connect with our regional representatives across Ethiopia.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details from Page 2 */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-8 space-y-8 shadow-md">
          <div>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Corporate Secretariat</span>
            <h2 className="text-2xl font-bold font-display text-white mt-1">Getasew Investment Group</h2>
            <p className="text-xs text-slate-400 mt-1">Mother company for GAIE, Weynut Trading, and PGM Sustainable Harvest</p>
          </div>

          <div className="space-y-6 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Headquarter / Address:</p>
                <p className="text-slate-300 text-xs mt-0.5">Bole Sub-city, Woreda 03, GIG Corporate Tower</p>
                <p className="text-amber-300 text-xs font-medium mt-0.5">PO. Box: 1111, Addis Ababa, Ethiopia</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Telephone:</p>
                <p className="text-slate-300 text-xs mt-0.5">+251 11 667 8901 (HQ Switchboard)</p>
                <p className="text-slate-300 text-xs">+251 91 123 4567 (Trade Desk)</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Email Inquiries:</p>
                <p className="text-slate-300 text-xs mt-0.5">info@getasewinvestment.com</p>
                <p className="text-slate-300 text-xs">export@getasewinvestment.com</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Operational Day & Hour:</p>
                <p className="text-slate-300 text-xs mt-0.5">Monday – Friday: 8:30 AM – 5:30 PM (EAT)</p>
                <p className="text-slate-300 text-xs">Saturday: 8:30 AM – 12:30 PM</p>
                <p className="text-slate-400 text-[11px] mt-0.5">Sunday & Public Holidays: Closed</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 text-xs text-slate-400">
            Regional branch offices in Hawassa (Sidama), Bahir Dar (Amhara), Adama (Oromia), and Mekelle (Tigray).
          </div>
        </div>

        {/* Interactive Contact Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-8 shadow-xs space-y-6">
          <div>
            <h2 className="text-xl font-bold font-display text-slate-900">Send an Official Message</h2>
            <p className="text-xs text-slate-500 mt-1">
              For export contracts, machinery leasing inquiries, or corporate partnerships
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-10 space-y-3 bg-emerald-50 rounded-xl border border-emerald-200 p-6">
              <div className="w-12 h-12 bg-emerald-200 text-emerald-800 rounded-full mx-auto flex items-center justify-center">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900">Message Delivered Successfully</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Thank you for contacting Getasew Investment Group. Your dispatch has been routed to the relevant sister company department and our secretariat will get in touch shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold"
              >
                Send Another Dispatch
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-4 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dawit Tadesse"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Organization / Enterprise</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ethiopian Trading Enterprises"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="contact@enterprise.com"
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Telephone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+251 9..."
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Subject / Target Subsidiary</label>
                <select className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600">
                  <option>General Corporate Inquiry (Getasew Investment Group)</option>
                  <option>Agro-Commodity Export (GAIE - Sesame, Soybean, Pulses)</option>
                  <option>Machinery Rental & Import (GAIE)</option>
                  <option>Pharmaceutical & Hospital Supplies (Weynut Trading PLC)</option>
                  <option>Top Edible Oil & Animal Feed (PGM Sustainable Harvest)</option>
                  <option>Real Estate & Warehouse Leasing</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Message Details</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe your inquiry, volume specifications, or proposal..."
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Official Dispatch</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
