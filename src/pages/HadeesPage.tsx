import React, { useState, useMemo } from 'react';
import { 
  BookOpen, Search, Copy, Check, Bookmark, 
  Radio, Play, Square, X, BookMarked
} from 'lucide-react';
import { ALL_HADEES } from '../data/hadeesData';
import { HadithItem } from '../types';
import { reciteEnglishText, stopArabicRecitation } from '../utils/arabicVoice';
import { CalligraphyBox } from '../components/CalligraphyBox';

interface HadeesPageProps {
  onNavigateHome: () => void;
  onPauseQuranAudio?: () => void;
}

export const HadeesPage: React.FC<HadeesPageProps> = ({ 
  onPauseQuranAudio 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [playingHadithId, setPlayingHadithId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('islamic_bookmarked_hadees');
      return saved ? JSON.parse(saved) : ['bukhari-1', 'bukhari-8'];
    } catch {
      return ['bukhari-1', 'bukhari-8'];
    }
  });

  const itemsPerPage = 12;

  // Filtered Hadiths by search query and bookmarks (Canonical podium removed as requested)
  const filteredHadiths = useMemo(() => {
    return (ALL_HADEES || []).filter((h) => {
      if (onlyBookmarks && !bookmarkedIds.includes(h.id)) {
        return false;
      }
      if (!searchQuery.trim()) return true;

      const q = searchQuery.trim().toLowerCase();
      return (
        h.arabicText.includes(searchQuery.trim()) ||
        (h.urduTranslation && h.urduTranslation.toLowerCase().includes(q)) ||
        h.englishTranslation.toLowerCase().includes(q) ||
        h.narrator.toLowerCase().includes(q) ||
        h.reference.toLowerCase().includes(q) ||
        h.book.toLowerCase().includes(q) ||
        h.hadithNumber.toString().includes(q)
      );
    });
  }, [searchQuery, onlyBookmarks, bookmarkedIds]);

  // Pagination
  const totalPages = Math.ceil(filteredHadiths.length / itemsPerPage) || 1;
  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredHadiths.slice(start, start + itemsPerPage);
  }, [filteredHadiths, currentPage]);

  const handleToggleBookmark = (id: string) => {
    setBookmarkedIds(prev => {
      const next = prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id];
      try {
        localStorage.setItem('islamic_bookmarked_hadees', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  const handleCopy = (item: HadithItem) => {
    const text = `📖 ${item.book} — Hadith #${item.hadithNumber}\n\nNarrator: ${item.narrator}\n\nArabic:\n${item.arabicText}\n\nEnglish Translation:\n"${item.englishTranslation}"\n\n${item.urduTranslation ? `Urdu Translation:\n${item.urduTranslation}\n\n` : ''}Reference: ${item.reference} [Grade: ${item.grade}]\n\n— Islamic Knowledge (islamicknowledge.vercel.app)`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // English vocalization audio player with cancel capability
  const handleListenEnglish = (item: HadithItem) => {
    if (playingHadithId === item.id) {
      stopArabicRecitation();
      setPlayingHadithId(null);
      return;
    }

    if (onPauseQuranAudio) {
      onPauseQuranAudio();
    }

    setPlayingHadithId(item.id);

    const textToRecite = `${item.book}, Hadith ${item.hadithNumber}. Narrated by ${item.narrator}. ${item.englishTranslation}`;
    reciteEnglishText(
      textToRecite,
      () => setPlayingHadithId(item.id),
      () => setPlayingHadithId(null),
      () => setPlayingHadithId(null)
    );
  };

  const handleCancelRecitation = () => {
    stopArabicRecitation();
    setPlayingHadithId(null);
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      
      {/* Top Bismillah Calligraphy & Header */}
      <section className="text-center space-y-4 pt-2">
        <CalligraphyBox
          arabic="بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ"
          english="Bismillah ir-Rahman ir-Rahim"
          translation="In the name of Allah, the Entirely Merciful, the Especially Merciful"
          size="md"
        />

        <div className="space-y-2 mt-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold backdrop-blur-md">
            <BookMarked className="w-3.5 h-3.5 text-amber-400" />
            <span>Authentic Prophetic Traditions • English Audio Recitation</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Authentic <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-teal-300">Hadith Library</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Read verified Prophetic sayings with scholarly references, English translation, and audio recitation.
          </p>
        </div>

        {/* Floating Active Recitation Indicator with Cancel Button */}
        {playingHadithId && (
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-amber-500/15 border border-amber-400/50 text-amber-300 text-xs animate-pulse shadow-xl">
            <Radio className="w-4 h-4 animate-spin text-amber-400" />
            <span className="font-semibold">
              Reciting Hadith Audio...
            </span>
            <button
              id="cancel-hadith-audio-top-btn"
              onClick={handleCancelRecitation}
              className="flex items-center gap-1 px-3 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] transition shadow-md"
              title="Cancel audio playback"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
          </div>
        )}
      </section>

      {/* Search & Saved Bookmarks Bar */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 max-w-3xl mx-auto">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
            <input
              id="hadith-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search Hadith by topic, narrator, number, keyword or book..."
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-slate-100 text-xs sm:text-sm placeholder-slate-500 shadow-xl transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs font-mono px-2 py-1 bg-slate-800 rounded-lg"
              >
                Clear
              </button>
            )}
          </div>

          <button
            onClick={() => {
              setOnlyBookmarks(!onlyBookmarks);
              setCurrentPage(1);
            }}
            className={`flex items-center gap-2 px-5 py-3.5 rounded-2xl text-xs font-bold transition whitespace-nowrap border ${
              onlyBookmarks
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900/80 hover:bg-slate-800/80 text-slate-300 border-slate-800'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${onlyBookmarks ? 'fill-slate-950' : ''}`} />
            <span>Saved ({bookmarkedIds.length})</span>
          </button>
        </div>
      </section>

      {/* Hadith Cards Feed */}
      <section className="space-y-6">
        {currentItems.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl bg-slate-900/50 border border-slate-800 space-y-4 max-w-md mx-auto">
            <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-white">No Hadiths Found</h3>
            <p className="text-xs text-slate-400">
              No matching traditions found for &quot;{searchQuery}&quot;.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setOnlyBookmarks(false);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {currentItems.map((item) => {
              const isBookmarked = bookmarkedIds.includes(item.id);
              const isPlayingThis = playingHadithId === item.id;

              return (
                <article
                  key={item.id}
                  id={`hadith-card-${item.id}`}
                  className={`p-6 sm:p-7 rounded-3xl transition-all duration-300 space-y-5 border ${
                    isPlayingThis
                      ? 'bg-slate-900/95 border-amber-400/60 shadow-2xl shadow-amber-500/10 ring-2 ring-amber-400/20'
                      : 'bg-slate-900/80 hover:bg-slate-900/95 border-slate-800 hover:border-emerald-500/40 shadow-lg'
                  }`}
                >
                  {/* Top Bar: Book, Hadith #, Grade & Bookmark */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-bold text-xs">
                        {item.book}
                      </span>
                      <span className="px-2.5 py-1 rounded-xl bg-slate-800 text-slate-300 font-mono text-xs font-semibold">
                        Hadith #{item.hadithNumber}
                      </span>
                      <span className="px-2.5 py-1 rounded-xl bg-amber-950/60 border border-amber-500/30 text-amber-300 font-medium text-xs">
                        {item.grade}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleBookmark(item.id)}
                        className={`p-2 rounded-xl border transition ${
                          isBookmarked
                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-300'
                            : 'bg-slate-800/80 border-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        title={isBookmarked ? 'Remove bookmark' : 'Bookmark this Hadith'}
                      >
                        <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Narrator */}
                  <div className="text-xs text-amber-400/90 font-medium">
                    Narrated by: <span className="text-white font-semibold">{item.narrator}</span>
                  </div>

                  {/* Arabic Calligraphy Banner Styled with Meaning */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-[#061214]/90 border border-emerald-500/30 text-right space-y-2">
                    <p 
                      className="font-arabic text-amber-300 font-bold text-xl sm:text-2xl leading-loose select-text"
                      dir="rtl"
                      style={{ textShadow: '0 2px 12px rgba(251, 191, 36, 0.3)' }}
                    >
                      {item.arabicText}
                    </p>
                    <div 
                      className="text-xs text-teal-300 font-serif italic text-left select-text"
                      style={{ fontFamily: "'Cinzel', 'Playfair Display', Georgia, serif" }}
                    >
                      {item.book} • Hadith #{item.hadithNumber}
                    </div>
                  </div>

                  {/* English Translation */}
                  <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-300">
                      English Translation:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
                      &quot;{item.englishTranslation}&quot;
                    </p>
                  </div>

                  {/* Urdu Translation */}
                  {item.urduTranslation && (
                    <div className="p-4 rounded-2xl bg-slate-950/50 border border-slate-800 space-y-1 text-right" dir="rtl">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-amber-400 font-sans">
                        اردو ترجمہ:
                      </span>
                      <p className="text-xs sm:text-sm text-slate-200 font-medium font-urdu leading-relaxed">
                        {item.urduTranslation}
                      </p>
                    </div>
                  )}

                  {/* Action Controls: Listen English Audio + Cancel + Copy */}
                  <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        id={`listen-hadith-english-${item.id}`}
                        onClick={() => handleListenEnglish(item)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition shadow-md active:scale-95 ${
                          isPlayingThis
                            ? 'bg-amber-400 text-slate-950 shadow-amber-400/20'
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20'
                        }`}
                      >
                        {isPlayingThis ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
                            <span>Stop Audio</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-white text-white" />
                            <span>Listen English Audio</span>
                          </>
                        )}
                      </button>

                      {/* Cancel Button when playing */}
                      {isPlayingThis && (
                        <button
                          id={`cancel-hadith-${item.id}`}
                          onClick={handleCancelRecitation}
                          className="flex items-center gap-1 px-3 py-2 rounded-xl bg-red-950/60 hover:bg-red-900 border border-red-500/40 text-red-300 text-xs font-semibold transition"
                          title="Cancel Audio"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => handleCopy(item)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 transition"
                      title="Copy Hadith"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                </article>
              );
            })}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-6">
            <button
              onClick={() => {
                setCurrentPage(prev => Math.max(1, prev - 1));
                window.scrollTo({ top: 300, behavior: 'smooth' });
              }}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              Previous
            </button>

            <span className="px-4 py-2 text-xs text-slate-400 font-mono">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => {
                setCurrentPage(prev => Math.min(totalPages, prev + 1));
                window.scrollTo({ top: 300, behavior: 'smooth' });
              }}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              Next
            </button>
          </div>
        )}
      </section>

    </div>
  );
};
