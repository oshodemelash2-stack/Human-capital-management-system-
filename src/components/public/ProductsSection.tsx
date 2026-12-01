import React, { useState } from 'react';
import { PRODUCTS_CATALOG } from '../../data/mockData';
import { Package, Truck, Factory, Layers, Search, Check, Send, Sparkles } from 'lucide-react';

interface ProductsSectionProps {
  initialSearch?: string;
  onSelectTab: (tab: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({ initialSearch = '', onSelectTab }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'export' | 'import' | 'manufacturing' | 'services'>('all');
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedProductForInquiry, setSelectedProductForInquiry] = useState<string>('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const handleOpenInquiry = (productName: string) => {
    setSelectedProductForInquiry(productName);
    setInquiryModalOpen(true);
    setInquirySubmitted(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">Getasew Investment Group</span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Products and Services
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Comprehensive agricultural commodity exports, heavy construction machinery and medical imports, industrial manufacturing, and infrastructure support services.
        </p>
      </div>

      {/* Filter Tabs matching the 4 quadrants of Page 4 */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 pb-4">
        {[
          { id: 'all', label: 'All Products & Services' },
          { id: 'export', label: 'Export Products' },
          { id: 'import', label: 'Import Products' },
          { id: 'manufacturing', label: 'Manufacturing' },
          { id: 'services', label: 'Other Services' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-blue-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Quadrant 1: Export Products (from Page 4) */}
      {(activeTab === 'all' || activeTab === 'export') && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-amber-200/80 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-amber-100 text-amber-800 rounded-lg">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-display text-slate-900">Export Products</h2>
                <p className="text-xs text-slate-500">Premium Ethiopian agro-commodities inspected to global export standards</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
              8 Certified Lines
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCTS_CATALOG.exportProducts.map((p) => (
              <div
                key={p.name}
                className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs hover:border-amber-400 hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">{p.category}</div>
                  <h3 className="text-base font-bold text-slate-900 mt-1">{p.name}</h3>
                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between border-b border-slate-100 pb-1">
                      <span className="text-slate-400">Export Grade:</span>
                      <span className="font-medium text-slate-800">{p.grade}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-1">
                      <span className="text-slate-400">Purity Spec:</span>
                      <span className="font-semibold text-emerald-700 font-mono-tabular">{p.purity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Packaging:</span>
                      <span className="font-medium text-slate-800">{p.packaging}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenInquiry(`Export: ${p.name}`)}
                  className="mt-4 w-full py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors cursor-pointer border border-amber-200 text-center"
                >
                  Request Trade Quote
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quadrant 2: Import Products (from Page 4) */}
      {(activeTab === 'all' || activeTab === 'import') && (
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between border-b border-blue-200/80 pb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-100 text-blue-800 rounded-lg">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold font-display text-slate-900">Import Products</h2>
                <p className="text-xs text-slate-500">Heavy equipment, commercial transport, and certified medical supplies</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
              5 Core Categories
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRODUCTS_CATALOG.importProducts.map((p) => (
              <div
                key={p.name}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs hover:border-blue-400 hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider">{p.purpose}</div>
                  <h3 className="text-base font-bold text-slate-900 mt-1">{p.name}</h3>
                  <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <div className="flex justify-between border-b border-slate-100 pb-1">
                      <span className="text-slate-400">Origin / Spec:</span>
                      <span className="font-medium text-slate-800">{p.origin}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Rating / Capacity:</span>
                      <span className="font-semibold text-slate-900 font-mono-tabular">{p.capacity}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenInquiry(`Import: ${p.name}`)}
                  className="mt-4 w-full py-1.5 text-xs font-semibold text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer border border-blue-200 text-center"
                >
                  Inquire Import Availability
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Quadrants 3 & 4: Manufacturing Products & Other Products/Services */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        {/* Manufacturing products */}
        {(activeTab === 'all' || activeTab === 'manufacturing') && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-emerald-200/80 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
                  <Factory className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold font-display text-slate-900">Manufacturing Products</h2>
                  <p className="text-xs text-slate-500">Domestic processing facilities across industrial zones</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {PRODUCTS_CATALOG.manufacturingProducts.map((m) => (
                <div
                  key={m.name}
                  className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs hover:border-emerald-400 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{m.name}</h3>
                    <p className="text-xs text-slate-600 mt-0.5">{m.product}</p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-2">
                      <span className="text-emerald-700 font-medium font-mono-tabular">{m.output}</span>
                      <span>·</span>
                      <span>{m.location}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleOpenInquiry(`Manufacturing: ${m.name}`)}
                    className="shrink-0 px-3 py-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-md transition-colors"
                  >
                    Wholesale Order
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Other products & services */}
        {(activeTab === 'all' || activeTab === 'services') && (
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-purple-200/80 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-100 text-purple-800 rounded-lg">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold font-display text-slate-900">Other Products & Services</h2>
                  <p className="text-xs text-slate-500">Cross-sector commercial capabilities and support</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {PRODUCTS_CATALOG.otherServices.map((s) => (
                <div
                  key={s.name}
                  className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs hover:border-purple-400 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{s.name}</h3>
                    <p className="text-xs text-slate-600 mt-0.5">{s.details}</p>
                  </div>
                  <button
                    onClick={() => handleOpenInquiry(`Service: ${s.name}`)}
                    className="shrink-0 px-3 py-1.5 text-xs font-medium text-purple-800 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-md transition-colors"
                  >
                    Contract Service
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Product Inquiry Modal */}
      {inquiryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base">Trade & Product Inquiry</h3>
              <button
                onClick={() => setInquiryModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {inquirySubmitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-slate-900">Inquiry Received</h4>
                <p className="text-xs text-slate-600">
                  Our commercial trade desk at Getasew Investment Group will respond within 24 business hours to your contact address.
                </p>
                <button
                  onClick={() => setInquiryModalOpen(false)}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setInquirySubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Product or Service Line</label>
                  <input
                    type="text"
                    value={selectedProductForInquiry}
                    readOnly
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alula Kebede"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Company / Organization</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Nile Traders Ltd"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="trade@company.com"
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Phone / WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="+251 9..."
                      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Estimated Volume or Specifications</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Specify target metric tons, delivery port (Djibouti/Modjo), or lease timeline..."
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-blue-600"
                  ></textarea>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setInquiryModalOpen(false)}
                    className="px-3 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-semibold flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Inquiry</span>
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
