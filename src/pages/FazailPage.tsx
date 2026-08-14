import React, { useState } from 'react';
import { 
  Award, BookOpen, Heart, Shield, Star, Sparkles, Volume2, Copy, Check, 
  Search, ChevronRight, CheckCircle2, ArrowRight, Layers, HelpCircle
} from 'lucide-react';
import { FAZAIL_ARTICLES, AYAAT_NOOR_FAZAIL, FazailArticle } from '../data/fazailData';
import { AyatNoorItem } from '../types';

interface FazailPageProps {
  fontSizeLevel: 'normal' | 'large' | 'xlarge';
  isVoiceOverEnabled: boolean;
  onSpeakText: (text: string) => void;
  onNavigatePage: (page: string, targetId?: string | number) => void;
}

export const FazailPage: React.FC<FazailPageProps> = ({
  fontSizeLevel,
  isVoiceOverEnabled,
  onSpeakText,
  onNavigatePage,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedArticleId, setCopiedArticleId] = useState<string | null>(null);

  const categories = [
    'All',
    'Quran Fazail',
    'Salah Fazail',
    'Sunnah Fazail',
    'Islamic Knowledge Fazail',
    'Special Verses & Surahs'
  ];

  const filteredArticles = FAZAIL_ARTICLES.filter(article => {
    const matchesCategory = activeCategory === 'All' || activeCategory === 'Special Verses & Surahs' || article.category === activeCategory;
    const q = (searchQuery || '').trim().toLowerCase();
    const matchesSearch = !q ||
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.hadithText.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const filteredVerses = AYAAT_NOOR_FAZAIL.filter(item => {
    if (activeCategory !== 'All' && activeCategory !== 'Special Verses & Surahs') return false;
    const q = (searchQuery || '').trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.surahReference.toLowerCase().includes(q) ||
      item.englishTranslation.toLowerCase().includes(q)
    );
  });

  const handleCopyArticle = (article: FazailArticle) => {
    const text = `${article.title}\n\nSummary: ${article.summary}\n\nHadith: "${article.hadithText}"\nReference: ${article.hadithReference} (${article.hadithGrade})\n\nBenefits:\n${article.benefitsList.map(b => `• ${b}`).join('\n')}\n\nSource: Islamic Knowledge`;
    navigator.clipboard.writeText(text);
    setCopiedArticleId(article.id);
    setTimeout(() => setCopiedArticleId(null), 2000);
  };

  const handleCopyVerse = (item: AyatNoorItem) => {
    const text = `${item.title}\n\n${item.arabicText}\n\nTranslation: "${item.englishTranslation}"\n\nVirtues:\n${item.fazailVirtues.map(v => `• ${v}`).join('\n')}\nReference: ${item.hadithReference}`;
    navigator.clipboard.writeText(text);
    setCopiedArticleId(item.id);
    setTimeout(() => setCopiedArticleId(null), 2000);
  };

  return (
    <div className="space-y-14">

      {/* SEO Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-1.5 flex-wrap">
        <button onClick={() => onNavigatePage('home')} className="hover:text-emerald-400 transition">
          Islamic Knowledge
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-amber-400 font-semibold">Islamic Fazail (Virtues & Rewards)</span>
      </nav>

      {/* Page Header */}
      <header className="text-center max-w-4xl mx-auto space-y-4 pt-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <Award className="w-3.5 h-3.5 text-amber-400" /> Authentic Virtues & Divine Merits in Islam
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Fazail — Virtues of Quran, Salah, Sunnah & Islamic Knowledge
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Explore the documented virtues, immense spiritual rewards, and authentic Hadith evidence of Quran recitation, daily Salah, living the Prophetic Sunnah, and seeking sacred Islamic knowledge.
        </p>
      </header>

      {/* High-Value Hub Banner: Ayat Noor Feature */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/90 via-slate-900 to-amber-950/70 border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-400" /> Featured Special Study
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Ayat Noor (Surah An-Nur 24:35) — Meaning, Parable & Classical Tafseer
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Read our in-depth dedicated analysis of the Verse of Light with Uthmani Arabic script, Urdu/English translations, and spiritual insights from Ibn Kathir and Imam Al-Ghazali.
          </p>
        </div>
        <button
          onClick={() => onNavigatePage('ayat-noor')}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-lg shrink-0"
        >
          <span>Explore Ayat Noor Page</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="p-4 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search Fazail by topic, Hadith, or virtue..."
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
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                activeCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 1: Core Thematic Fazail Articles (Quran, Salah, Sunnah, Knowledge) */}
      {(activeCategory === 'All' || activeCategory !== 'Special Verses & Surahs') && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" /> Core Islamic Fazail Hub Articles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((article) => {
              const isCopied = copiedArticleId === article.id;
              return (
                <article
                  key={article.id}
                  id={`fazail-article-${article.id}`}
                  className="rounded-3xl bg-slate-900/85 border border-emerald-500/30 hover:border-amber-400/50 backdrop-blur-xl p-6 sm:p-7 shadow-2xl transition space-y-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                        {article.category}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-amber-300 font-medium">
                        Grade: {article.hadithGrade}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                        {article.title}
                      </h3>
                      <div className="font-arabic text-amber-300 text-sm font-semibold text-right" dir="rtl">
                        {article.arabicTitle}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {article.summary}
                    </p>

                    {/* Hadith Quote Box */}
                    <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                      <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                        Prophetic Hadith Evidence:
                      </div>
                      {article.hadithArabic && (
                        <div dir="rtl" className="font-arabic text-right text-emerald-300 text-sm leading-relaxed">
                          {article.hadithArabic}
                        </div>
                      )}
                      <blockquote className="text-xs sm:text-sm text-slate-200 italic font-serif leading-relaxed">
                        "{article.hadithText}"
                      </blockquote>
                      <div className="text-[11px] text-slate-400 text-right">
                        — {article.hadithReference}
                      </div>
                    </div>

                    {/* Benefits List */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                        Documented Spiritual Virtues & Rewards:
                      </div>
                      <div className="space-y-1.5">
                        {article.benefitsList.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onSpeakText(`${article.title}. ${article.hadithText}`)}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-300 transition text-xs"
                      title="Listen with voice-over"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleCopyArticle(article)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Hadith & Fazail</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION 2: Virtues of Specific Verses & Surahs */}
      {(activeCategory === 'All' || activeCategory === 'Special Verses & Surahs') && (
        <section className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400" /> Virtues of Special Quran Verses & Surahs
            </h2>
            <button
              onClick={() => onNavigatePage('quran')}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
            >
              <span>View All 114 Surahs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-6">
            {filteredVerses.map((item) => {
              const isCopied = copiedArticleId === item.id;
              return (
                <article
                  key={item.id}
                  id={`fazail-verse-${item.id}`}
                  className="rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 p-6 sm:p-7 backdrop-blur-xl shadow-xl space-y-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
                          {item.category}
                        </span>
                        <span className="text-xs text-amber-400 font-semibold">
                          {item.surahReference} ({item.ayahRange})
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSpeakText(`${item.title}. ${item.englishTranslation}`)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-300 transition text-xs"
                        title="Listen with voice-over"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleCopyVerse(item)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400 font-bold">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Verse</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Arabic Text */}
                  <div dir="rtl" className="font-arabic text-right text-amber-300 font-bold text-xl sm:text-2xl leading-relaxed py-2">
                    {item.arabicText}
                  </div>

                  {/* English Translation */}
                  <div className="text-xs sm:text-sm text-slate-200 font-serif pl-3 border-l-2 border-emerald-500/50">
                    "{item.englishTranslation}"
                  </div>

                  {/* Virtues Grid */}
                  <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 space-y-2">
                    <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /> Documented Virtues (Fazail)
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                      {item.fazailVirtues.map((v, i) => (
                        <div key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer Reference */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400 pt-1">
                    <div>
                      <strong className="text-slate-300">Reference: </strong>{item.hadithReference}
                    </div>
                    <div className="text-amber-300">
                      <strong>Recommended Time: </strong>{item.recommendedTimes}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Internal Linking Directory Footer */}
      <footer className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 text-center space-y-3">
        <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
          Islamic Knowledge Hub Directory
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300">
          <button onClick={() => onNavigatePage('home')} className="hover:text-amber-300 transition">Islamic Knowledge Home</button>
          <span>•</span>
          <button onClick={() => onNavigatePage('quran')} className="hover:text-amber-300 transition">Surahs of Quran</button>
          <span>•</span>
          <button onClick={() => onNavigatePage('ayat-noor')} className="hover:text-amber-300 transition">Ayat Noor</button>
          <span>•</span>
          <button onClick={() => onNavigatePage('duain')} className="hover:text-amber-300 transition">Islamic Duain</button>
          <span>•</span>
          <button onClick={() => onNavigatePage('about')} className="hover:text-amber-300 transition">About Islamic Knowledge</button>
        </div>
      </footer>

    </div>
  );
};
