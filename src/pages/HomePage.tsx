import React from 'react';
import { 
  Sparkles, BookOpen, Play, Download, Volume2, ArrowRight, CheckCircle2, 
  Heart, Shield, Star, Award, Compass, Users, Check, Flame, ChevronRight,
  Sun, Moon, Globe, HelpCircle, CheckCircle
} from 'lucide-react';
import { Surah, Qari, PageView } from '../types';
import { TasbihWidget } from '../components/TasbihWidget';
import { AYAAT_NOOR_FAZAIL, FAZAIL_ARTICLES } from '../data/fazailData';
import { ALL_SURAHS } from '../data/surahsData';
import { FIVE_PILLARS, DAILY_REFLECTIONS, TILAWAT_ETIQUETTES } from '../data/knowledgeData';
import { CalligraphyBox } from '../components/CalligraphyBox';

interface HomePageProps {
  setCurrentPage: (page: PageView) => void;
  onPlaySurah: (surah: Surah, qari: Qari) => void;
  currentQari: Qari;
  onOpenSurahModal: (surah: Surah) => void;
  downloadedSurahIds: number[];
  onDownloadSurah: (surah: Surah, qari: Qari) => void;
  isVoiceOverEnabled: boolean;
  onSpeakText: (text: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setCurrentPage,
  onPlaySurah,
  currentQari,
  onOpenSurahModal,
  downloadedSurahIds = [],
  onDownloadSurah,
  isVoiceOverEnabled,
  onSpeakText,
}) => {
  const dailyVerse = DAILY_REFLECTIONS[0];
  const featuredFazail = AYAAT_NOOR_FAZAIL.slice(0, 3);

  // Five Hubs for Primary Navigation
  const knowledgeHubs = [
    {
      id: 'quran',
      title: 'Surahs of Quran',
      arabic: 'سُوَرُ القُرْآنِ الكَرِيمِ',
      description: 'Listen to all 114 Surahs with 7 world-renowned Qari recitations, read Arabic with Urdu and English translations, and download MP3s.',
      icon: BookOpen,
      badge: '114 Surahs Audio & PDF',
      color: 'from-emerald-600 to-teal-700',
      action: () => setCurrentPage('quran')
    },
    {
      id: 'hadees',
      title: '300+ Authentic Hadees',
      arabic: 'أَحَادِيثُ النَّبِيِّ ﷺ المُبَارَكَة',
      description: 'Treasury of 320+ Sahih Hadiths across Iman, Salah, Fasting, Manners, Family, and Sunnah with Arabic, Urdu, and English translations.',
      icon: BookOpen,
      badge: '320+ Canonical Hadiths',
      color: 'from-emerald-700 to-teal-900',
      action: () => setCurrentPage('hadees')
    },
    {
      id: 'duain',
      title: '300+ Masnoon Duain',
      arabic: 'الأَدْعِيَةُ النَّبَوِيَّةُ المَأْثُورَة',
      description: 'Comprehensive supplications collection: Safar ki Dua, Nazar ki Dua, Ghusl ki Dua, Qurbani ki Dua, and 300+ daily life prayers with audio.',
      icon: Heart,
      badge: '320+ Authentic Duas',
      color: 'from-teal-700 to-cyan-900',
      action: () => setCurrentPage('duain')
    },
    {
      id: 'ayat-noor',
      title: 'Ayat Noor (24:35)',
      arabic: 'آيَةُ النُّورِ المَبَارَكَة',
      description: 'The Verse of Divine Light: Arabic calligraphy, transliteration, English & Urdu translations, and classical Tafseer from Ibn Kathir & Al-Ghazali.',
      icon: Sparkles,
      badge: 'Surah An-Nur 24:35',
      color: 'from-amber-600 to-yellow-700',
      action: () => setCurrentPage('ayat-noor')
    },
    {
      id: 'fazail',
      title: 'Islamic Fazail',
      arabic: 'فَضَائِلُ الأَعْمَالِ وَالقُرْآنِ',
      description: 'Discover documented virtues and rewards for Quran recitation, daily Salah, living the Prophetic Sunnah, and seeking sacred knowledge.',
      icon: Award,
      badge: 'Authentic Hadith Virtues',
      color: 'from-emerald-700 to-emerald-950',
      action: () => setCurrentPage('fazail')
    },
    {
      id: 'tasbih',
      title: 'Digital Tasbih Dhikr',
      arabic: 'المِسْبَحَةُ الإِلِكْترُونِيَّة',
      description: 'Interactive counter for SubhanAllah, Alhamdulillah, Allahu Akbar, Astaghfirullah, and Durood with sound effects and custom targets.',
      icon: Compass,
      badge: 'Daily Adhkar Counter',
      color: 'from-slate-800 to-slate-950',
      action: () => setCurrentPage('tasbih')
    }
  ];

  return (
    <div className="space-y-24">
      
      {/* SECTION 1: Hero Banner & Primary Heading */}
      <section className="relative pt-6 sm:pt-12 pb-6 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          
          {/* Bismillah Calligraphy Box with Meaning Override */}
          <CalligraphyBox
            arabic="بِسْمِ اللَّهِ"
            english="Bismillah"
            translation="In the name of Allah"
            size="lg"
          />

          {/* Primary H1 targeting 'Islamic Knowledge' */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Islamic Knowledge — <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-teal-300">Authentic Quran, Hadees & Wisdom</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Your comprehensive online platform for authentic Islamic knowledge, Quran audio recitation by world-renowned Qaris, Urdu & English translations, Ayat Noor Tafseer, Fazail virtues, and Masnoon Duas.
          </p>

          {/* Quick Action CTA Hub Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              id="hero-explore-quran-btn"
              onClick={() => setCurrentPage('quran')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-extrabold text-sm shadow-xl shadow-emerald-600/30 transition hover:scale-105 active:scale-95"
            >
              <BookOpen className="w-4 h-4 fill-slate-950" />
              <span>Surahs of Quran</span>
            </button>

            <button
              id="hero-open-ayat-noor-btn"
              onClick={() => setCurrentPage('ayat-noor')}
              className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-amber-500/40 text-amber-300 font-bold text-sm backdrop-blur-md shadow-lg transition hover:scale-105"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Ayat Noor (24:35)</span>
            </button>

            <button
              id="hero-open-fazail-btn"
              onClick={() => setCurrentPage('fazail')}
              className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900/70 hover:bg-slate-800/80 border border-slate-700 text-slate-200 font-semibold text-sm transition"
            >
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Islamic Fazail</span>
            </button>

            <button
              id="hero-open-duain-btn"
              onClick={() => setCurrentPage('duain')}
              className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900/70 hover:bg-slate-800/80 border border-slate-700 text-slate-200 font-semibold text-sm transition"
            >
              <Heart className="w-4 h-4 text-red-400" />
              <span>Authentic Duain</span>
            </button>
          </div>

          {/* Daily Verse Spotlight Banner */}
          <div className="mt-8 p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-slate-900/90 via-emerald-950/80 to-slate-900/90 border border-emerald-500/30 backdrop-blur-xl text-left shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5 text-amber-400" /> Daily Quranic Reflection & Wisdom
              </div>
              <div className="text-sm font-semibold text-white">
                "{dailyVerse.verseTranslation}"
              </div>
              <div className="text-xs text-emerald-400">
                — {dailyVerse.verseRef} ({dailyVerse.hijriDate})
              </div>
            </div>

            <button
              onClick={() => {
                const fatiha = ALL_SURAHS[0];
                if (fatiha) onPlaySurah(fatiha, currentQari);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shrink-0"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Recite Surah Al-Fatihah</span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: Core Islamic Knowledge Hubs Grid */}
      <section aria-label="Islamic Knowledge Hubs" className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" /> Structured Learning Hubs
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Explore Core Islamic Knowledge Hubs
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Navigate through our interconnected hubs of authentic Quranic text, Prophetic Sunnah, spiritual virtues, and daily worship tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {knowledgeHubs.map((hub) => {
            const Icon = hub.icon;
            return (
              <div
                key={hub.id}
                onClick={hub.action}
                className="p-6 rounded-3xl bg-slate-900/85 border border-slate-800 hover:border-emerald-500/60 backdrop-blur-xl shadow-xl transition hover:-translate-y-1 cursor-pointer flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:text-amber-300 transition">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 text-amber-300">
                      {hub.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition">
                      {hub.title}
                    </h3>
                    <div className="font-arabic text-amber-400 text-xs font-semibold mt-0.5" dir="rtl">
                      {hub.arabic}
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {hub.description}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-emerald-400 group-hover:text-amber-300 pt-3 border-t border-slate-800/80 transition">
                  <span>Enter {hub.title}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: What is Sunnah in Islam & Its Vital Importance */}
      <section aria-label="Sunnah in Islam" className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-950/60 to-slate-900 border border-emerald-500/30 backdrop-blur-xl shadow-2xl space-y-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
            <Sun className="w-4 h-4 text-amber-400" /> Foundations of Prophetic Guidance
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            What is Sunnah in Islam & Why is it Essential?
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            The <strong>Sunnah</strong> refers to the authentic sayings, practical actions, approvals, and noble character of Prophet Muhammad (peace be upon him). In Islamic knowledge and theology, the Sunnah is the second primary source of divine legislation alongside the Holy Quran.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Explanation of the Quran
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              The Quran establishes obligatory commands such as Salah (prayer) and Zakat (charity), while the Sunnah provides the exact practical demonstrations and timings.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" /> Path to Divine Love
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Allah states in the Quran: <em>"Say, If you love Allah, then follow me, [so] Allah will love you and forgive your sins."</em> (Surah Ali 'Imran 3:31).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-400" /> Spiritual Character & Morals
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Prophet Muhammad (pbuh) was sent to perfect noble moral character, exemplifying honesty, mercy, kindness to parents, and justice in society.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
          <span className="text-xs text-slate-400">
            Learn more about the documented virtues and Hadith evidence of the Sunnah in our Fazail hub.
          </span>
          <button
            onClick={() => setCurrentPage('fazail')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition"
          >
            <span>Explore Sunnah Fazail</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* SECTION 4: Five Pillars of Islam & Foundational Beliefs */}
      <section aria-label="Five Pillars of Islam" className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 uppercase tracking-wider">
            <Shield className="w-3.5 h-3.5" /> Foundational Creed (Arkan al-Islam)
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            The Five Pillars of Islamic Knowledge
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            The essential framework and obligations that define the life and spiritual practice of every Muslim believer.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FIVE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 backdrop-blur-xl shadow-lg space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="w-7 h-7 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-center">
                    {pillar.number}
                  </span>
                  <span className="font-arabic text-amber-300 font-bold text-sm" dir="rtl">
                    {pillar.arabicName}
                  </span>
                </div>

                <h3 className="font-bold text-white text-base">{pillar.name}</h3>
                <div className="text-[11px] text-amber-400/90 font-medium italic">
                  {pillar.meaning}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="text-[11px] text-emerald-400 font-medium bg-slate-950/60 p-2 rounded-xl border border-slate-800/80">
                {pillar.dailyApplication}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Interactive Tasbih Counter */}
      <section aria-label="Tasbih Counter" className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" /> Remembrance of Allah (Dhikrullah)
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Digital Tasbih Counter & Daily Adhkar
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Recite and count your SubhanAllah, Alhamdulillah, Allahu Akbar, and Astaghfirullah praises with haptic click, sound feedback, and target tracking.
          </p>
        </div>

        <TasbihWidget isVoiceOverEnabled={isVoiceOverEnabled} onSpeakText={onSpeakText} />
      </section>

      {/* SECTION 6: Islamic Knowledge Educational Articles & Etiquettes */}
      <section aria-label="Quranic Etiquettes" className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1 text-xs font-bold text-teal-400 uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" /> Adab & Etiquettes
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Etiquettes of Tilawat & Seeking Islamic Knowledge
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Essential manners for engaging with the Word of Allah and studying sacred sciences.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TILAWAT_ETIQUETTES.map((etiq, idx) => (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-2"
            >
              <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> {etiq.title}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {etiq.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Internal SEO Hub Directory Footer */}
      <footer className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 text-center space-y-4">
        <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
          Explore Islamic Knowledge Network
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-300">
          <button onClick={() => setCurrentPage('quran')} className="hover:text-amber-300 transition">Surahs of Quran</button>
          <span>•</span>
          <button onClick={() => setCurrentPage('ayat-noor')} className="hover:text-amber-300 transition">Ayat Noor (Surah An-Nur 24:35)</button>
          <span>•</span>
          <button onClick={() => setCurrentPage('fazail')} className="hover:text-amber-300 transition">Islamic Fazail & Virtues</button>
          <span>•</span>
          <button onClick={() => setCurrentPage('duain')} className="hover:text-amber-300 transition">Authentic Duain</button>
          <span>•</span>
          <button onClick={() => setCurrentPage('tasbih')} className="hover:text-amber-300 transition">Digital Tasbih</button>
          <span>•</span>
          <button onClick={() => setCurrentPage('about')} className="hover:text-amber-300 transition">About Islamic Knowledge</button>
          <span>•</span>
          <button onClick={() => setCurrentPage('terms')} className="hover:text-amber-300 transition">Terms & Privacy Policy</button>
        </div>
      </footer>

    </div>
  );
};
