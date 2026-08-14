import React, { useState } from 'react';
import { 
  Sparkles, Award, Shield, Heart, Copy, Check, Volume2, BookOpen, 
  Search, Filter, CheckCircle2, Star, Info, Layers, ChevronRight 
} from 'lucide-react';
import { AYAAT_NOOR_FAZAIL } from '../data/fazailData';
import { AyatNoorItem } from '../types';

interface AyatNoorFazailPageProps {
  fontSizeLevel: 'normal' | 'large' | 'xlarge';
  isVoiceOverEnabled: boolean;
  onSpeakText: (text: string) => void;
}

export const AyatNoorFazailPage: React.FC<AyatNoorFazailPageProps> = ({
  fontSizeLevel,
  isVoiceOverEnabled,
  onSpeakText,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedItemId, setCopiedItemId] = useState<string | null>(null);

  const categories = ['All', 'Light & Guidance', 'Protection & Ruqyah', 'Sustenance & Barakah', 'Healing & Shifa', 'Forgiveness'];

  const filteredItems = AYAAT_NOOR_FAZAIL.filter(item => {
    if (!item) return false;
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const q = (searchQuery || '').trim().toLowerCase();
    const matchesSearch = !q ||
      (item.title || '').toLowerCase().includes(q) ||
      (item.surahReference || '').toLowerCase().includes(q) ||
      (item.englishTranslation || '').toLowerCase().includes(q) ||
      (item.arabicText || '').includes(searchQuery.trim());

    return matchesCategory && matchesSearch;
  });

  const handleCopyItem = (item: AyatNoorItem) => {
    const text = `${item.title}\n\n${item.arabicText}\n\nTransliteration: ${item.transliteration}\n\nEnglish: ${item.englishTranslation}\n\nUrdu: ${item.urduTranslation}\n\nReference: ${item.hadithReference}`;
    navigator.clipboard.writeText(text);
    setCopiedItemId(item.id);
    setTimeout(() => setCopiedItemId(null), 2000);
  };

  const getArabicFontSize = () => {
    if (fontSizeLevel === 'large') return 'text-2xl sm:text-3xl leading-[2.6rem]';
    if (fontSizeLevel === 'xlarge') return 'text-3xl sm:text-4xl leading-[3.2rem]';
    return 'text-xl sm:text-2xl leading-relaxed';
  };

  return (
    <div className="space-y-16">
      
      {/* SECTION 1: Page Header & Essence of Ayat-un-Noor */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <Award className="w-3.5 h-3.5 text-amber-400" /> Sacred Virtues & Divine Merits
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Ayat-e-Noor & Spiritual Fazail
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Explore the profound spiritual depths of the Verse of Light (Ayat-un-Noor), Ayat-ul-Kursi, Ayat-e-Shifa, and documented virtues from authentic Sahih Hadith for protection, peace, and abundance.
        </p>
      </section>

      {/* SECTION 2: Category Filter & Search Bar */}
      <div className="p-4 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-wrap items-center justify-between gap-3 text-xs">
        
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Ayat title, theme, or meaning..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700/80 rounded-2xl pl-10 pr-4 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-2xl border border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* SECTION 3: Main Virtues & Ayat Cards Grid */}
      <div className="space-y-8">
        {filteredItems.map((item) => {
          const isCopied = copiedItemId === item.id;
          return (
            <article
              key={item.id}
              id={`fazail-item-${item.id}`}
              className="rounded-3xl bg-slate-900/85 border border-emerald-500/30 hover:border-amber-400/50 backdrop-blur-xl p-6 sm:p-8 shadow-2xl transition-all space-y-6"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                      {item.category}
                    </span>
                    <span className="text-xs text-amber-400 font-semibold">
                      {item.surahReference} ({item.ayahRange})
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      Grade: {item.hadithGrade}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    {item.title}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSpeakText(`${item.title}. ${item.englishTranslation}`)}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-300 transition"
                    title="Listen to Voice-over narration"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleCopyItem(item)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-semibold transition"
                    title="Copy full text and translation"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Arabic Calligraphy Display */}
              <div 
                dir="rtl"
                className={`font-arabic text-right text-amber-300 font-bold tracking-wide select-text py-2 drop-shadow-sm ${getArabicFontSize()}`}
              >
                {item.arabicText}
              </div>

              {/* Transliteration */}
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 text-slate-300 text-xs sm:text-sm font-sans italic leading-relaxed">
                <span className="font-semibold text-emerald-400 not-italic uppercase tracking-wider text-[11px] block mb-1">
                  Transliteration (Pronunciation Guide):
                </span>
                {item.transliteration}
              </div>

              {/* English Translation */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  English Translation:
                </span>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-serif">
                  "{item.englishTranslation}"
                </p>
              </div>

              {/* Urdu Translation */}
              <div dir="rtl" className="text-right space-y-1 border-t border-slate-800/80 pt-3">
                <span className="text-xs font-arabic font-bold text-amber-400 block mb-1">
                  اردو ترجمہ و مفہوم:
                </span>
                <p className="font-arabic text-base sm:text-lg text-emerald-200 leading-loose">
                  {item.urduTranslation}
                </p>
              </div>

              {/* Documented Virtues & Benefits Grid */}
              <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wider">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> Documented Spiritual Virtues & Fazail
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {item.fazailVirtues.map((virtue, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{virtue}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Reference & Best Recitation Times */}
              <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
                <div>
                  <strong className="text-slate-300">Authentic Reference: </strong>
                  <span>{item.hadithReference}</span>
                </div>
                <div className="px-3 py-1 rounded-xl bg-slate-800/80 border border-slate-700 text-amber-300 text-[11px] font-medium">
                  <strong>Recommended Time: </strong>{item.recommendedTimes}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* SECTION 4: Scientific & Spiritual Healing Insights */}
      <section className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950/70 via-slate-900 to-slate-950 border border-emerald-500/30 shadow-2xl space-y-4">
        <h3 className="text-2xl font-bold text-white flex items-center gap-2">
          <Heart className="w-5 h-5 text-red-400" /> The Sacred Practice of Ruqyah & Spiritual Cure
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The Holy Quran states in Surah Al-Isra (17:82): <em>"And We send down of the Quran that which is healing and mercy for the believers."</em> Islamic scholars emphasize reciting with complete certainty in Allah (Al-Yaqeen), maintaining ritual cleanliness (Wudu), blowing over water, and adopting medicine alongside supplication.
        </p>
      </section>

    </div>
  );
};
