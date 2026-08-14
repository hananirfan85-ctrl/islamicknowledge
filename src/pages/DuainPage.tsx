import React, { useState, useMemo } from 'react';
import { 
  Heart, Search, Volume2, VolumeX, Copy, Check, Bookmark, 
  Sparkles, BookMarked, Radio, Play, Square, Layers, RotateCcw
} from 'lucide-react';
import { AUTHENTIC_DUAS, DUA_CATEGORIES } from '../data/duainData';
import { DuaItem } from '../types';
import { reciteEnglishText, stopArabicRecitation } from '../utils/arabicVoice';

interface DuainPageProps {
  fontSizeLevel: 'normal' | 'large' | 'xlarge';
  isVoiceOverEnabled: boolean;
  onSpeakText: (text: string) => void;
  onNavigatePage: (page: string, targetId?: string | number) => void;
  bookmarkedDuaIds?: (string | number)[];
  onToggleBookmarkDua?: (id: string | number) => void;
  initialDuaFocusId?: string | number | null;
  onPauseQuranAudio?: () => void;
}

export const DuainPage: React.FC<DuainPageProps> = ({
  fontSizeLevel,
  bookmarkedDuaIds = [],
  onToggleBookmarkDua,
  onPauseQuranAudio,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | number | null>(null);
  const [playingDuaId, setPlayingDuaId] = useState<string | number | null>(null);
  const [filterBookmarksOnly, setFilterBookmarksOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Filtered duas based on search & category
  const filteredDuas = useMemo(() => {
    return (AUTHENTIC_DUAS || []).filter(dua => {
      if (filterBookmarksOnly && !(bookmarkedDuaIds || []).includes(dua.id)) {
        return false;
      }
      const matchesCat = activeCategory === 'all' || dua.category === activeCategory;
      const q = (searchQuery || '').trim().toLowerCase();
      const matchesSearch = !q ||
        dua.title.toLowerCase().includes(q) ||
        dua.arabicText.includes(searchQuery.trim()) ||
        dua.transliteration.toLowerCase().includes(q) ||
        dua.translationEnglish.toLowerCase().includes(q) ||
        (dua.translationUrdu && dua.translationUrdu.toLowerCase().includes(q)) ||
        dua.reference.toLowerCase().includes(q) ||
        dua.category.toLowerCase().includes(q);

      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery, filterBookmarksOnly, bookmarkedDuaIds]);

  const totalPages = Math.ceil(filteredDuas.length / itemsPerPage) || 1;
  const paginatedDuas = useMemo(() => {
    return filteredDuas.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  }, [filteredDuas, currentPage, itemsPerPage]);

  const handleCopy = (dua: DuaItem) => {
    const text = `📜 ${dua.title} (Category: ${dua.category})\n\nArabic:\n${dua.arabicText}\n\nTransliteration:\n${dua.transliteration}\n\nEnglish Translation:\n"${dua.translationEnglish}"\n\nSource: ${dua.reference}\nRecommended Repeat: ${dua.recommendedRepetitions}x\n\n— Islamic Knowledge (islamicknowledge.vercel.app)`;
    navigator.clipboard.writeText(text);
    setCopiedId(dua.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // English vocalization audio player
  const handleListenEnglish = (dua: DuaItem) => {
    if (playingDuaId === dua.id) {
      stopArabicRecitation();
      setPlayingDuaId(null);
      return;
    }

    if (onPauseQuranAudio) {
      onPauseQuranAudio();
    }

    setPlayingDuaId(dua.id);

    // Recite full English title and translation clearly
    const textToRecite = `${dua.title}. ${dua.translationEnglish}`;
    reciteEnglishText(
      textToRecite,
      () => setPlayingDuaId(dua.id),
      () => setPlayingDuaId(null),
      () => setPlayingDuaId(null)
    );
  };

  const handleCategorySelect = (catId: string) => {
    setActiveCategory(catId);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-12">
      
      {/* Header & Title Section */}
      <section className="text-center max-w-4xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-semibold backdrop-blur-md shadow-sm">
          <Heart className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
          <span>Authentic Sunnah Supplications (126 Duas • 27 Categories)</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Authentic <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-teal-300">Duain & Adhkar</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Listen to authentic daily Duas in English, explore 27 curated Sunnah categories, view Arabic texts with phonetic transliteration, and repeat Sunnah adhkar with ease.
        </p>

        {/* Currently playing banner if active */}
        {playingDuaId && (
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-amber-500/10 border border-amber-400/40 text-amber-300 text-xs animate-pulse">
            <Radio className="w-4 h-4 animate-spin text-amber-400" />
            <span className="font-semibold">Reciting in English Audio...</span>
            <button
              onClick={() => {
                stopArabicRecitation();
                setPlayingDuaId(null);
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] transition"
            >
              Stop Audio
            </button>
          </div>
        )}
      </section>

      {/* Search & Category Filter Hub */}
      <section className="space-y-6">
        
        {/* Search Bar & Bookmarks Filter */}
        <div className="flex flex-col sm:flex-row items-center gap-3 max-w-3xl mx-auto">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" />
            <input
              id="dua-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search 126 Duas by title, category, translation or keyword..."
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
            id="dua-bookmark-filter-btn"
            onClick={() => {
              setFilterBookmarksOnly(!filterBookmarksOnly);
              setCurrentPage(1);
            }}
            className={`flex items-center gap-2 px-5 py-3.5 rounded-2xl text-xs font-bold transition whitespace-nowrap border ${
              filterBookmarksOnly
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900/80 hover:bg-slate-800/80 text-slate-300 border-slate-800'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${filterBookmarksOnly ? 'fill-slate-950' : ''}`} />
            <span>Saved ({bookmarkedDuaIds.length})</span>
          </button>
        </div>

        {/* 27 Category Filter Chips */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-emerald-400" /> Categories ({DUA_CATEGORIES.length})
            </span>
            <span className="text-[11px] text-emerald-400 font-medium">
              Showing {filteredDuas.length} {filteredDuas.length === 1 ? 'Dua' : 'Duas'}
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-thin scrollbar-thumb-emerald-700/40">
            <button
              onClick={() => handleCategorySelect('all')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
                activeCategory === 'all'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-amber-200 border-amber-400/40 shadow-md shadow-emerald-900/40'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-800'
              }`}
            >
              <span>All Duas</span>
              <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-slate-950/60 font-mono">
                {AUTHENTIC_DUAS.length}
              </span>
            </button>

            {DUA_CATEGORIES.map(cat => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 border ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-amber-200 border-amber-400/40 shadow-md shadow-emerald-900/40'
                      : 'bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border-slate-800'
                  }`}
                  title={cat.description}
                >
                  <span>{cat.name}</span>
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-slate-950/60 font-mono text-emerald-400">
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Duas Grid Cards */}
      <section className="space-y-8">
        {paginatedDuas.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl bg-slate-900/50 border border-slate-800 space-y-4 max-w-md mx-auto">
            <Heart className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-white">No Supplications Found</h3>
            <p className="text-xs text-slate-400">
              No matching duas found for &quot;{searchQuery}&quot;. Try selecting another category or clearing your query.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setFilterBookmarksOnly(false);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {paginatedDuas.map((dua) => {
              const isBookmarked = (bookmarkedDuaIds || []).includes(dua.id);
              const isPlayingThis = playingDuaId === dua.id;

              return (
                <article
                  key={dua.id}
                  id={`dua-card-${dua.id}`}
                  className={`p-6 rounded-3xl transition-all duration-300 space-y-5 flex flex-col justify-between border ${
                    isPlayingThis
                      ? 'bg-slate-900/95 border-amber-400/60 shadow-2xl shadow-amber-500/10 ring-2 ring-amber-400/20'
                      : 'bg-slate-900/80 hover:bg-slate-900/95 border-slate-800 hover:border-emerald-500/40 shadow-lg'
                  }`}
                >
                  <div className="space-y-4">
                    
                    {/* Top Metadata Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-mono text-[11px] font-bold">
                            #{dua.id}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-lg bg-slate-800 text-amber-300 text-[11px] font-semibold capitalize">
                            {dua.category.replace('_', ' ')}
                          </span>
                          {dua.recommendedRepetitions > 1 && (
                            <span className="px-2.5 py-0.5 rounded-lg bg-teal-950 border border-teal-500/40 text-teal-300 font-bold text-[11px] flex items-center gap-1">
                              <RotateCcw className="w-3 h-3" />
                              <span>Repeat {dua.recommendedRepetitions}x</span>
                            </span>
                          )}
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-white pt-1">
                          {dua.title}
                        </h2>
                      </div>

                      {/* Bookmark Button */}
                      <button
                        onClick={() => onToggleBookmarkDua && onToggleBookmarkDua(dua.id)}
                        className={`p-2.5 rounded-xl border transition ${
                          isBookmarked
                            ? 'bg-amber-500/20 border-amber-400/60 text-amber-300'
                            : 'bg-slate-800/80 border-slate-700/60 text-slate-400 hover:text-white'
                        }`}
                        title={isBookmarked ? 'Remove bookmark' : 'Bookmark this Dua'}
                      >
                        <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
                      </button>
                    </div>

                    {/* Sacred Arabic Text */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-slate-800/90 text-right space-y-2">
                      <p 
                        className={`font-arabic text-amber-200 font-bold leading-loose select-text ${
                          fontSizeLevel === 'large' ? 'text-2xl' : fontSizeLevel === 'xlarge' ? 'text-3xl' : 'text-xl'
                        }`}
                        dir="rtl"
                      >
                        {dua.arabicText}
                      </p>
                    </div>

                    {/* Transliteration */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-400">
                        Transliteration:
                      </span>
                      <p className="text-xs text-slate-300 italic leading-relaxed font-sans">
                        {dua.transliteration}
                      </p>
                    </div>

                    {/* English Translation */}
                    <div className="space-y-1 p-3.5 rounded-2xl bg-emerald-950/20 border border-emerald-500/20">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-300">
                        English Translation:
                      </span>
                      <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
                        &quot;{dua.translationEnglish}&quot;
                      </p>
                    </div>

                    {/* Reference & Source */}
                    <div className="text-[11px] text-slate-400 flex items-center justify-between border-t border-slate-800/80 pt-3">
                      <span className="font-semibold text-slate-300">
                        📖 Source: {dua.reference}
                      </span>
                    </div>

                  </div>

                  {/* Card Action Controls: Primary English Voice Listening & Copy */}
                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                    
                    {/* Primary English Voice Playback + Cancel */}
                    <div className="flex items-center gap-2">
                      <button
                        id={`listen-dua-english-${dua.id}`}
                        onClick={() => handleListenEnglish(dua)}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition shadow-md active:scale-95 ${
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

                      {isPlayingThis && (
                        <button
                          onClick={() => {
                            stopArabicRecitation();
                            setPlayingDuaId(null);
                          }}
                          className="flex items-center gap-1 px-3 py-2.5 rounded-xl bg-red-950/60 hover:bg-red-900 border border-red-500/40 text-red-300 text-xs font-semibold transition"
                          title="Cancel Audio"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                      )}
                    </div>

                    {/* Copy to Clipboard */}
                    <button
                      onClick={() => handleCopy(dua)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 transition"
                      title="Copy full dua text & translation"
                    >
                      {copiedId === dua.id ? (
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

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-6">
            <button
              onClick={() => {
                setCurrentPage(prev => Math.max(1, prev - 1));
                window.scrollTo({ top: 400, behavior: 'smooth' });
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
                window.scrollTo({ top: 400, behavior: 'smooth' });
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
