import React, { useState } from 'react';
import { 
  Search, Play, Pause, Download, BookOpen, CheckCircle2, User, 
  Sparkles, Filter, Layers, ListMusic, Volume2, Globe, ArrowUpDown, 
  ChevronRight, ArrowRight, FileText, Check
} from 'lucide-react';
import { Surah, Qari, AudioPlaybackState } from '../types';
import { ALL_SURAHS } from '../data/surahsData';
import { REPUTABLE_QARIS } from '../data/qarisData';
import { CalligraphyBox } from '../components/CalligraphyBox';

interface QuranPlayerPageProps {
  currentSurah: Surah | null;
  currentQari: Qari;
  onSelectQari: (qari: Qari) => void;
  onPlaySurah: (surah: Surah, qari: Qari) => void;
  onOpenSurahModal: (surah: Surah) => void;
  playbackState: AudioPlaybackState;
  downloadedSurahIds: number[];
  onDownloadSurah: (surah: Surah, qari: Qari) => void;
  onNavigatePage?: (page: string, targetId?: string | number) => void;
}

export const QuranPlayerPage: React.FC<QuranPlayerPageProps> = ({
  currentSurah,
  currentQari,
  onSelectQari,
  onPlaySurah,
  onOpenSurahModal,
  playbackState,
  downloadedSurahIds = [],
  onDownloadSurah,
  onNavigatePage,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Meccan' | 'Medinan'>('All');
  const [selectedJuz, setSelectedJuz] = useState<number | 'All'>('All');
  const [sortOrder, setSortOrder] = useState<'number' | 'name' | 'ayahs'>('number');

  // Top High-Priority Surahs for SEO & Quick Discovery
  const highPrioritySurahs = [
    { number: 36, name: 'Surah Yaseen', subtitle: 'Heart of the Quran • Virtues & Forgiveness', juz: 22 },
    { number: 67, name: 'Surah Mulk', subtitle: 'The Shield from Grave Torment • 30 Verses', juz: 29 },
    { number: 56, name: 'Surah Waqiah', subtitle: 'Protection from Poverty • Barakah in Rizq', juz: 27 },
    { number: 55, name: 'Surah Rahman', subtitle: 'The Beauty of Divine Favors & Gratitude', juz: 27 },
    { number: 18, name: 'Surah Kahf', subtitle: 'Light of Jumu\'ah • Protection from Dajjal', juz: 15 },
  ];

  const secondaryQuickSurahs = [
    { number: 1, name: 'Al-Fatihah' },
    { number: 2, name: 'Al-Baqarah' },
    { number: 3, name: 'Ali \'Imran' },
    { number: 4, name: 'An-Nisa' },
    { number: 19, name: 'Maryam' },
    { number: 22, name: 'Al-Hajj' },
    { number: 24, name: 'An-Nur' },
    { number: 89, name: 'Al-Fajr' },
    { number: 97, name: 'Al-Qadr' },
    { number: 112, name: 'Al-Ikhlas' },
  ];

  // Filter & Search Logic
  const filteredSurahs = (ALL_SURAHS || []).filter(surah => {
    const q = (searchQuery || '').trim().toLowerCase();
    const matchesSearch = !q ||
      (surah.nameEnglish || '').toLowerCase().includes(q) ||
      (surah.englishTranslation || '').toLowerCase().includes(q) ||
      (surah.nameArabic || '').includes(searchQuery.trim()) ||
      surah.number.toString() === searchQuery.trim();

    const matchesType = filterType === 'All' || surah.revelationType === filterType;
    const matchesJuz = selectedJuz === 'All' || surah.juzStart === selectedJuz;

    return matchesSearch && matchesType && matchesJuz;
  }).sort((a, b) => {
    if (sortOrder === 'name') return (a.nameEnglish || '').localeCompare(b.nameEnglish || '');
    if (sortOrder === 'ayahs') return (b.numberOfAyahs || 0) - (a.numberOfAyahs || 0);
    return a.number - b.number;
  });

  const handleOpenSurahByNumber = (num: number) => {
    const found = (ALL_SURAHS || []).find(s => s.number === num);
    if (found) onOpenSurahModal(found);
  };

  const handlePlaySurahByNumber = (num: number) => {
    const found = (ALL_SURAHS || []).find(s => s.number === num);
    if (found) onPlaySurah(found, currentQari);
  };

  return (
    <div className="space-y-12">
      
      {/* SEO Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-1.5 flex-wrap">
        <button 
          onClick={() => onNavigatePage && onNavigatePage('home')} 
          className="hover:text-emerald-400 transition"
        >
          Islamic Knowledge
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-amber-400 font-semibold">Surahs of Quran (Full 114 Surahs)</span>
      </nav>

      {/* Top Header Banner */}
      <header className="text-center max-w-4xl mx-auto space-y-4 pt-2">
        <CalligraphyBox
          arabic="الْقُرْآنُ الْكَرِيمُ"
          english="Al-Quran Al-Kareem"
          translation="The Noble Quran"
          size="md"
        />

        <div className="space-y-2 mt-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" /> Complete 114 Surahs Catalog • 7 World-Renowned Qaris
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Surahs of Quran — Read & Listen Online with Audio
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Explore all 114 Surahs of the Holy Quran with high-quality recitation from 7 world-renowned Qaris, complete verse-by-verse Urdu and English translations, and offline audio downloads.
          </p>
        </div>
      </header>

      {/* High-Priority High-Traffic Surahs Showcase (Surah Yaseen, Mulk, Waqiah, Rahman, Kahf) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> High-Priority Holy Surahs (Most Recited)
          </h2>
          <span className="text-xs text-slate-400">Quick Recitation & Reading</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {highPrioritySurahs.map((item) => {
            const surahData = ALL_SURAHS.find(s => s.number === item.number);
            const isPlayingThis = playbackState.isPlaying && currentSurah?.number === item.number;

            return (
              <div
                key={item.number}
                className="p-4 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 hover:border-amber-400/60 transition shadow-lg flex flex-col justify-between space-y-3 group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 font-bold">
                      Surah {item.number}
                    </span>
                    <span className="font-arabic text-amber-300 text-sm">
                      {surahData?.nameArabic}
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-base group-hover:text-amber-300 transition">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-slate-300 line-clamp-2 mt-1">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                  <button
                    onClick={() => handlePlaySurahByNumber(item.number)}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                    title={`Play ${item.name}`}
                  >
                    {isPlayingThis ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    <span>{isPlayingThis ? 'Pause' : 'Listen'}</span>
                  </button>

                  <button
                    onClick={() => handleOpenSurahByNumber(item.number)}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
                    title={`Read ${item.name} Text`}
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Secondary Fast Surah Links */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin text-xs">
        <span className="text-slate-400 shrink-0 font-medium">Quick Jumps:</span>
        {secondaryQuickSurahs.map((s) => (
          <button
            key={s.number}
            onClick={() => handleOpenSurahByNumber(s.number)}
            className="px-3 py-1 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-amber-300 whitespace-nowrap transition"
          >
            {s.number}. {s.name}
          </button>
        ))}
      </div>

      {/* Reciter Voice Selection Showcase */}
      <section aria-label="Select Qari" className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-slate-900/90 via-emerald-950/80 to-slate-900/90 border border-emerald-500/30 backdrop-blur-xl shadow-xl space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-amber-400" />
            <h2 className="font-bold text-slate-100 text-sm">Select Reciter Voice (Qari) for Surahs</h2>
          </div>
          <span className="text-xs text-emerald-400 font-medium">
            Active: <strong className="text-white">{currentQari.name}</strong> ({currentQari.country})
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2">
          {REPUTABLE_QARIS.map((qari) => {
            const isSelected = qari.id === currentQari.id;
            return (
              <button
                key={qari.id}
                onClick={() => onSelectQari(qari)}
                className={`p-2.5 rounded-2xl text-left transition border ${
                  isSelected
                    ? 'bg-emerald-900/80 border-emerald-400 text-white shadow-md shadow-emerald-500/20'
                    : 'bg-slate-950/60 hover:bg-slate-800/60 border-slate-800 text-slate-300'
                }`}
              >
                <div className="font-bold text-xs truncate">{qari.name}</div>
                <div className="text-[10px] text-amber-400 font-arabic truncate mt-0.5">{qari.arabicName}</div>
                <div className="text-[9px] text-slate-400 mt-1">{qari.bitrate}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-wrap items-center justify-between gap-3 text-xs">
        
        {/* Search by name or number */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Surahs by name (e.g. Yaseen, Mulk, Baqarah) or number (1-114)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700/80 rounded-2xl pl-10 pr-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
        </div>

        {/* Revelation Type Filter */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-2xl border border-slate-800">
          {(['All', 'Meccan', 'Medinan'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                filterType === type
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Sort By */}
        <div className="flex items-center gap-1 bg-slate-950 px-3 py-1.5 rounded-2xl border border-slate-800 text-slate-300">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as any)}
            aria-label="Sort Surahs"
            className="bg-transparent text-slate-200 focus:outline-none text-xs"
          >
            <option value="number" className="bg-slate-900">Sort by Number (1-114)</option>
            <option value="name" className="bg-slate-900">Sort by Name (A-Z)</option>
            <option value="ayahs" className="bg-slate-900">Sort by Most Ayahs</option>
          </select>
        </div>
      </div>

      {/* Surahs Grid */}
      <section aria-label="114 Quran Surahs" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSurahs.map((surah) => {
          const isCurrent = currentSurah?.number === surah.number;
          const isPlaying = isCurrent && playbackState.isPlaying;
          const isDownloaded = (downloadedSurahIds || []).includes(surah.number);

          return (
            <article
              key={surah.number}
              id={`surah-card-${surah.number}`}
              className={`p-5 rounded-3xl transition border backdrop-blur-xl flex flex-col justify-between space-y-4 ${
                isCurrent
                  ? 'bg-emerald-950/70 border-emerald-400/80 shadow-lg shadow-emerald-900/30'
                  : 'bg-slate-900/80 hover:bg-slate-900 border-slate-800/80 hover:border-emerald-500/50'
              }`}
            >
              <div className="space-y-3">
                {/* Number & Arabic Title */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-slate-950 border border-slate-800 text-amber-400 flex items-center justify-center font-bold text-xs">
                      {surah.number}
                    </span>
                    <div>
                      <h3 className="font-bold text-white text-base">
                        {surah.nameEnglish}
                      </h3>
                      <div className="text-[11px] text-slate-400">
                        {surah.englishTranslation}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-arabic text-amber-300 text-lg font-bold">
                      {surah.nameArabic}
                    </div>
                  </div>
                </div>

                {/* Metadata Pills */}
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <span className={`px-2 py-0.5 rounded-md font-medium ${
                    surah.revelationType === 'Meccan' ? 'bg-amber-950/60 text-amber-300' : 'bg-emerald-950/60 text-emerald-300'
                  }`}>
                    {surah.revelationType}
                  </span>
                  <span>•</span>
                  <span>{surah.numberOfAyahs} Ayahs</span>
                  <span>•</span>
                  <span>Juz {surah.juzStart}</span>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {surah.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
                {/* Play Button */}
                <button
                  onClick={() => onPlaySurah(surah, currentQari)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-2xl font-bold text-xs transition ${
                    isPlaying
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                  title={isPlaying ? 'Pause Audio' : `Listen to ${surah.nameEnglish}`}
                >
                  {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                  <span>{isPlaying ? 'Playing' : 'Listen'}</span>
                </button>

                {/* Read Full Text Button */}
                <button
                  onClick={() => onOpenSurahModal(surah)}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
                  title={`Read Arabic and Translations for ${surah.nameEnglish}`}
                >
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>Read</span>
                </button>

                {/* Download MP3 Button */}
                <button
                  onClick={() => onDownloadSurah(surah, currentQari)}
                  className={`p-2 rounded-2xl border text-xs transition ${
                    isDownloaded
                      ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-400'
                      : 'bg-slate-800/80 border-slate-700 hover:bg-slate-700 text-slate-300 hover:text-amber-300'
                  }`}
                  title={isDownloaded ? 'Downloaded for offline access' : `Download ${surah.nameEnglish} MP3`}
                >
                  {isDownloaded ? <Check className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4" />}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Internal Linking Hub Directory */}
      <footer className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 text-center space-y-3">
        <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
          Islamic Knowledge Hub Directory
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300">
          <button onClick={() => onNavigatePage && onNavigatePage('home')} className="hover:text-amber-300 transition">Islamic Knowledge Home</button>
          <span>•</span>
          <button onClick={() => onNavigatePage && onNavigatePage('ayat-noor')} className="hover:text-amber-300 transition">Ayat Noor (Surah An-Nur 24:35)</button>
          <span>•</span>
          <button onClick={() => onNavigatePage && onNavigatePage('fazail')} className="hover:text-amber-300 transition">Islamic Fazail</button>
          <span>•</span>
          <button onClick={() => onNavigatePage && onNavigatePage('duain')} className="hover:text-amber-300 transition">Islamic Duain</button>
          <span>•</span>
          <button onClick={() => onNavigatePage && onNavigatePage('about')} className="hover:text-amber-300 transition">About Islamic Knowledge</button>
        </div>
      </footer>

    </div>
  );
};
