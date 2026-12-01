import React, { useState } from 'react';
import { GIGLogo } from './GIGLogo';
import { REGIONS_SERVED } from '../../data/mockData';
import { Search, Globe, MapPin, LogIn, Menu, X, Building2 } from 'lucide-react';

interface PublicHeaderProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onOpenLogin: () => void;
  selectedRegion: string;
  onSelectRegion: (region: string) => void;
  selectedLang: string;
  onSelectLang: (lang: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  currentTab,
  onSelectTab,
  onOpenLogin,
  selectedRegion,
  onSelectRegion,
  selectedLang,
  onSelectLang,
  searchQuery,
  onSearchChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showRegionDropdown, setShowRegionDropdown] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products' },
    { id: 'companies', label: 'Group Companies' },
    { id: 'projects', label: 'Projects' },
    { id: 'news', label: 'News' },
    { id: 'vacancy', label: 'Vacancy' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (id: string) => {
    onSelectTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Utility Bar (Exact blue ribbon from page 1: Choose Region | select language | search product) */}
      <div className="bg-[#1e40af] text-white text-xs px-4 sm:px-8 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-amber-300" />
            <span className="font-semibold tracking-wide">Getasew Investment Group (GIG)</span>
            <span className="hidden md:inline text-blue-200">|</span>
            <span className="hidden md:inline text-blue-200">Ethiopian Trade & Industrial Conglomerate</span>
          </div>

          <div className="flex items-center gap-4 ml-auto">
            {/* Region Selector */}
            <div className="relative">
              <button
                onClick={() => setShowRegionDropdown(!showRegionDropdown)}
                className="flex items-center gap-1.5 hover:text-amber-300 transition-colors cursor-pointer py-0.5"
              >
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                <span className="truncate max-w-[140px]">
                  {selectedRegion ? selectedRegion : 'Choose Region'}
                </span>
                <span className="text-[10px]">▼</span>
              </button>

              {showRegionDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white text-slate-800 rounded-lg shadow-xl border border-slate-200 py-1 z-50 max-h-64 overflow-y-auto">
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    Select Ethiopian Region
                  </div>
                  {REGIONS_SERVED.map((reg) => (
                    <button
                      key={reg}
                      onClick={() => {
                        onSelectRegion(reg);
                        setShowRegionDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs hover:bg-blue-50 transition-colors flex items-center justify-between ${
                        selectedRegion === reg ? 'font-semibold text-blue-700 bg-blue-50/60' : 'text-slate-700'
                      }`}
                    >
                      <span>{reg}</span>
                      {selectedRegion === reg && <span className="text-blue-600">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="text-blue-300">|</span>

            {/* Language Selector */}
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-amber-300" />
              <select
                value={selectedLang}
                onChange={(e) => onSelectLang(e.target.value)}
                className="bg-transparent text-white text-xs cursor-pointer focus:outline-hidden hover:text-amber-200"
              >
                <option value="EN" className="text-slate-900">EN (English)</option>
                <option value="AM" className="text-slate-900">አማ (Amharic)</option>
                <option value="OR" className="text-slate-900">ORO (Oromiffa)</option>
              </select>
            </div>

            <span className="hidden sm:inline text-blue-300">|</span>

            {/* Product Search Bar */}
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="search product..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="bg-white/10 hover:bg-white/20 focus:bg-white focus:text-slate-900 text-white placeholder-blue-200 focus:placeholder-slate-400 text-xs rounded-md pl-7 pr-3 py-1 transition-all w-36 focus:w-52 focus:outline-hidden"
              />
              <Search className="w-3.5 h-3.5 text-blue-200 absolute left-2 top-1.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Corporate Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Lockup */}
        <button onClick={() => handleNavClick('home')} className="cursor-pointer text-left">
          <GIGLogo size="md" />
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                currentTab === item.id
                  ? 'text-blue-700 bg-blue-50/80 font-semibold'
                  : 'text-slate-700 hover:text-blue-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Button: EIMS Login */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenLogin}
            className="flex items-center gap-2 bg-[#1e40af] hover:bg-[#1d4ed8] text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-xs hover:shadow-sm cursor-pointer whitespace-nowrap"
          >
            <LogIn className="w-4 h-4" />
            <span>Login to EIMS</span>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
          <div className="mb-3">
            <input
              type="text"
              placeholder="Search export/import products..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-800"
            />
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-3 py-2 text-sm rounded-md ${
                currentTab === item.id
                  ? 'bg-blue-50 text-blue-700 font-semibold'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
