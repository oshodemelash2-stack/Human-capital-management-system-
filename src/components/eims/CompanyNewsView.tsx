import React, { useState } from 'react';
import { CompanyNewsItem, UserProfile } from '../../types';
import { INITIAL_COMPANY_NEWS } from '../../data/mockData';
import {
  Newspaper,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  User,
  Tag,
  Eye,
  ShieldCheck,
  Lock,
  Unlock,
  AlertCircle,
  ExternalLink,
  Printer,
  X,
  Sparkles,
  Megaphone,
  Bell,
  Cpu,
  Clock,
  Layers,
  ArrowRight,
  Bookmark,
  Share2,
  Check
} from 'lucide-react';

interface CompanyNewsViewProps {
  currentUser?: UserProfile;
  isAdmin?: boolean;
  newsList?: CompanyNewsItem[];
  onUpdateNews?: (news: CompanyNewsItem[]) => void;
  onNavigateToTab?: (tabId: string) => void;
}

export const CompanyNewsView: React.FC<CompanyNewsViewProps> = ({
  currentUser = {
    id: 'GIG-EMP-2089',
    fullName: 'Amanuel Demelash',
    email: 'amanueldem17@gmail.com',
    role: 'IT_MANAGER',
    department: 'Information Technology & Systems',
    position: 'IT Manager & System Administrator'
  } as UserProfile,
  isAdmin = false,
  newsList: externalNews,
  onUpdateNews,
  onNavigateToTab
}) => {
  const [news, setNews] = useState<CompanyNewsItem[]>(externalNews || INITIAL_COMPANY_NEWS);
  const [selectedNews, setSelectedNews] = useState<CompanyNewsItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [scopeFilter, setScopeFilter] = useState<'ALL' | 'Internal News' | 'External News'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [priorityFilter, setPriorityFilter] = useState<string>('ALL');
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  // Acknowledged news tracking in local session
  const [acknowledgedNewsIds, setAcknowledgedNewsIds] = useState<string[]>([
    'NEWS-2026-001',
    'NEWS-2026-002'
  ]);

  // Requirement: "insert about news is only by IT manager but after published make visibel to all emplsoyes"
  const isITManager =
    currentUser.role === 'IT_MANAGER' ||
    currentUser.email === 'amanueldem17@gmail.com' ||
    (currentUser.position && currentUser.position.toLowerCase().includes('it manager'));

  // Modal State for Inserting News
  const [isInsertModalOpen, setIsInsertModalOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formHeadline, setFormHeadline] = useState('');
  const [formNewsScope, setFormNewsScope] = useState<'Internal News' | 'External News'>('Internal News');
  const [formCategory, setFormCategory] = useState<CompanyNewsItem['category']>('Company Internal News');
  const [formPriority, setFormPriority] = useState<CompanyNewsItem['priority']>('High Importance');
  const [formTargetAudience, setFormTargetAudience] = useState<CompanyNewsItem['targetAudience']>('All Employees');
  const [formSourceRef, setFormSourceRef] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formTagsRaw, setFormTagsRaw] = useState('EIMS, CompanyUpdate, Workforce');
  const [formAttachmentsRaw, setFormAttachmentsRaw] = useState('Official_Circular_2026.pdf (1.2 MB)');

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 4500);
  };

  const handleUpdateNewsList = (newList: CompanyNewsItem[]) => {
    setNews(newList);
    if (onUpdateNews) {
      onUpdateNews(newList);
    }
  };

  // Insert News (Strictly IT Manager)
  const handlePublishNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isITManager) {
      showToast('Action Denied: Inserting news is authorized strictly for the IT Manager.');
      return;
    }

    if (!formTitle.trim() || !formHeadline.trim() || !formContent.trim()) {
      return;
    }

    const tags = formTagsRaw
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const attachments = formAttachmentsRaw
      .split('\n')
      .map((att) => att.trim())
      .filter(Boolean)
      .map((att) => ({ name: att, size: '1.2 MB' }));

    const newArticle: CompanyNewsItem = {
      id: `NEWS-${Date.now().toString().slice(-4)}`,
      title: formTitle,
      headlineSummary: formHeadline,
      content: formContent,
      newsScope: formNewsScope,
      category: formCategory,
      priority: formPriority,
      publishedAt: new Date().toISOString().slice(0, 10),
      authorName: currentUser.fullName || 'Amanuel Demelash',
      authorTitle: currentUser.position || 'IT Manager & System Administrator',
      authorRole: 'IT_MANAGER',
      publishedByITManagerOnly: true,
      targetAudience: formTargetAudience,
      readCount: 1,
      featured: formPriority === 'Critical Broadcast',
      tags: tags.length > 0 ? tags : ['CompanyUpdate'],
      attachments: attachments.length > 0 ? attachments : undefined,
      acknowledgedByEmployeeIds: [currentUser.id],
      sourceReference: formSourceRef.trim() || undefined
    };

    const updated = [newArticle, ...news];
    handleUpdateNewsList(updated);
    setIsInsertModalOpen(false);

    // Reset Form
    setFormTitle('');
    setFormHeadline('');
    setFormContent('');
    setFormSourceRef('');
    showToast(`Successfully published ${formNewsScope} dispatch: "${newArticle.title}"! Visible to all employees.`);
  };

  // Toggle Employee Acknowledgment
  const handleToggleAcknowledge = (newsId: string) => {
    if (acknowledgedNewsIds.includes(newsId)) {
      setAcknowledgedNewsIds(acknowledgedNewsIds.filter((id) => id !== newsId));
      showToast('Acknowledgment removed.');
    } else {
      setAcknowledgedNewsIds([...acknowledgedNewsIds, newsId]);
      showToast('Official employee acknowledgment recorded in compliance audit log.');
    }
  };

  // Filtered News Dispatches
  const filteredNews = news.filter((item) => {
    const matchesScope = scopeFilter === 'ALL' || item.newsScope === scopeFilter;
    const matchesCategory = categoryFilter === 'ALL' || item.category === categoryFilter;
    const matchesPriority = priorityFilter === 'ALL' || item.priority === priorityFilter;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.headlineSummary.toLowerCase().includes(query) ||
      item.content.toLowerCase().includes(query) ||
      item.tags.some((t) => t.toLowerCase().includes(query));

    return matchesScope && matchesCategory && matchesPriority && matchesSearch;
  });

  const featuredArticle = news.find((n) => n.featured) || news[0];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-blue-500/10 to-transparent pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 flex items-center gap-1.5 font-mono">
                <Newspaper className="w-3.5 h-3.5" />
                <span>GIG News · Ethiopia Business Desk</span>
              </span>
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                Ethiopian Economy, Trade &amp; Corporate Updates
              </span>
              <span
                className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border flex items-center gap-1 ${
                  isITManager
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30'
                    : 'bg-slate-800 text-slate-300 border-slate-700'
                }`}
              >
                {isITManager ? <Cpu className="w-3 h-3 text-cyan-400" /> : <Lock className="w-3 h-3 text-slate-400" />}
                <span>
                  {isITManager
                    ? 'Publisher: IT Manager'
                    : 'Published by IT Manager · Visible to All Staff'}
                </span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black font-display text-white tracking-tight flex items-center gap-2.5">
              <Megaphone className="w-8 h-8 text-amber-400" />
              <span>GIG Business News &amp; Ethiopia Market Briefings</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Curated Ethiopian business news, National Bank of Ethiopia (NBE) directives, customs &amp; export regulations, tax compliance updates, and GIG commercial milestones. <strong>Published by the IT Manager</strong> and visible to all employees.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isITManager ? (
              <button
                type="button"
                onClick={() => setIsInsertModalOpen(true)}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/20 transition-all hover:scale-102"
              >
                <Plus className="w-4 h-4" />
                <span>Publish Ethiopian Business News</span>
              </button>
            ) : (
              <div className="p-3 bg-white/10 rounded-2xl border border-white/15 text-xs text-slate-300 flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-[11px]">
                  Publishing Mandate: <strong>IT Manager Only</strong>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Quick KPI stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10 text-xs">
          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <div className="text-[10px] text-slate-400 uppercase font-mono">Total Business Briefings</div>
            <div className="text-xl font-bold text-white font-mono mt-0.5">{news.length} Articles</div>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <div className="text-[10px] text-amber-300 uppercase font-mono">Ethiopia Economy &amp; Trade</div>
            <div className="text-xl font-bold text-amber-400 font-mono mt-0.5">
              {news.filter((n) => n.newsScope === 'External News').length} Briefs
            </div>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <div className="text-[10px] text-cyan-300 uppercase font-mono">GIG Business Milestones</div>
            <div className="text-xl font-bold text-cyan-400 font-mono mt-0.5">
              {news.filter((n) => n.newsScope === 'Internal News').length} Updates
            </div>
          </div>
          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <div className="text-[10px] text-emerald-300 uppercase font-mono">High Priority Alerts</div>
            <div className="text-xl font-bold text-emerald-400 font-mono mt-0.5">
              {news.filter((n) => n.priority === 'Critical Broadcast' || n.priority === 'High Importance').length} Briefs
            </div>
          </div>
        </div>

        {feedbackToast && (
          <div className="mt-4 p-3.5 bg-emerald-500/20 border border-emerald-400/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-semibold">{feedbackToast}</span>
          </div>
        )}
      </div>

      {/* Featured Headline Banner */}
      {featuredArticle && (
        <div
          onClick={() => setSelectedNews(featuredArticle)}
          className="bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-7 rounded-3xl shadow-lg border border-blue-700/50 cursor-pointer hover:border-blue-400 transition-all group relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold uppercase tracking-wider font-mono flex items-center gap-1 shadow-xs">
                  <Sparkles className="w-3 h-3" />
                  <span>{featuredArticle.priority}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/30 text-blue-200 border border-blue-400/30 text-[10px] font-bold">
                  {featuredArticle.category}
                </span>
                <span className="text-[11px] text-slate-300 font-mono">
                  {featuredArticle.publishedAt} · Published by IT Manager
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black font-display text-white group-hover:text-amber-300 transition-colors leading-snug">
                {featuredArticle.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 line-clamp-2 leading-relaxed">
                {featuredArticle.headlineSummary}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-2 self-start md:self-center">
              <span className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors border border-white/20">
                <span>Read Full Dispatch</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Scope Switcher (Internal News vs External News) + Filter Bar */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {([
              { id: 'ALL', label: `All Ethiopia Business News (${news.length})` },
              { id: 'External News', label: `Ethiopia Economy & Policy (${news.filter((n) => n.newsScope === 'External News').length})` },
              { id: 'Internal News', label: `GIG Business Updates (${news.filter((n) => n.newsScope === 'Internal News').length})` },
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScopeFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs cursor-pointer transition-colors ${
                  scopeFilter === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative sm:w-64">
            <input
              type="text"
              placeholder="Search Ethiopian business news..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-xl text-xs bg-slate-50 focus:bg-white focus:outline-blue-600"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-500 font-bold mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>Topic:</span>
          </span>
          {[
            { id: 'ALL', label: 'All Business Topics' },
            { id: 'External Industry & Trade News', label: 'Ethiopia Economy, Trade & Policy' },
            { id: 'Company Internal News', label: 'GIG Business Milestones' },
            { id: 'Employee Information & Policy', label: 'Business Compliance & Tax' },
            { id: 'Operational Milestone', label: 'Industrial & Logistics Growth' }
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer text-xs ${
                categoryFilter === cat.id
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredNews.map((item) => {
          const isAck = acknowledgedNewsIds.includes(item.id);

          return (
            <div
              key={item.id}
              onClick={() => setSelectedNews(item)}
              className="bg-white rounded-3xl border border-slate-200 hover:border-blue-400 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 cursor-pointer group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                      item.priority === 'Critical Broadcast'
                        ? 'bg-rose-50 text-rose-800 border-rose-200'
                        : item.priority === 'High Importance'
                        ? 'bg-amber-50 text-amber-900 border-amber-200'
                        : 'bg-blue-50 text-blue-900 border-blue-200'
                    }`}
                  >
                    {item.priority}
                  </span>

                  <span className="text-[10px] font-mono text-slate-400">{item.publishedAt}</span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded font-mono ${
                        item.newsScope === 'External News'
                          ? 'bg-indigo-100 text-indigo-900'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.newsScope}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 font-mono truncate">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-bold font-display text-slate-900 text-base leading-snug group-hover:text-blue-900 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {item.headlineSummary}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap items-center gap-1 pt-1">
                  {item.tags.map((t) => (
                    <span key={t} className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1.5 truncate">
                  <Cpu className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                  <span className="truncate text-[11px] font-semibold text-slate-700">{item.authorName}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {isAck && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span>Read</span>
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedNews(item);
                    }}
                    className="p-1.5 bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-900 rounded-lg"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* =========================================================================
          MODAL 1: FULL ARTICLE READER & EMPLOYEE ACKNOWLEDGMENT
          ========================================================================= */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 space-y-5 my-6 max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4 shrink-0 gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 font-mono">
                    {selectedNews.category}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                      selectedNews.priority === 'Critical Broadcast'
                        ? 'bg-rose-50 text-rose-800 border-rose-200'
                        : 'bg-amber-50 text-amber-900 border-amber-200'
                    }`}
                  >
                    {selectedNews.priority}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Published: {selectedNews.publishedAt}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 mt-1">
                  {selectedNews.title}
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  Official Dispatch Target: <strong>{selectedNews.targetAudience}</strong>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Author Credential Card */}
            <div className="p-3.5 bg-blue-50/70 rounded-2xl border border-blue-200/80 flex items-center justify-between text-xs text-blue-950 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-900 text-white flex items-center justify-center font-bold">
                  <Cpu className="w-4 h-4 text-cyan-300" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <strong className="text-slate-900">{selectedNews.authorName}</strong>
                    <span className="text-[10px] font-bold px-2 py-0.2 rounded bg-cyan-100 text-cyan-900 border border-cyan-200">
                      Verified Publisher
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-600 block">{selectedNews.authorTitle}</span>
                </div>
              </div>

              <div className="text-right font-mono text-[11px] text-slate-500 hidden sm:block">
                <span>Ref Code: {selectedNews.id}</span>
                <span className="block text-[10px] text-emerald-700 font-bold">Visible to All Employees</span>
              </div>
            </div>

            {/* Content Body */}
            <div className="space-y-4 overflow-y-auto pr-1 text-xs text-slate-700 leading-relaxed flex-1">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 font-medium text-slate-900 text-xs italic">
                "{selectedNews.headlineSummary}"
              </div>

              <div className="space-y-3 whitespace-pre-line text-slate-800 text-xs leading-relaxed font-sans">
                {selectedNews.content}
              </div>

              {selectedNews.attachments && selectedNews.attachments.length > 0 && (
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px] font-mono block">
                    Official Document Attachments:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedNews.attachments.map((att, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 bg-white rounded-xl border border-slate-200 flex items-center justify-between"
                      >
                        <div className="truncate">
                          <span className="font-bold text-slate-800 text-[11px] block truncate">
                            {att.name}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">{att.size}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => showToast(`Downloading ${att.name}...`)}
                          className="px-2 py-1 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-[10px] font-bold"
                        >
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleAcknowledge(selectedNews.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                    acknowledgedNewsIds.includes(selectedNews.id)
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-blue-900 hover:bg-blue-800 text-white shadow-xs'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {acknowledgedNewsIds.includes(selectedNews.id)
                      ? '✓ Acknowledged by You'
                      : 'Acknowledge & Mark Read'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Bulletin</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl text-xs cursor-pointer"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: INSERT COMPANY NEWS (STRICTLY IT MANAGER ONLY)
          ========================================================================= */}
      {isInsertModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 my-8 max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-cyan-100 text-cyan-900 flex items-center justify-center font-bold">
                  <Cpu className="w-5 h-5 text-cyan-700" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Publish Ethiopian Business News</h3>
                  <p className="text-[11px] text-slate-500 font-mono">
                    Authorized for IT Manager · Visible to all employees after publishing
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsInsertModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePublishNews} className="space-y-3.5 text-xs overflow-y-auto pr-1 flex-1">
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Business News Headline *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. National Bank of Ethiopia Updates Commercial Export Credit Rules"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-semibold"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Summary (1–2 sentences on why it matters for business in Ethiopia) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={formHeadline}
                  onChange={(e) => setFormHeadline(e.target.value)}
                  placeholder="Brief summary of the Ethiopian business impact..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-normal"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">News Scope *</label>
                  <select
                    value={formNewsScope}
                    onChange={(e) => {
                      const val = e.target.value as 'Internal News' | 'External News';
                      setFormNewsScope(val);
                      if (val === 'External News') setFormCategory('External Industry & Trade News');
                      else setFormCategory('Company Internal News');
                    }}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white font-medium"
                  >
                    <option value="External News">Ethiopia Economy &amp; Policy News</option>
                    <option value="Internal News">GIG Ethiopia Business Update</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Category *</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white font-medium"
                  >
                    <option value="Company Internal News">Company Internal News</option>
                    <option value="External Industry & Trade News">External Industry &amp; Trade News</option>
                    <option value="Employee Information & Policy">Employee Information &amp; Policy</option>
                    <option value="IT & Systems Broadcast">IT &amp; Systems Broadcast</option>
                    <option value="Operational Milestone">Operational Milestone</option>
                    <option value="Staff Recognition & Welfare">Staff Recognition &amp; Welfare</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Priority Level *</label>
                  <select
                    value={formPriority}
                    onChange={(e) => setFormPriority(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white font-medium"
                  >
                    <option value="Critical Broadcast">Critical Broadcast (Urgent)</option>
                    <option value="High Importance">High Importance</option>
                    <option value="General Announcement">General Announcement</option>
                    <option value="Informational">Informational</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Target Audience</label>
                  <select
                    value={formTargetAudience}
                    onChange={(e) => setFormTargetAudience(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-white font-medium"
                  >
                    <option value="All Employees">All Employees (HQ &amp; Regional Hubs)</option>
                    <option value="Addis Ababa Staff">Addis Ababa Staff</option>
                    <option value="Regional Hubs">Regional Hubs Only</option>
                    <option value="Department Managers">Department Managers &amp; Supervisors</option>
                  </select>
                </div>
              </div>

              {formNewsScope === 'External News' && (
                <div>
                  <label className="block text-slate-700 font-bold mb-1">External Source / Circular Reference</label>
                  <input
                    type="text"
                    value={formSourceRef}
                    onChange={(e) => setFormSourceRef(e.target.value)}
                    placeholder="e.g. Ethiopian Customs Commission / NBE Directive 2026"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
              )}

              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Full Article Body (Multi-paragraph content) *
                </label>
                <textarea
                  rows={5}
                  required
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="Draft the comprehensive announcement body..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl font-normal leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Tags (Comma-separated)</label>
                  <input
                    type="text"
                    value={formTagsRaw}
                    onChange={(e) => setFormTagsRaw(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl font-mono text-[11px]"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Author / Signatory</label>
                  <input
                    type="text"
                    disabled
                    value={`${currentUser.fullName || 'Amanuel Demelash'} (IT Manager)`}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl bg-slate-100 font-bold text-slate-700 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsInsertModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-blue-900 to-indigo-900 hover:from-blue-800 hover:to-indigo-800 text-white font-bold rounded-xl cursor-pointer shadow-md"
                >
                  Publish &amp; Broadcast to All Employees
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
