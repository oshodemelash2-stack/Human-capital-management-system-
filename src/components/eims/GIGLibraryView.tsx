import React, { useState } from 'react';
import { GIG_LIBRARY_DOCUMENTS } from '../../data/mockData';
import { LibraryDocument } from '../../types';
import atomicHabitsCover from '../../assets/images/book_atomic_habits_1796130298757.jpg';
import fourAgreementsCover from '../../assets/images/book_four_agreements_1796130299144.jpg';
import setBoundariesCover from '../../assets/images/book_set_boundaries_1796130299515.jpg';
import crucialConversationsCover from '../../assets/images/book_crucial_conversations_1796130299533.jpg';
import {
  BookOpen,
  Search,
  Download,
  CheckCircle2,
  Building2,
  Eye,
  Clock,
  Sparkles,
  BookMarked,
  X
} from 'lucide-react';

const BOOK_COVERS: Record<string, string> = {
  atomic_habits: atomicHabitsCover,
  four_agreements: fourAgreementsCover,
  set_boundaries: setBoundariesCover,
  crucial_conversations: crucialConversationsCover,
};

export const GIGLibraryView: React.FC = () => {
  const [documents, setDocuments] = useState<LibraryDocument[]>(GIG_LIBRARY_DOCUMENTS);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [previewDoc, setPreviewDoc] = useState<LibraryDocument | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});

  const categories = [
    'All',
    'Self-Help & Personal Growth',
    'Policies & Labour Law',
    'SOPs & Technical Manuals',
    'Official Forms & Templates',
    'Quality & Safety (ISO)',
    'Corporate Reports',
  ];

  const categoryLabel = (cat: string) =>
    cat === 'Self-Help & Personal Growth' ? 'Self-Help Books' : cat;

  const filteredDocs = documents.filter((doc) => {
    const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
    const q = search.toLowerCase();
    const matchesSearch =
      doc.title.toLowerCase().includes(q) ||
      doc.description.toLowerCase().includes(q) ||
      (doc.author && doc.author.toLowerCase().includes(q)) ||
      (doc.sisterCompany && doc.sisterCompany.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const bookItems = filteredDocs.filter(
    (doc) => doc.category === 'Self-Help & Personal Growth' || doc.fileFormat === 'BOOK'
  );
  const corporateDocs = filteredDocs.filter(
    (doc) => doc.category !== 'Self-Help & Personal Growth' && doc.fileFormat !== 'BOOK'
  );

  const handleDownload = (doc: LibraryDocument) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === doc.id ? { ...d, downloadCount: d.downloadCount + 1 } : d))
    );
    setToastMessage(
      doc.fileFormat === 'BOOK'
        ? `Downloading reading guide & summary: "${doc.title}"`
        : `Downloading official file: "${doc.title}" (${doc.fileFormat})`
    );
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
            Corporate Knowledge &amp; Personal Development Library
          </span>
          <h1 className="text-2xl font-bold font-display text-slate-900 mt-0.5">
            GIG Digital Library &amp; Self-Help Books
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Curated personal growth and leadership books with cover editions, alongside Ethiopian Labour Law, technical SOPs, and official company forms.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-semibold text-blue-800 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-200 tabular-nums">
            {documents.length} Library Titles
          </span>
        </div>
      </div>

      {toastMessage && (
        <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs flex items-center gap-2 border border-emerald-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search books, authors, regulations, or company documents..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-blue-600 bg-slate-50 focus:bg-white"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white font-semibold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {categoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Self-Help & Leadership Book Shelf */}
      {bookItems.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
                <BookMarked className="w-5 h-5 text-amber-600" />
                <span>Self-Help &amp; Leadership Bookshelf</span>
              </h2>
              <p className="text-xs text-slate-500">
                Recommended reading for habits, clear communication, workplace boundaries, and personal excellence
              </p>
            </div>
            <span className="text-xs text-slate-500 font-medium tabular-nums">
              {bookItems.length} Featured Books
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {bookItems.map((book) => {
              const coverSrc = book.coverImageKey ? BOOK_COVERS[book.coverImageKey] : undefined;
              const coverBroken = book.coverImageKey ? failedCovers[book.coverImageKey] : true;

              return (
                <div
                  key={book.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-blue-300 transition-colors"
                >
                  <div>
                    {/* Cover Image */}
                    <div className="aspect-[3/4] w-full bg-slate-100 relative overflow-hidden border-b border-slate-200">
                      {coverSrc && !coverBroken ? (
                        <img
                          src={coverSrc}
                          alt={`${book.title} book cover`}
                          referrerPolicy="no-referrer"
                          onError={() => {
                            if (book.coverImageKey) {
                              setFailedCovers((prev) => ({ ...prev, [book.coverImageKey!]: true }));
                            }
                          }}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-slate-800 via-blue-950 to-slate-900 p-5 flex flex-col justify-between text-white">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                            GIG Book Edition
                          </span>
                          <div>
                            <h3 className="font-display text-lg font-bold leading-snug">{book.title}</h3>
                            {book.author && (
                              <p className="text-xs text-slate-300 mt-1">by {book.author}</p>
                            )}
                          </div>
                          <BookOpen className="w-5 h-5 text-amber-400" />
                        </div>
                      )}
                    </div>

                    {/* Book Details */}
                    <div className="p-4 space-y-2">
                      <div className="flex items-center gap-2 text-[11px] text-slate-500">
                        <span className="font-semibold text-amber-700">Self-Help Book</span>
                        {book.readingTime && (
                          <>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {book.readingTime}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="font-bold font-display text-slate-900 text-sm leading-snug">
                        {book.title}
                      </h3>

                      {book.author && (
                        <p className="text-xs font-medium text-slate-600">By {book.author}</p>
                      )}

                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        {book.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(book)}
                      className="flex-1 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Summary</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(book)}
                      className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl cursor-pointer transition-colors"
                      title="Download Study Guide"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Corporate Policies, Manuals & Forms Grid */}
      {corporateDocs.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold font-display text-slate-900">
              Company Policies, Manuals &amp; Official Templates
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {corporateDocs.length} Documents
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {corporateDocs.map((doc) => {
              const formatColor =
                doc.fileFormat === 'PDF'
                  ? 'bg-red-50 text-red-700 border-red-200'
                  : doc.fileFormat === 'XLSX'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200';

              return (
                <div
                  key={doc.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-300 transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] border ${formatColor}`}>
                        {doc.fileFormat}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono tabular-nums">{doc.fileSize}</span>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">
                        {doc.category}
                      </div>
                      <h3 className="font-bold font-display text-slate-900 text-sm mt-1 leading-snug">
                        {doc.title}
                      </h3>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {doc.description}
                    </p>

                    {doc.sisterCompany && (
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 pt-1">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        <span>{doc.sisterCompany}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-mono text-[11px] tabular-nums">
                      {doc.downloadCount} Downloads
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(doc)}
                        className="p-1.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg transition-colors cursor-pointer"
                        title="Quick Preview"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload(doc)}
                        className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Download className="w-3 h-3" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {filteredDocs.length === 0 && (
        <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs">
          No books or documents found matching &ldquo;{search}&rdquo; in category &ldquo;{categoryLabel(selectedCategory)}&rdquo;.
        </div>
      )}

      {/* Book / Document Reader & Preview Modal */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-4 text-xs my-8">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3 gap-4">
              <div>
                <span className="text-[11px] font-mono font-semibold text-blue-700">
                  {previewDoc.id} · {categoryLabel(previewDoc.category)}
                </span>
                <h3 className="font-bold font-display text-slate-900 text-lg mt-0.5">
                  {previewDoc.title}
                </h3>
                {previewDoc.author && (
                  <p className="text-xs text-slate-500 mt-0.5">Author: {previewDoc.author}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              {previewDoc.coverImageKey && BOOK_COVERS[previewDoc.coverImageKey] && !failedCovers[previewDoc.coverImageKey] && (
                <div className="w-36 shrink-0 mx-auto sm:mx-0">
                  <img
                    src={BOOK_COVERS[previewDoc.coverImageKey]}
                    alt={`${previewDoc.title} cover`}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[3/4] object-cover rounded-xl border border-slate-200 shadow-xs"
                  />
                </div>
              )}

              <div className="flex-1 space-y-3">
                <div className="p-4 bg-slate-50 rounded-xl space-y-2 text-slate-700 leading-relaxed border border-slate-200/80">
                  <div className="font-semibold text-slate-900">Summary &amp; Overview</div>
                  <p>{previewDoc.description}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-[11px] text-slate-500 border-t border-slate-200">
                    <span>
                      Format: <strong className="text-slate-800">{previewDoc.fileFormat}</strong> ({previewDoc.fileSize})
                    </span>
                    {previewDoc.readingTime && (
                      <span>
                        Reading Guide: <strong className="text-slate-800">{previewDoc.readingTime}</strong>
                      </span>
                    )}
                    <span>
                      Updated: <strong className="text-slate-800">{previewDoc.updatedDate}</strong>
                    </span>
                  </div>
                </div>

                {previewDoc.keyLessons && previewDoc.keyLessons.length > 0 && (
                  <div className="p-4 bg-amber-50/70 rounded-xl border border-amber-200/80 space-y-2">
                    <div className="font-semibold text-amber-950 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>Key Takeaways for Your Daily Work</span>
                    </div>
                    <ul className="space-y-1.5 list-disc pl-4 text-slate-700">
                      {previewDoc.keyLessons.map((lesson, idx) => (
                        <li key={idx}>{lesson}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 font-medium cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  handleDownload(previewDoc);
                  setPreviewDoc(null);
                }}
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {previewDoc.fileFormat === 'BOOK' ? 'Download Summary Guide' : 'Download Official Copy'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
